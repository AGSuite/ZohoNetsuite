import type { Metadata } from "next";
import OdooContactPageTemplate from "../components/OdooContactPageTemplate";

export const metadata: Metadata = {
  title: "Request an Odoo Quote",
  description: "Request a tailored Odoo implementation, customization, integration, or support quote from AGSuite Technologies.",
  alternates: { canonical: "/odoo/request-quote" },
};

export default function OdooRequestQuotePage() {
  return (
    <OdooContactPageTemplate
      eyebrow="Odoo request quote"
      title="Get an Odoo quote"
      accent="built around your requirements"
      description="Share your priorities and receive a structured Odoo proposal aligned with your applications, users, integrations, data, and rollout goals."
      panelTitle="Request Your Odoo Quote"
      panelDescription="Tell us what you need so our Odoo team can prepare the right scope and quotation."
      steps={[
        { title: "Scope analysis", description: "Review the processes, teams, and Odoo applications in scope." },
        { title: "Solution mapping", description: "Align standard capabilities, configuration, and required customization." },
        { title: "Implementation estimate", description: "Structure delivery phases, effort, dependencies, and timelines." },
        { title: "Support options", description: "Plan training, go-live assistance, and ongoing managed support." },
      ]}
      benefits={["Requirements-focused solution planning", "Transparent implementation scope", "Practical integration and migration review", "Flexible rollout and support options"]}
    />
  );
}
