import type { Metadata } from "next";

import { LandingThankYouTemplate } from "@/app/best-cloud-based-erp-software/free-consultation/thankyou/page";

export const metadata: Metadata = {
  title: "Thank You | AGSuite India Localization for NetSuite",
  description:
    "Thank you for contacting AGSuite Technologies about India Localization for Oracle NetSuite.",
  alternates: {
    canonical: "/agsuite-india-localization-for-netsuite/thank-you",
  },
  robots: {
    index: false,
    follow: false,
  },
};

const nextSteps = [
  "Our consultant will review your India localization and compliance requirements",
  "You will receive a call within 1 business day",
  "We will schedule a personalised NetSuite India Localization discussion",
];

export default function IndiaLocalizationThankYouPage() {
  return (
    <LandingThankYouTemplate
      confirmationLine="Your India Localization consultation request has been received."
      expertLine="Our NetSuite compliance expert will get in touch with you shortly."
      steps={nextSteps}
      backHref="/agsuite-india-localization-for-netsuite"
      backLabel="Back to India Localization Page"
    />
  );
}
