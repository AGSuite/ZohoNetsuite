import type { Metadata } from "next";
import OdooContactPageTemplate from "../components/OdooContactPageTemplate";

export const metadata: Metadata = {
  title: "Free Odoo Consultation",
  description: "Book a free Odoo consultation with AGSuite Technologies to discuss applications, implementation, integration, and business priorities.",
  alternates: { canonical: "/odoo/free-consultation" },
};

export default function OdooFreeConsultationPage() {
  return (
    <OdooContactPageTemplate
      eyebrow="Free Odoo consultation"
      title="Discuss your business goals with"
      accent="an Odoo specialist"
      description="Start with a focused conversation about your current processes, operational challenges, and the Odoo capabilities that can support your next stage of growth."
      panelTitle="Book Your Free Consultation"
      panelDescription="Share your business requirements and our Odoo team will contact you to arrange the consultation."
      steps={[
        { title: "Discovery call", description: "Understand your priorities, teams, systems, and expected outcomes." },
        { title: "Process review", description: "Identify disconnected workflows, manual effort, and improvement areas." },
        { title: "Solution direction", description: "Map suitable Odoo applications and an achievable rollout approach." },
        { title: "Recommended next steps", description: "Leave with a clearer view of scope, dependencies, and priorities." },
      ]}
      benefits={["No-obligation initial discussion", "Business-first Odoo guidance", "Application and integration recommendations", "Clear implementation considerations"]}
    />
  );
}
