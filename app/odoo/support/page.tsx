import type { Metadata } from "next";
import OdooContactPageTemplate from "../components/OdooContactPageTemplate";

export const metadata: Metadata = {
  title: "Odoo Support Services",
  description: "Request functional and technical Odoo support from AGSuite Technologies for configuration, integrations, workflows, and ongoing improvements.",
  alternates: { canonical: "/odoo/support" },
};

export default function OdooSupportPage() {
  return (
    <OdooContactPageTemplate
      eyebrow="Odoo support"
      title="Keep your Odoo platform"
      accent="reliable and improving"
      description="Get structured functional and technical assistance for Odoo configuration, workflows, integrations, upgrades, user adoption, and day-to-day platform requirements."
      panelTitle="Request Odoo Support"
      panelDescription="Describe your Odoo support requirement and our team will review the request."
      steps={[
        { title: "Issue assessment", description: "Capture the affected process, users, environment, and business impact." },
        { title: "Priority review", description: "Classify the request and confirm the most appropriate response path." },
        { title: "Expert assignment", description: "Connect functional or technical specialists based on the requirement." },
        { title: "Resolution plan", description: "Resolve, test, document, and identify preventive improvements." },
      ]}
      benefits={["Functional and technical Odoo assistance", "Configuration and workflow troubleshooting", "Integration and upgrade support", "Continuous platform improvement"]}
    />
  );
}
