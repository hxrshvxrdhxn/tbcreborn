import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { contactRateLimiter, globalFormLimiter, GLOBAL_KEY } from "@/lib/rate-limit";
import { allowedOrigin, cleanStrings } from "@/lib/formGuard";
import { getClientIp, cleanLine } from "@/lib/security";
import { sendNotificationEmail, type MailerResult } from "@/lib/mailer";
import { addLeadToCrm, crmStatusOf, type CrmResult } from "@/lib/notionCrm";

function esc(str: string): string {
  return str.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[m] as string);
}

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  company: z.string().trim().min(1, "Please enter your company").max(150),
  email: z.string().trim().email("Please enter a valid email address").max(254),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^\+?[0-9 ()-]{7,}$/, "Please enter a valid phone number"),
  message: z.string().trim().max(2000).optional(),
  source: z.string().trim().max(60).nullable().optional(),
  website: z.string().max(100).optional(), // honeypot: hidden from people, bots fill it in
});

const FALLBACK_ERROR =
  "We couldn't save your details just now. Please email info@turbobytesconsulting.com or call +91 93547 84377.";

function mailStatusOf(result: MailerResult): string {
  if (result.sent) return "sent";
  if (result.skipped) return `skipped:${result.reason ?? "unknown"}`;
  return "failed";
}

export async function POST(req: NextRequest) {
  // CSRF: the form only posts from our own pages
  const origin = req.headers.get("origin") || req.headers.get("referer") || "";
  if (!allowedOrigin(origin)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let data: z.infer<typeof schema>;
  try {
    data = cleanStrings(schema.parse(await req.json()));
  } catch {
    return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });
  }

  // Honeypot filled: answer as if it worked, store nothing, send nothing
  if (data.website) {
    return NextResponse.json({ success: true });
  }

  const ip = getClientIp(req);
  if (contactRateLimiter.isRateLimited(`interest_${ip}`)) {
    return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  }
  if (globalFormLimiter.isRateLimited(GLOBAL_KEY)) {
    return NextResponse.json(
      { error: "We're getting a lot of requests right now. Please try again in a little while." },
      { status: 429 }
    );
  }

  const message = data.message ? data.message : null;
  const source = data.source ? cleanLine(data.source, 60) : null;

  // 1. Save first, so the lead survives whatever happens to the email
  let leadId: string | null = null;
  try {
    const lead = await prisma.interestLead.create({
      data: {
        name: data.name,
        company: data.company,
        email: data.email,
        phone: data.phone,
        message,
        source,
      },
      select: { id: true },
    });
    leadId = lead.id;
  } catch (dbErr) {
    console.error(
      "[interested] ALERT could not save lead to the database:",
      dbErr instanceof Error ? dbErr.message : dbErr
    );
  }

  // 2. Email the team through the site's Gmail SMTP mailer (same path as the contact form)
  const lines = [
    `Name: ${data.name}`,
    `Company: ${data.company}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    source ? `Campaign: ${source}` : null,
    "",
    message ?? "(no message)",
  ].filter((l) => l !== null);

  // 2b. In parallel, add the lead to the TBC CRM in Notion, labelled with its source
  const crmPromise: Promise<CrmResult> = addLeadToCrm({
    name: data.name,
    company: data.company,
    email: data.email,
    phone: data.phone,
    message,
    source,
    leadId,
  }).catch((err) => ({ ok: false, error: err instanceof Error ? err.message : String(err) }));

  let result: MailerResult;
  try {
    result = await sendNotificationEmail({
      type: "interest",
      subject: `Interested: ${cleanLine(data.name, 80)} (${cleanLine(data.company, 80)})`,
      text: lines.join("\n"),
      html: `
        <h2>New "I'm interested" reply</h2>
        <p><strong>Name:</strong> ${esc(data.name)}</p>
        <p><strong>Company:</strong> ${esc(data.company)}</p>
        <p><strong>Email:</strong> ${esc(data.email)}</p>
        <p><strong>Phone:</strong> ${esc(data.phone)}</p>
        ${source ? `<p><strong>Campaign:</strong> ${esc(source)}</p>` : ""}
        <p><strong>Message:</strong></p>
        <p style="white-space:pre-wrap">${message ? esc(message) : "(no message)"}</p>
      `,
    });
  } catch (mailErr) {
    result = { sent: false, error: mailErr instanceof Error ? mailErr.message : String(mailErr) };
  }

  if (!result.sent) {
    console.error(
      `[interested] ALERT email for lead ${leadId ?? "(not saved)"} not sent: ${result.reason ?? result.error ?? "unknown"}`
    );
  }

  const crm = await crmPromise;

  // 3. Record how the email and the CRM write went, so missed leads are easy to find later
  if (leadId) {
    try {
      await prisma.interestLead.update({
        where: { id: leadId },
        data: {
          mailStatus: mailStatusOf(result),
          mailError: result.error ? result.error.slice(0, 500) : null,
          crmStatus: crmStatusOf(crm),
          crmError: crm.error ? crm.error.slice(0, 500) : null,
        },
      });
    } catch (dbErr) {
      console.error("[interested] could not record mail status:", dbErr instanceof Error ? dbErr.message : dbErr);
    }
  }

  // Not saved, emailed or added to the CRM: the lead would be lost, so say so to the visitor
  if (!leadId && !result.sent && !crm.ok) {
    console.error("[interested] ALERT lead lost: not saved, emailed or added to the CRM", JSON.stringify(data));
    return NextResponse.json({ error: FALLBACK_ERROR }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
