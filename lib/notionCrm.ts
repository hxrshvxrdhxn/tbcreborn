/**
 * Adds website leads to the TBC CRM database in Notion.
 *
 * Settings (server only, in /opt/tbc/site.env):
 *   NOTION_TOKEN            internal integration secret, shared with the CRM database
 *   NOTION_CRM_DATABASE_ID  id of the "TBC CRM" database
 *
 * A new row is always created. A lead never changes an existing CRM row (anyone can post the
 * form, so a stranger must not be able to move a real client's stage); when the email is already
 * in the CRM, the new row's Notes link to the existing one instead.
 */

const NOTION_API = "https://api.notion.com/v1";
const NOTION_VERSION = "2022-06-28";
const TIMEOUT_MS = 8000;

export interface CrmLead {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string | null;
  source: string | null;
  leadId: string | null;
}

export interface CrmResult {
  ok: boolean;
  skipped?: boolean;
  reason?: string;
  error?: string;
  pageUrl?: string;
}

export function missingNotionSettings(): string[] {
  return (["NOTION_TOKEN", "NOTION_CRM_DATABASE_ID"] as const).filter((k) => !process.env[k]);
}

/** Label written into the CRM so these rows are easy to filter. */
export function crmSourceLabel(source: string | null): string {
  return source ? `Website: I'm interested form (${source})` : "Website: I'm interested form";
}

function istDate(d = new Date()): string {
  return d.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
}

function istDayMonth(d = new Date()): string {
  return d.toLocaleDateString("en-GB", { timeZone: "Asia/Kolkata", day: "numeric", month: "short" });
}

const text = (content: string) => ({ rich_text: [{ type: "text", text: { content: content.slice(0, 2000) } }] });

async function notion(path: string, body: unknown): Promise<Response> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    return await fetch(`${NOTION_API}${path}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.NOTION_TOKEN}`,
        "Notion-Version": NOTION_VERSION,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      signal: ctrl.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

async function findExistingRow(dbId: string, email: string): Promise<string | null> {
  try {
    const res = await notion(`/databases/${dbId}/query`, {
      filter: { property: "Email", email: { equals: email } },
      page_size: 1,
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { results?: Array<{ url?: string }> };
    return json.results?.[0]?.url ?? null;
  } catch {
    return null; // the lookup only adds a link; never block the new row on it
  }
}

export async function addLeadToCrm(lead: CrmLead): Promise<CrmResult> {
  const missing = missingNotionSettings();
  if (missing.length > 0) {
    console.error(`[crm] ALERT lead not added to Notion CRM: ${missing.join(", ")} missing in site.env.`);
    return { ok: false, skipped: true, reason: "notion_not_configured" };
  }
  const dbId = process.env.NOTION_CRM_DATABASE_ID as string;

  const existing = await findExistingRow(dbId, lead.email);
  const label = crmSourceLabel(lead.source);
  const notes = [
    `Source: ${label}`,
    `Phone: ${lead.phone}`,
    `Message: ${lead.message ?? "(none)"}`,
    existing ? `Already in the CRM: ${existing}` : null,
    lead.leadId ? `Website lead id: ${lead.leadId}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const res = await notion("/pages", {
      parent: { database_id: dbId },
      properties: {
        Company: { title: [{ type: "text", text: { content: lead.company.slice(0, 200) } }] },
        Contact: text(lead.name),
        Email: { email: lead.email },
        Stage: { select: { name: "Warm" } },
        Priority: { select: { name: "Today" } },
        "Last touch": text(`${label}, ${istDayMonth()}`),
        "Last contact": { date: { start: istDate() } },
        "Next step": text("Reply and set up a short call"),
        Touches: { number: 1 },
        Notes: text(notes),
      },
    });
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      const error = `Notion ${res.status}: ${body.slice(0, 300)}`;
      console.error(`[crm] ALERT lead ${lead.leadId ?? "(not saved)"} not added to Notion CRM: ${error}`);
      return { ok: false, error };
    }
    const page = (await res.json()) as { url?: string };
    return { ok: true, pageUrl: page.url };
  } catch (err) {
    const error = err instanceof Error ? err.message : String(err);
    console.error(`[crm] ALERT lead ${lead.leadId ?? "(not saved)"} not added to Notion CRM: ${error}`);
    return { ok: false, error };
  }
}

export function crmStatusOf(result: CrmResult): string {
  if (result.ok) return "added";
  if (result.skipped) return `skipped:${result.reason ?? "unknown"}`;
  return "failed";
}
