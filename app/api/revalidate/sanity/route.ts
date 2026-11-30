import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

const ZOHO_POSTS_TAG = "zoho-posts";
const VALID_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

type SanityWebhookBody = {
  slug?: string | { current?: string };
};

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

  const slug = getSlug(body);

  // Expire Sanity data immediately, then refresh only routes that consume it.
  revalidateTag(ZOHO_POSTS_TAG, { expire: 0 });
  revalidatePath("/zoho", "page");
  revalidatePath("/zoho/insights", "page");
  revalidatePath("/zoho/blogs", "page");
  revalidatePath("/sitemap.xml", "page");

  if (slug) {
    revalidatePath(`/zoho/blogs/${slug}`, "page");
  }

  return NextResponse.json({ revalidated: true, slug: slug ?? null });
}
