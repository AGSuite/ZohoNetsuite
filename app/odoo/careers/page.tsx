import type { Metadata } from "next";
import OdooContactPageTemplate from "../components/OdooContactPageTemplate";

export const metadata: Metadata = {
  title: "Odoo Careers at AGSuite Technologies",
  description: "Explore Odoo consulting, development, implementation, support, and business technology career opportunities at AGSuite Technologies.",
  alternates: { canonical: "/odoo/careers" },
};

export default function OdooCareersPage() {
  return (
    <OdooContactPageTemplate
      eyebrow="Odoo careers"
      title="Build your Odoo career"
      accent="with AGSuite Technologies"
      description="Work with a team focused on practical business transformation across Odoo consulting, implementation, development, integration, training, and customer success."
      panelTitle="Share Your Profile"
      panelDescription="The careers application form will be integrated in this reserved space."
      showLeadForm={false}
      steps={[
        { title: "Explore opportunities", description: "Find roles aligned with your Odoo, technology, and business skills." },
        { title: "Share your profile", description: "Tell us about your experience, interests, and career direction." },
        { title: "Meet the team", description: "Discuss the role, working environment, and customer impact." },
        { title: "Grow with AGSuite", description: "Develop practical expertise across industries and Odoo capabilities." },
      ]}
      benefits={["Odoo and business process exposure", "Collaborative project environment", "Continuous learning opportunities", "Work across diverse customer requirements"]}
    />
  );
}
