import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Clock3,
  Globe2,
  Headphones,
  Mail,
  MapPin,
  Phone,
  Rocket,
  Target,
  Users,
} from "lucide-react";
import FooterContactForm from "@/app/components/shared/FooterContactForm";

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

const stats = [
  { label: "Projects completed", value: "700+", icon: BriefcaseBusiness },
  { label: "Global customers", value: "250+", icon: Users },
  { label: "Industry expertise", value: "15+", icon: Target },
  { label: "Countries served", value: "10+", icon: Globe2 },
  { label: "Years of experience", value: "15+", icon: Rocket },
  { label: "Ongoing support", value: "24/7", icon: Headphones },
];

const connectionOptions = [
  {
    title: "Free Consultation",
    description: "Discuss your processes, priorities, and the right Odoo roadmap.",
    href: "/odoo/free-consultation",
    image: "/images/contact/consultation.webp",
  },
  {
    title: "Request a Quote",
    description: "Get a practical estimate aligned with applications, users, data, and integrations.",
    href: "/odoo/request-quote",
    image: "/images/contact/quote.webp",
  },
  {
    title: "Odoo Support",
    description: "Request functional or technical assistance for your Odoo environment.",
    href: "/odoo/support",
    image: "/images/contact/support.webp",
  },
];

const offices = [
  { city: "Pune", region: "Maharashtra, India", image: "/images/offices/pune_city.webp", address: "Hinjewadi Rajiv Gandhi Infotech Park, Pune – 411057" },
  { city: "Mumbai", region: "Maharashtra, India", image: "/images/offices/mumbai_city.webp", address: "Bandra Kurla Complex, Mumbai – 400051" },
  { city: "Bangalore", region: "Karnataka, India", image: "/images/offices/bangalore_city.webp", address: "Whitefield Main Road, Mahadevapura, Bangalore – 560001" },
  { city: "Hyderabad", region: "Telangana, India", image: "/images/offices/hyderabad_city.webp", address: "Hitec City, Hyderabad – 500081" },
  { city: "Gurugram", region: "Haryana, India", image: "/images/offices/gurugram_city.webp", address: "Ambience Island, NH 48, Gurugram – 122002" },
  { city: "Udaipur", region: "Rajasthan, India", image: "/images/offices/udaipur_city.webp", address: "Subcity Center, Udaipur – 313001" },
  { city: "Fort Myers", region: "Florida, USA", image: "/images/offices/florida_city.webp", address: "Metro Plantation Road, Fort Myers, FL – 33966" },
  { city: "St Austell", region: "Cornwall, UK", image: "/images/offices/uk_city.webp", address: "Drummers Hill, St Austell, Cornwall – PL26 8XR" },
];

