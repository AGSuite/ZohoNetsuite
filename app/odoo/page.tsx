import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import OdooTrustMetrics from "./components/OdooTrustMetrics";
import OdooServicesBenefits from "./components/OdooServicesBenefits";
import OdooHeroSlider from "./components/OdooHeroSlider";
import OdooEcosystemSection from "./components/OdooEcosystemSection";
import OdooGrowthLeadMagnet from "./components/OdooGrowthLeadMagnet";
import { FAQ } from "@/app/components/home/FAQ";
import FooterContactForm from "@/app/components/shared/FooterContactForm";
import { getRecentOdooPosts } from "@/sanity/lib/odooFetch";
import OdooBlogsSlider from "./components/OdooBlogsSlider";
import {
  ArrowRight,
  BarChart3,
  CircleDollarSign,
  Compass,
  Factory,
  HeartHandshake,
  PackageCheck,
  PencilRuler,
  Rocket,
  ShoppingCart,
  TrendingUp,
  Users,
  Workflow,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Odoo ERP Implementation and Business Solutions",
  description:
    "Bring CRM, finance, inventory, manufacturing, projects, HR, and commerce together with Odoo implementation, customization, integration, and support from AGSuite Technologies.",
  alternates: { canonical: "https://www.agsuitetech.com/odoo" },
  openGraph: {
    title: "Odoo ERP Implementation and Business Solutions | AGSuite",
    description: "Build a connected business with a modular Odoo platform tailored to your processes.",
    url: "https://www.agsuitetech.com/odoo",
    type: "website",
  },
};

const apps = [
  { name: "CRM", detail: "Leads, pipelines, and customer activity", href: "/odoo/apps/crm", icon: HeartHandshake, image: "/images/modules/crm-card.webp", accent: "#a78bfa" },
  { name: "Accounting", detail: "Invoicing and financial operations", href: "/odoo/apps/accounting", icon: CircleDollarSign, image: "/images/modules/financial_management-card.webp", accent: "#60a5fa" },
  { name: "Sales", detail: "Quotations, orders, and subscriptions", href: "/odoo/apps/sales", icon: BarChart3, image: "/images/modules/order_management-card.webp", accent: "#fb923c" },
  { name: "Inventory", detail: "Stock, warehouse, and fulfilment", href: "/odoo/apps/inventory", icon: PackageCheck, image: "/images/modules/inventory_management-card.webp", accent: "#2dd4bf" },
  { name: "Manufacturing", detail: "Planning, quality, and maintenance", href: "/odoo/apps/manufacturing", icon: Factory, image: "/images/modules/manufacturing-card.webp", accent: "#f472b6" },
  { name: "eCommerce", detail: "Web store and connected operations", href: "/odoo/apps/ecommerce", icon: ShoppingCart, image: "/images/modules/ecommerce-card.webp", accent: "#38bdf8" },
  { name: "Projects", detail: "Tasks, timesheets, and delivery", href: "/odoo/apps/projects", icon: Workflow, image: "/images/modules/project_management-card.webp", accent: "#818cf8" },
  { name: "Employees", detail: "People and workforce workflows", href: "/odoo/apps/employees", icon: Users, image: "/images/modules/hr_management-card.webp", accent: "#fb7185" },
];


const approach = [
  { number: "01", title: "Discover", text: "Map processes, pain points, users, data, and success criteria before configuration begins.", icon: Compass },
  { number: "02", title: "Design", text: "Shape the right application mix, workflows, integrations, roles, and rollout sequence.", icon: PencilRuler },
  { number: "03", title: "Deliver", text: "Configure, migrate, test, train, and launch through controlled implementation stages.", icon: Rocket },
  { number: "04", title: "Improve", text: "Support users and evolve the platform as operating needs and priorities change.", icon: TrendingUp },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Odoo ERP implementation services",
  provider: {
    "@type": "Organization",
    name: "AGSuite Technologies",
    url: "https://www.agsuitetech.com",
  },
  url: "https://www.agsuitetech.com/odoo",
  description:
    "Odoo implementation, customization, integration, migration, training, and managed support services.",
  areaServed: "Worldwide",
};

