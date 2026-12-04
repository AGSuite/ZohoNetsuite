import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

const VALID_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const SANITY_SOURCES = {
  zoho: {
    tag: "zoho-posts",
    blogPath: "/zoho/blogs",
    paths: ["/zoho", "/zoho/insights", "/zoho/blogs"],
  },
  netsuite: {
    tag: "netsuite-posts",
    blogPath: "/netsuite/blogs",
    paths: ["/netsuite", "/netsuite/insights", "/netsuite/blogs"],
  },
  odoo: {
    tag: "odoo-posts",
    blogPath: "/odoo/blogs",
    paths: ["/odoo", "/odoo/blogs"],
  },
} as const;

type SanitySource = keyof typeof SANITY_SOURCES;

type SanityWebhookBody = {
  _id?: string;
  source?: string;
  slug?: string | { current?: string };
};

function parseSource(value: string | null | undefined): SanitySource | undefined {
  return value && value in SANITY_SOURCES
    ? (value as SanitySource)
    : undefined;
}

function getSource(request: NextRequest, body: SanityWebhookBody): SanitySource {
  // A query parameter lets each Sanity project use a dedicated webhook URL
  // without relying on a custom body projection. Keep the body field for
  // existing webhooks and Zoho as the backwards-compatible fallback.
  return (
    parseSource(request.nextUrl.searchParams.get("source")) ??
    parseSource(body.source) ??
    "zoho"
  );
}

function getSlug(body: SanityWebhookBody): string | undefined {
  const slug = typeof body.slug === "string" ? body.slug : body.slug?.current;
  return slug && VALID_SLUG.test(slug) ? slug : undefined;
}

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;

  if (!secret) {
    return NextResponse.json(
      { revalidated: false, error: "Revalidation is not configured." },
      { status: 503 },
    );
  }

  if (request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json(
      { revalidated: false, error: "Unauthorized." },
      { status: 401 },
    );
  }

  let body: SanityWebhookBody = {};
  try {
    body = (await request.json()) as SanityWebhookBody;
  } catch {
    // A slug is optional; invalidating the shared tag still refreshes all posts.
  }

  // Draft autosaves can fire many times while an editor is typing. They are not
  // public content and must not invalidate production pages or consume ISR writes.
  if (body._id?.startsWith("drafts.")) {
    return NextResponse.json({ revalidated: false, ignored: "draft" });
  }

  const slug = getSlug(body);
  const source = getSource(request, body);
  const config = SANITY_SOURCES[source];

  // Expire the selected CMS data immediately, then refresh only the routes
  // that consume it. A missing source remains backward-compatible with the
  // existing Zoho webhook.
  revalidateTag(config.tag, { expire: 0 });
  for (const path of config.paths) {
    revalidatePath(path, "page");
  }
  revalidatePath("/sitemap.xml", "page");

  if (slug) {
    revalidateTag(`${source}-post:${slug}`, { expire: 0 });
    revalidatePath(`${config.blogPath}/${slug}`, "page");
  }

  return NextResponse.json({ revalidated: true, source, slug: slug ?? null });
}
