import React from 'react';
import Script from 'next/script';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AGSuite India Localization SuiteApp for NetSuite | GST, e-Invoice & TDS Compliance',
  description:
    'Achieve 100% statutory compliance in India with AGSuite India Localization for Oracle NetSuite. Native GST, real-time e-Invoicing, e-Way Bill, TDS/TCS, MCA Audit Trail, and Schedule III reporting.',
  keywords: [
    'NetSuite India Localization',
    'NetSuite GST Solution',
    'NetSuite e-Invoicing India',
    'NetSuite e-Way Bill SuiteApp',
    'NetSuite TDS TCS Compliance',
    'NetSuite MCA Audit Trail Rule',
    'Oracle NetSuite India Partner',
    'AGSuite Technologies',
  ],
  alternates: {
    canonical: 'https://www.agsuitetech.com/agsuite-india-localization-for-netsuite/',
  },
  openGraph: {
    title: 'AGSuite India Localization SuiteApp for Oracle NetSuite',
    description:
      'Seamless GST, e-Invoicing, e-Way Bill, TDS, and MCA Audit Trail compliance built natively on Oracle NetSuite.',
    url: 'https://www.agsuitetech.com/agsuite-india-localization-for-netsuite/',
    siteName: 'AGSuite Technologies',
    type: 'website',
  },
};

export default function IndiaLocalizationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* India Localization Google Tag Manager */}
      <Script
        id="india-localization-gtm"
        src="https://www.googletagmanager.com/gtm.js?id=GTM-KRNS3FNL"
        strategy="afterInteractive"
      />
      <Script id="india-localization-gtm-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = window.gtag || gtag;
          gtag('js', new Date());
        `}
      </Script>

      {/* Additional Google Ads tag for the India Localization campaign */}
      <Script
        id="india-localization-google-ads"
        src="https://www.googletagmanager.com/gtag/js?id=AW-18240968697"
        strategy="afterInteractive"
      />
      <Script id="india-localization-google-ads-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = window.gtag || gtag;
          gtag('js', new Date());
          gtag('config', 'AW-18240968697');
        `}
      </Script>

      {children}

      {/* Zoho SalesIQ chatbot intentionally disabled on landing pages. */}

      {/* Zoho CRM Analytics script */}
      <Script
        src="https://crm.zoho.in/crm/javascript/zcga.js"
        strategy="lazyOnload"
      />
    </>
  );
}
