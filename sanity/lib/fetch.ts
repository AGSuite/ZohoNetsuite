import { client } from './client'
import { POSTS_QUERY, RECENT_POSTS_QUERY, POST_BY_SLUG_QUERY, SITEMAP_POSTS_QUERY } from './queries'
import { projectId, dataset } from '../env'

// Webhook /api/revalidate/sanity invalidates immediately on publish; keep a 30-day fallback.
const NETSUITE_BLOG_REVALIDATE_SECONDS = 2592000
const SITEMAP_REVALIDATE_SECONDS = 2592000
const NETSUITE_POSTS_TAG = 'netsuite-posts'

export async function getPosts() {
    if (!projectId || !dataset) {
        return []
    }
    return client.fetch(POSTS_QUERY, {}, {
        next: {
            revalidate: NETSUITE_BLOG_REVALIDATE_SECONDS,
            tags: [NETSUITE_POSTS_TAG],
        }
    })
}

export async function getRecentPosts() {
    if (!projectId || !dataset) {
        return []
    }
    return client.fetch(RECENT_POSTS_QUERY, {}, {
        next: {
            revalidate: NETSUITE_BLOG_REVALIDATE_SECONDS,
            tags: [NETSUITE_POSTS_TAG],
        }
    })
}

export async function getPostsForSitemap() {
    if (!projectId || !dataset) {
        return []
    }
    return client.fetch(SITEMAP_POSTS_QUERY, {}, {
        next: {
            revalidate: SITEMAP_REVALIDATE_SECONDS,
            tags: [NETSUITE_POSTS_TAG],
        }
    })
}

export async function getPostBySlug(slug: string) {
    if (!projectId || !dataset) {
        return null
    }
    return client.fetch(POST_BY_SLUG_QUERY, { slug }, {
        next: {
            revalidate: NETSUITE_BLOG_REVALIDATE_SECONDS,
            // A single publish should refresh only that article, not every post.
            tags: [`netsuite-post:${slug}`],
        }
    })
}
