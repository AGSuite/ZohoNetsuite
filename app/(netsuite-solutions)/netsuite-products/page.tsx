import React from 'react';
import { Metadata } from 'next';
import NetSuiteSolutionsClient from '@/app/netsuite/solutions/components/NetSuiteSolutionsClient';

import { buildMetadata } from '@/app/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: "Top NetSuite Implantation Partner in Pune | Mumbai | Bangalore - AGSuite",
  description: "AGSuite Technologies: Best NetSuite Implementation Partner and NetSuite Solution Provider in India. Trusted NetSuite Partner in Pune, Mumbai, Bangalore for expert services and support.",
  path: "/netsuite-products",
  canonicalUrl: "https://www.agsuitetech.com/netsuite-products",
  ogImage: "https://www.agsuitetech.com/images/netsuiteimages/netsuitemainpageheroimg.webp",
  ogType: "article",
  ogSiteName: "AGSuite",
  modifiedTime: "2026-03-27T13:31:50+00:00",
  twitterCard: "summary_large_image",
  twitterLabel1: "Est. reading time",
  twitterData1: "26 minutes",
});

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "AGSuite Technologies",
  url: "https://www.agsuitetech.com/netsuite-products",
  logo: "https://www.agsuitetech.com/images/logos/agsuite-logo.webp",
  description:
    "AGSuite Technologies offers a comprehensive range of Oracle NetSuite products and cloud-based ERP solutions, including NetSuite ERP, Accounting, CRM, OneWorld, SuiteAnalytics, SuiteCommerce, Planning & Budgeting, and India Localization. Explore intelligent business management solutions that help organizations automate operations, improve financial visibility, streamline workflows, ensure compliance, and accelerate digital transformation.",
  telephone: "09461046161",
  email: "contact@agsuitetech.com",
};

export default function NetSuiteProductsPage() {
  return (
    <>
      <script
        id="netsuite-products-organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <NetSuiteSolutionsClient />
    </>
  );
}
