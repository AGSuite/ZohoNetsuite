import React from 'react';
import dynamic from 'next/dynamic';
import { ZOHO_ALL_PRODUCTS_SIGNUP_URL } from '@/app/zoho/data/zohoProductSignupLinks';

const ZohoSolutionsClient = dynamic(() => import('@/app/zoho/solutions/components/ZohoSolutionsClient'), {
  loading: () => <div className="min-h-screen bg-[#000814] animate-pulse" />
});

export default function ZohoProductsPage() {
  return (
    <ZohoSolutionsClient
      heroCtaLabel="Sign up for Zoho Products"
      heroCtaHref={ZOHO_ALL_PRODUCTS_SIGNUP_URL}
    />
  );
}
