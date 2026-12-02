import { zohoClient } from "./zohoClient";
import { POSTS_QUERY, POST_BY_SLUG_QUERY, SITEMAP_POSTS_QUERY } from "./queries";
import { zohoProjectId, zohoDataset } from "../env";

// Publishing webhooks invalidate these entries immediately. The daily timer is
// only a fallback for a missed webhook and avoids regenerating unchanged pages
// every hour.
const ZOHO_BLOG_REVALIDATE_SECONDS = 86400;
const SITEMAP_REVALIDATE_SECONDS = 86400;
const ZOHO_POSTS_TAG = "zoho-posts";

export async function getZohoPosts() {
  if (!zohoProjectId || !zohoDataset) {
    return [];
  }
  return zohoClient.fetch(
    POSTS_QUERY,
    {},
    {
      // The publish webhook invalidates this tag immediately. The daily value is
      // a safe fallback if the webhook is unavailable.
      next: {
        revalidate: ZOHO_BLOG_REVALIDATE_SECONDS,
        tags: [ZOHO_POSTS_TAG],
      },
    },
  );
}

export async function getZohoPostsForSitemap() {
  if (!zohoProjectId || !zohoDataset) {
    return [];
  }
  return zohoClient.fetch(
    SITEMAP_POSTS_QUERY,
    {},
    {
      next: {
        revalidate: SITEMAP_REVALIDATE_SECONDS,
        tags: [ZOHO_POSTS_TAG],
      },
    },
  );
}

export async function getZohoPostBySlug(slug: string) {
  if (!zohoProjectId || !zohoDataset) {
    return null;
  }
  return zohoClient.fetch(
    POST_BY_SLUG_QUERY,
    { slug },
    {
      next: {
        revalidate: ZOHO_BLOG_REVALIDATE_SECONDS,
        tags: [ZOHO_POSTS_TAG, `zoho-post:${slug}`],
      },
    },
  );
}
