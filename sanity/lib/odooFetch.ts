import { odooDataset, odooProjectId } from '../env'
import { odooClient } from './odooClient'
import { POST_BY_SLUG_QUERY, POSTS_QUERY, SITEMAP_POSTS_QUERY } from './queries'

const ODOO_BLOG_REVALIDATE_SECONDS = 86400
const SITEMAP_REVALIDATE_SECONDS = 86400
const ODOO_POSTS_TAG = 'odoo-posts'

export async function getOdooPosts() {
    if (!odooClient || !odooProjectId || !odooDataset) return []

    return odooClient.fetch(POSTS_QUERY, {}, {
        next: {
            revalidate: ODOO_BLOG_REVALIDATE_SECONDS,
            tags: [ODOO_POSTS_TAG],
        },
    })
}

export async function getOdooPostsForSitemap() {
    if (!odooClient || !odooProjectId || !odooDataset) return []

    return odooClient.fetch(SITEMAP_POSTS_QUERY, {}, {
        next: {
            revalidate: SITEMAP_REVALIDATE_SECONDS,
            tags: [ODOO_POSTS_TAG],
        },
    })
}

export async function getOdooPostBySlug(slug: string) {
    if (!odooClient || !odooProjectId || !odooDataset) return null

    return odooClient.fetch(POST_BY_SLUG_QUERY, { slug }, {
        next: {
            revalidate: ODOO_BLOG_REVALIDATE_SECONDS,
            tags: [ODOO_POSTS_TAG, `odoo-post:${slug}`],
        },
    })
}
