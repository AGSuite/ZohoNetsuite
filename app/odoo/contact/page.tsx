import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  Headphones,
  Layers3,
  RefreshCw,
  Route,
  Settings2,
  Target,
} from "lucide-react";
import FooterContactForm from "@/app/components/shared/FooterContactForm";
import OdooContactLocations from "./OdooContactLocations";

export const metadata: Metadata = {
  title: "Contact Our Odoo Experts",
  description:
    "Contact AGSuite Technologies for Odoo consulting, implementation, customization, integration, migration, training, and managed support.",
  keywords: [
    "contact Odoo partner",
    "Odoo consultation",
    "Odoo implementation partner",
    "Odoo support",
    "AGSuite Technologies",
  ],
  alternates: { canonical: "/odoo/contact" },
  openGraph: {
    title: "Contact Our Odoo Experts | AGSuite Technologies",
    description:
      "Discuss your Odoo requirements with specialists in consulting, implementation, customization, integrations, migration, and support.",
    url: "/odoo/contact",
    type: "website",
  },
};

const odooAdvantages = [
  { title: "Process-led consultation", icon: Target },
  { title: "Application and edition fit", icon: Layers3 },
  { title: "Practical rollout roadmap", icon: Route },
  { title: "Configuration and customization", icon: Settings2 },
  { title: "Data and integration planning", icon: RefreshCw },
  { title: "Training and ongoing support", icon: Headphones },
];

const connectionOptions = [
  {
    title: "Free Consultation",
    description: "Discuss your Odoo priorities with our team.",
    href: "/odoo/free-consultation",
    image: "/images/contact/consultation.webp",
    icon: Target,
  },
  {
    title: "Request Quote",
    description: "Get an estimate shaped around your Odoo scope.",
    href: "/odoo/request-quote",
    image: "/images/contact/quote.webp",
    icon: Clock,
  },
  {
    title: "Careers",
    description: "Explore opportunities with the AGSuite team.",
    href: "/odoo/careers",
    image: "/images/contact/carrer.webp",
    icon: Briefcase,
  },
];

export default function OdooContactPage() {
  return (
    <div className="min-h-screen bg-white selection:bg-[#714b67] selection:text-white">
      <section className="relative flex min-h-[90vh] items-center overflow-hidden bg-[radial-gradient(ellipse_90%_90%_at_50%_-15%,rgba(113,75,103,.42),rgba(20,10,20,.98)_70%),linear-gradient(135deg,#160d1b_0%,#2d1830_50%,#4a2944_100%)]">
        <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.04)_1px,transparent_1px)] [background-size:48px_48px]" />
        <div className="pointer-events-none absolute -left-24 -top-24 h-[650px] w-[650px] rounded-full bg-gradient-to-br from-[#a2678f]/30 via-fuchsia-400/10 to-transparent blur-[120px]" />
        <div className="pointer-events-none absolute right-0 top-1/4 h-[550px] w-[550px] rounded-full bg-gradient-to-bl from-amber-300/10 via-violet-500/15 to-transparent blur-[130px]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
          <div className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="flex flex-col justify-between pt-6 lg:pt-8">
              <div>
                <h1 className="mb-3 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px] xl:text-[48px]">
                  Transform Your Operations with{" "}
                  <span className="bg-gradient-to-r from-violet-300 via-fuchsia-200 to-amber-200 bg-clip-text text-transparent">
                    Odoo
                  </span>
                </h1>
                <div className="mb-4 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#a2678f] to-amber-300" />
                <p className="mb-5 max-w-lg text-base leading-relaxed text-gray-300 sm:text-lg">
                  Connect finance, sales, inventory, manufacturing, HR, projects, and customer operations with an Odoo roadmap built around your business.
                </p>

                <div className="relative mb-7 h-16 w-56">
                  <Image
                    src="/images/logos/odoo-logo.webp"
                    alt="Odoo business management software"
                    fill
                    priority
                    sizes="224px"
                    className="object-contain object-left brightness-0 invert"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {odooAdvantages.map((item) => (
                  <div key={item.title} className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[.07] px-4 py-3.5 backdrop-blur-sm transition hover:border-violet-300/35 hover:bg-white/[.11]">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-violet-200 transition group-hover:bg-[#a2678f] group-hover:text-white">
                      <item.icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="text-sm font-semibold text-white/90">{item.title}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative w-full">
              <div className="pointer-events-none absolute -inset-1 -z-10 rounded-3xl bg-gradient-to-r from-[#a2678f]/45 via-violet-400/25 to-amber-300/25 blur-xl" />
              <div className="relative min-h-[580px] w-full overflow-hidden rounded-2xl border border-violet-100/80 bg-white p-6 shadow-[0_20px_50px_-10px_rgba(113,75,103,.28),0_30px_70px_rgba(0,0,0,.35)] sm:p-7">
                <div className="absolute inset-x-0 top-0 z-20 h-1.5 bg-gradient-to-r from-[#714b67] via-[#a2678f] to-amber-400" />
                <div className="relative z-10 pt-1">
                  <h2 className="mb-1 bg-gradient-to-r from-[#714b67] via-[#8f4f7d] to-[#4a2944] bg-clip-text text-xl font-extrabold tracking-tight text-transparent sm:text-2xl">
                    Talk to an Odoo Expert
                  </h2>
                  <p className="mb-1 text-xs leading-5 text-slate-500">
                    Share your requirements and we&apos;ll help define the right next step.
                  </p>
                  <FooterContactForm platform="Odoo" embedded subjectTitle="Odoo Contact Us Form Enquiry" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-gray-100 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-10 max-w-4xl text-center">
            <h2 className="text-3xl font-medium tracking-tight text-gray-900 sm:text-5xl">
              Explore More Ways to{" "}
              <span className="bg-gradient-to-r from-[#714b67] to-[#a2678f] bg-clip-text text-transparent">Connect</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
            {connectionOptions.map((item) => (
              <Link key={item.href} href={item.href} className="group relative flex h-[380px] flex-col justify-end overflow-hidden rounded-3xl border border-gray-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[#714b67]/20 sm:h-[420px]">
                <Image src={item.image} alt={item.title} fill loading="lazy" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#170d16] via-[#2d1830]/70 to-transparent opacity-95" />
                <div className="relative z-10 p-6 text-left text-white sm:p-8">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#a2678f]/35 backdrop-blur-md transition group-hover:bg-[#a2678f]">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-1.5 text-2xl font-medium">{item.title}</h3>
                  <p className="mb-5 text-sm text-gray-300">{item.description}</p>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#4a2944]">
                    Explore More <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-[#a2678f] to-amber-400 transition-all duration-500 group-hover:w-full" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <OdooContactLocations />

      <section className="bg-slate-50 px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-7 rounded-3xl border border-violet-100 bg-white p-7 shadow-sm sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="flex gap-4">
            <CheckCircle2 className="mt-1 h-7 w-7 shrink-0 text-[#714b67]" />
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Not sure where to begin with Odoo?</h2>
              <p className="mt-2 max-w-3xl leading-7 text-slate-600">We can review your current processes, systems, users, and priorities before recommending applications or an implementation approach.</p>
            </div>
          </div>
          <Link href="/odoo/free-consultation" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#714b67] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#5d3e56]">
            Book a Free Consultation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