export default async function OdooHomePage() {
  const blogs = await getRecentOdooPosts();

  return (
    <div className="overflow-x-clip bg-white">
      <Script
        id="odoo-service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <OdooHeroSlider />

      <OdooTrustMetrics />

      <OdooEcosystemSection />

      <OdooGrowthLeadMagnet />

      <OdooServicesBenefits />

      <section id="apps" className="relative overflow-hidden bg-gradient-to-br from-white via-[#f8f5ff] to-[#eef5ff] px-6 py-24 text-slate-950 sm:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgba(100,59,159,0.13),transparent_30%),radial-gradient(circle_at_88%_12%,rgba(37,99,235,0.10),transparent_28%)]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-6xl text-center">
            <h2 className="mx-auto text-[clamp(1.5rem,3.4vw,2.8rem)] font-medium leading-[1.2] tracking-[-0.045em] text-slate-950">
              One Suite.{" "}<span className="inline bg-gradient-to-r from-[#643b9f] via-[#7048c8] to-[#2563eb] bg-clip-text text-transparent">Apps that work together</span>
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">Start with the workflows that matter now, then extend the platform without rebuilding the foundation.</p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {apps.map(({ name, detail, href, icon: Icon, image, accent }) => (
              <Link prefetch={false} href={href} key={name} aria-label={`Explore Odoo ${name}`} className="group relative flex min-h-[390px] flex-col overflow-hidden rounded-2xl border shadow-xl shadow-[#643b9f]/10 transition duration-300 hover:-translate-y-2 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#643b9f] focus-visible:ring-offset-4" style={{ borderColor: `${accent}55`, backgroundColor: "#ffffff" }}>
                <div className="relative h-56 overflow-hidden bg-slate-100">
                  <Image
                    src={image}
                    alt={`${name} business module`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    loading="lazy"
                    className="object-cover object-top transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${accent}40 0%, rgba(255,255,255,0.04) 48%, transparent 76%)` }} />
                </div>
                <div className="relative flex flex-1 flex-col p-6" style={{ background: `linear-gradient(145deg, ${accent}35 0%, ${accent}14 52%, #ffffff 100%)` }}>
                  <div className="mb-5 flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white/80 shadow-sm" style={{ color: accent }}>
                      <Icon size={21} />
                    </span>
                    <ArrowRight size={19} className="text-slate-400 transition duration-300 group-hover:translate-x-1 group-hover:text-[#643b9f]" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-950">{name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{detail}</p>
                  <div className="absolute inset-x-6 bottom-0 h-px opacity-80" style={{ backgroundColor: accent }} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="industries" className="relative flex min-h-[520px] items-center overflow-hidden bg-[#171329] bg-[url('/images/industries/logistics_transport_hologram.webp')] bg-cover bg-center bg-scroll px-6 py-24 text-white sm:py-28 md:bg-fixed">
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/42 to-black/5" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl">
          <div className="max-w-xl">
            <h2 className="text-[clamp(1.5rem,3.4vw,2.8rem)] font-medium leading-[1.2] tracking-[-0.045em]">Industry-aware delivery</h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">Odoo is modular. Your implementation should be too. We shape the application mix and rollout around the processes, controls, and pace of your organization.</p>
            <Link href="/odoo/contact" className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-[#4c2d7d] shadow-xl shadow-black/20 transition hover:-translate-y-1 hover:bg-[#f7f2ff]">
              Discuss your industry needs <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      <section id="approach" className="relative overflow-hidden bg-gradient-to-br from-white via-[#f7f1ff] to-[#eaf3ff] px-6 py-24 sm:py-28">
        <div className="approach-floating-dot approach-floating-dot-one absolute h-3 w-3 rounded-full bg-[#a855f7]/70 shadow-[0_0_24px_8px_rgba(168,85,247,0.2)]" aria-hidden="true" />
        <div className="approach-floating-dot approach-floating-dot-two absolute h-4 w-4 rounded-full bg-[#3b82f6]/60 shadow-[0_0_28px_9px_rgba(59,130,246,0.18)]" aria-hidden="true" />
        <div className="approach-floating-dot approach-floating-dot-three absolute h-2.5 w-2.5 rounded-full bg-[#ec4899]/60 shadow-[0_0_22px_7px_rgba(236,72,153,0.16)]" aria-hidden="true" />
        <div className="approach-floating-dot approach-floating-dot-four absolute h-3 w-3 rounded-full bg-[#8b5cf6]/55 shadow-[0_0_24px_8px_rgba(139,92,246,0.18)]" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <h2 className="bg-gradient-to-r from-[#3f245f] via-[#643b9f] to-[#2563eb] bg-clip-text text-[clamp(1.5rem,3.4vw,2.8rem)] font-medium leading-[1.2] tracking-[-0.045em] text-transparent">Move forward in clear, manageable stages.</h2>
          </div>
          <div className="relative mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="absolute left-8 right-8 top-8 hidden h-px bg-gradient-to-r from-[#a78bfa]/30 via-[#643b9f]/60 to-[#60a5fa]/30 lg:block" aria-hidden="true">
              <ArrowRight className="approach-flow-runner absolute -top-[11px] text-[#643b9f] drop-shadow-[0_0_8px_rgba(100,59,159,0.45)]" size={22} />
              <ArrowRight className="approach-flow-runner approach-flow-runner-delay absolute -top-[11px] text-[#2563eb] drop-shadow-[0_0_8px_rgba(37,99,235,0.4)]" size={22} />
            </div>
            {approach.map((item, index) => {
              const StepIcon = item.icon;

              return (
                <article key={item.number} className="relative">
                  <span className="approach-step-icon relative z-10 grid h-16 w-16 place-items-center rounded-2xl border border-[#643b9f]/15 bg-white/90 text-[#643b9f] shadow-lg shadow-[#643b9f]/10 backdrop-blur-sm" style={{ animationDelay: `${index * 0.7}s` }}>
                    <StepIcon size={27} strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-6 text-xl font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact" className="px-6 pb-24 pt-4 sm:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.25rem] bg-[#643b9f] px-7 py-14 text-white shadow-2xl shadow-[#643b9f]/25 sm:px-12 lg:px-16 lg:py-20">
          <Image
            src="/images/contact/consultation.webp"
            alt=""
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-center"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#29103f]/95 via-[#643b9f]/82 to-[#2563eb]/45" aria-hidden="true" />
          <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border-[55px] border-white/[0.06]" />
          <div className="absolute bottom-[-6rem] right-[24%] h-56 w-56 rounded-full bg-[#2563eb]/30 blur-3xl" />
          <div className="relative max-w-3xl">
            <h2 className="max-w-3xl text-[clamp(1.5rem,3.4vw,2.8rem)] font-medium leading-[1.2] tracking-[-0.045em]">Tell us what you want your business systems to do better.</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/75">We&apos;ll help you identify the right Odoo starting point, scope, and rollout path for your organization.</p>
            <Link href="#contact-form" className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-[#643b9f] shadow-xl transition hover:-translate-y-1 hover:bg-[#f9f4f8]">
              Start a conversation <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <OdooBlogsSlider blogs={blogs} variant="small" />

      <FAQ variant="odoo" layout="sidebar" id="faq" />

      <div id="contact-form" className="scroll-mt-36">
        <FooterContactForm platform="Odoo" />
      </div>
    </div>
  );
}
