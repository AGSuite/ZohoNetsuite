import type { Metadata } from "next";
import OdooResourcePlaceholder from "../components/OdooResourcePlaceholder";

export const metadata: Metadata = {
  title: "Odoo Case Studies",
  description: "Explore AGSuite Technologies Odoo case studies covering implementation, integration, process improvement, and connected business operations.",
  alternates: { canonical: "/odoo/case-studies" },
};

export default function OdooCaseStudiesPage() {
  return <OdooResourcePlaceholder type="case-studies" />;
}
