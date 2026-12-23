import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isValidSession } from "@/lib/redis";
import { allowedAdminOrigin, requestOrigin } from "@/lib/formGuard";
import { z } from "zod";

// A slug is one URL path segment: letters, digits, dots, dashes, underscores.
const slugSchema = z.string().trim().max(200).regex(/^[A-Za-z0-9][A-Za-z0-9._-]*$/, "Invalid slug").refine((s) => !s.includes(".."), "Invalid slug");

const postSchema = z.object({
  title: z.string().trim().min(1).max(300),
  body: z.string().min(1).max(200_000),
  slug: z.union([slugSchema, z.literal("")]).optional(),
  excerpt: z.string().max(1000).optional(),
  category: z.string().max(100).optional(),
  readTime: z.string().max(50).optional(),
  date: z.string().max(100).optional(),
  status: z.enum(["published", "draft", "scheduled"]).optional(),
  publishedAt: z.string().max(100).nullable().optional(),
});

const deleteSchema = z.object({ slug: slugSchema });

async function authorise(req: NextRequest): Promise<NextResponse | null> {
  // CSRF: only our own admin pages may call this API.
  if (!allowedAdminOrigin(requestOrigin(req))) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const session = req.cookies.get("admin_session")?.value;
  const valid = session ? await isValidSession(session) : false;
  if (!valid) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return null;
}

function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export async function POST(req: NextRequest) {
  const denied = await authorise(req);
  if (denied) return denied;

  const parsed = postSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Title and content are required, and the slug may only use letters, digits, dots and dashes." }, { status: 400 });
  }
  const { title, body: content, slug: providedSlug, ...meta } = parsed.data;

  const slug = providedSlug || slugify(title);
  if (!slug) {
    return NextResponse.json({ error: "Add a slug: the title has no letters or digits to make one from." }, { status: 400 });
  }

  // Auto-set date if not provided
  if (!meta.date) {
    meta.date = new Date().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  try {
    // Upsert the post
    await prisma.post.upsert({
      where: { slug },
      update: {
        title,
        content: content.trim(),
        date: meta.date,
        category: meta.category || "Insight",
        readTime: meta.readTime || "5 min read",
        excerpt: meta.excerpt || "",
        status: meta.status || "published",
        publishedAt: meta.publishedAt || null,
      },
      create: {
        slug,
        title,
        content: content.trim(),
        date: meta.date,
        category: meta.category || "Insight",
        readTime: meta.readTime || "5 min read",
        excerpt: meta.excerpt || "",
        status: meta.status || "published",
        publishedAt: meta.publishedAt || null,
      }
    });

    return NextResponse.json({ success: true, slug });
  } catch (error) {
    console.error("Failed to save post:", error);
    return NextResponse.json({ error: "Failed to save to database." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const denied = await authorise(req);
  if (denied) return denied;

  const parsed = deleteSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid slug." }, { status: 400 });
  }
  const { slug } = parsed.data;

  try {
    await prisma.post.delete({
      where: { slug }
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to delete post:", error);
    return NextResponse.json({ error: "Failed to delete from database." }, { status: 500 });
  }
}
