import { zohoClient } from "./zohoClient";
import { POSTS_QUERY, RECENT_POSTS_QUERY, POST_BY_SLUG_QUERY, SITEMAP_POSTS_QUERY } from "./queries";
import { zohoProjectId, zohoDataset } from "../env";

// Publishing webhooks invalidate changed content immediately. This 30-day timer is
// only an emergency fallback if a webhook is missed.
const ZOHO_BLOG_REVALIDATE_SECONDS = 2592000;
const SITEMAP_REVALIDATE_SECONDS = 2592000;
const ZOHO_POSTS_TAG = "zoho-posts";

export async function getZohoPosts() {
  if (!zohoProjectId || !zohoDataset) {
    return [];
  }
  return zohoClient.fetch(
    POSTS_QUERY,
    {},
    {
      // The publish webhook invalidates this tag immediately. The 30-day value
      // is a safe fallback if the webhook is unavailable.
      next: {
        revalidate: ZOHO_BLOG_REVALIDATE_SECONDS,
        tags: [ZOHO_POSTS_TAG],
      },
    },
  );
}

export async function getRecentZohoPosts() {
  if (!zohoProjectId || !zohoDataset) {
    return [];
  }
  return zohoClient.fetch(
    RECENT_POSTS_QUERY,
    {},
    {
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
        // Keep article entries independent from the list tag. Publishing one
        // post must not expire every previously published article.
        tags: [`zoho-post:${slug}`],
      },
    },
  );
}