export default function OdooContactPage() {
  return (
    <div className="min-h-screen bg-white selection:bg-[#714b67] selection:text-white">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_12%_15%,rgba(168,85,247,.24),transparent_34%),radial-gradient(circle_at_88%_82%,rgba(20,184,166,.14),transparent_32%),linear-gradient(135deg,#160d1b_0%,#2d1830_48%,#4a2944_100%)] px-5 pb-16 pt-32 text-white sm:px-8 lg:pb-20 lg:pt-36">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:48px_48px]" />
        <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-fuchsia-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-[30rem] w-[30rem] rounded-full bg-teal-400/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.94fr_1.06fr] lg:items-center lg:gap-14">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-300/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-violet-100 backdrop-blur-sm">
              <Mail className="h-4 w-4" /> Contact AGSuite
            </div>
            <h1 className="max-w-2xl text-4xl font-semibold leading-[1.08] tracking-[-.04em] sm:text-5xl lg:text-6xl">
              Transform operations with{" "}
              <span className="bg-gradient-to-r from-violet-300 via-fuchsia-200 to-teal-200 bg-clip-text text-transparent">
                connected Odoo solutions
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-violet-100/80 sm:text-lg">
              Talk to our Odoo specialists about consulting, implementation, customization, integrations, migration, training, or managed support.
            </p>

            <div className="mt-7 flex h-14 w-40 items-center rounded-xl bg-white px-4 shadow-xl shadow-black/20">
              <Image src="/images/logos/odoo-logo.png" alt="Odoo" width={132} height={48} priority className="h-auto w-full object-contain" />
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {stats.map((item) => (
                <div key={item.label} className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/[.08] p-4 backdrop-blur-sm">
                  <item.icon className="mb-3 h-5 w-5 text-violet-300" aria-hidden="true" />
                  <p className="text-2xl font-bold text-white">{item.value}</p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[.12em] text-violet-100/65">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative rounded-[2rem] border border-violet-100/80 bg-white p-6 text-slate-900 shadow-[0_30px_90px_rgba(0,0,0,.4)] sm:p-8">
            <div className="absolute inset-x-0 top-0 h-1.5 rounded-t-[2rem] bg-gradient-to-r from-[#714b67] via-violet-500 to-teal-400" />
            <p className="text-xs font-black uppercase tracking-[.18em] text-[#714b67]">Start a conversation</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#3d2138] sm:text-3xl">Talk to an Odoo Expert</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">Share your requirements and our team will contact you to discuss the right next step.</p>
            <FooterContactForm platform="Odoo" embedded subjectTitle="Odoo Contact Us Form Enquiry" />
          </div>
        </div>
      </section>

      <section className="border-y border-slate-100 bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-11 max-w-3xl text-center">
            <p className="text-xs font-black uppercase tracking-[.2em] text-[#714b67]">Choose how to connect</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-.035em] text-slate-950 sm:text-5xl">More ways to start your Odoo journey</h2>
          </div>
          <div className="grid gap-7 md:grid-cols-3">
            {connectionOptions.map((item) => (
              <Link key={item.href} href={item.href} className="group relative min-h-[390px] overflow-hidden rounded-[1.75rem] shadow-xl shadow-slate-900/10">
                <Image src={item.image} alt="" fill loading="lazy" sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#170d16] via-[#2d1830]/75 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                  <h3 className="text-2xl font-bold">{item.title}</h3>
                  <p className="mt-3 min-h-12 text-sm leading-6 text-violet-100/80">{item.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-black uppercase tracking-[.12em] text-[#4a2944]">
                    Explore <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-black uppercase tracking-[.2em] text-[#714b67]">Our global presence</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-.035em] text-slate-950 sm:text-5xl">Local conversations, global delivery</h2>
              <p className="mt-4 text-lg leading-8 text-slate-600">Connect with AGSuite teams across India, the United States, and the United Kingdom.</p>
            </div>
            <Link href="/odoo/our-offices" className="inline-flex items-center gap-2 font-bold text-[#714b67]">View all office details <ArrowRight className="h-4 w-4" /></Link>
          </div>

          <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {offices.map((office) => (
              <article key={office.city} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="relative h-36">
                  <Image src={office.image} alt={`${office.city} office location`} fill loading="lazy" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                  <MapPin className="absolute bottom-4 left-4 h-5 w-5 text-white" />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold text-slate-950">{office.city}</h3>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[.12em] text-[#714b67]">{office.region}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{office.address}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] border border-violet-100 bg-gradient-to-br from-violet-50 via-white to-teal-50 shadow-xl lg:grid-cols-[1.15fr_.85fr]">
          <div className="p-8 sm:p-12">
            <p className="text-xs font-black uppercase tracking-[.2em] text-[#714b67]">Direct contact</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-.035em] text-slate-950 sm:text-4xl">We&apos;re ready to understand your requirements</h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">Whether you are evaluating Odoo or improving an existing environment, our team can help define a practical next step.</p>
          </div>
          <div className="grid gap-4 bg-[#3d2138] p-8 text-white sm:p-10">
            <a href="mailto:contact@agsuitetech.com" className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 transition hover:bg-white/15">
              <Mail className="h-6 w-6 text-violet-300" />
              <div><p className="text-xs uppercase tracking-[.15em] text-violet-200">Email</p><p className="mt-1 font-bold">contact@agsuitetech.com</p></div>
            </a>
            <a href="tel:+919461046161" className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 transition hover:bg-white/15">
              <Phone className="h-6 w-6 text-violet-300" />
              <div><p className="text-xs uppercase tracking-[.15em] text-violet-200">Call</p><p className="mt-1 font-bold">+91 94610 46161</p></div>
            </a>
            <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4">
              <Clock3 className="h-6 w-6 text-violet-300" />
              <div><p className="text-xs uppercase tracking-[.15em] text-violet-200">Business hours</p><p className="mt-1 font-bold">Monday–Friday, 9:30 AM–6:30 PM IST</p></div>
            </div>
            <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4">
              <Building2 className="h-6 w-6 text-violet-300" />
              <div><p className="text-xs uppercase tracking-[.15em] text-violet-200">Head office</p><p className="mt-1 font-bold">Pune, Maharashtra, India</p></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
