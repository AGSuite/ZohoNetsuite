import React from 'react';
import { Metadata } from 'next';
import { getOdooPosts } from '../../../sanity/lib/odooFetch';
import OdooBlogsGrid from './components/OdooBlogsGrid';
import OdooResourcePlaceholder from '../components/OdooResourcePlaceholder';

export const metadata: Metadata = {
    title: "Odoo Blogs & Insights | AGSuite Technologies",
    description: "Read the latest Odoo updates, expert tips, and cloud transformation strategies from AGSuite Technologies.",
    alternates: { canonical: "/odoo/blogs" },
};

export default async function OdooBlogsPage() {
    const blogs = await getOdooPosts();

    if (!blogs.length) {
        return <OdooResourcePlaceholder type="blogs" />;
    }

    return (
        <main>
            <OdooBlogsGrid blogs={blogs} />
        </main>
    );
}




