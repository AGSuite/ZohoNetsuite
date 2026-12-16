import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, ChartNoAxesCombined, ClipboardCheck, FileText, Workflow } from "lucide-react";
import ComparisonLeadForm from "./ComparisonLeadForm";
import ComparisonExplorer from "./ComparisonExplorer";
import ClientCarousel from "./ClientCarousel";
import { comparisonButton } from "./buttonStyles";

export const metadata: Metadata = {
  title: "Oracle NetSuite vs SAP Business One | AGSuite Technologies",
  description: "Compare Oracle NetSuite and SAP Business One across cloud deployment, financial management, scalability, reporting, and global operations.",
  keywords: ["Oracle NetSuite vs SAP Business One", "NetSuite vs SAP B1", "ERP comparison guide", "Cloud ERP comparison", "NetSuite ERP", "SAP Business One", "ERP consulting"],
  alternates: { canonical: "https://www.agsuitetech.com/netsuite/netsuite-vs-sap-business-one" },
  openGraph: { title: "Oracle NetSuite vs SAP Business One", description: "Evaluate two ERP approaches against the requirements that matter to your next stage of growth.", url: "https://www.agsuitetech.com/netsuite/netsuite-vs-sap-business-one", type: "website" },
};

const testimonials = [
  ["Amanda Morrison", "VP", "We had a difficult experience with our previous technology vendor, which eventually led to a disruption in our contract. When we connected with AGSuite, their team gave us the confidence to move forward with Oracle NetSuite and upgrade our business technology. It has been three years of working together, and we appreciate their consistent customer service, timely query resolution and continued support."],
  ["Anthony Jenner", "Director", "Working with a comprehensive ERP platform like Oracle NetSuite comes with its own learning curve. The team at AGSuite helped us navigate this by providing consistent support, understanding our business requirements and addressing our queries. Their assistance has helped us streamline our operations and bring more structure to our day-to-day processes."],
  ["William Ramey", "VP of Finance & Administration", "Ankur and his team at AGSuite have been extremely cooperative in addressing our technology requirements. With Oracle NetSuite, they helped us develop better customer service processes, templates and forms to collect accurate customer feedback. They also supported us with PDF and PHP formatting and API integration requirements."],
  ["Vivek Kulkarni", "Director", "What stood out about AGSuite Technologies was their approach to our Oracle NetSuite implementation. The team took time to understand our processes, suggested practical solutions and responded promptly whenever we had concerns. Their involvement and hands-on support made the implementation process much easier for our team."],
  ["Atul Gupta", "CFO", "AGSuite Technologies helped us understand how Oracle NetSuite could align with our business requirements. Their team demonstrated a good understanding of our processes and guided us through the ERP evaluation. Their inputs helped us identify opportunities to improve operational visibility and manage our business processes more efficiently."],
];

const cta = `inline-flex ${comparisonButton}`;
const heading = "text-balance text-3xl font-semibold leading-tight tracking-tight md:text-4xl";

export default function NetSuiteVsSapPage() {
  return (
    <div className="bg-white text-[#102640]">
      <section aria-labelledby="comparison-hero" className="relative bg-[#071631] px-5 text-white lg:px-14">
        <Image
          src="/images/netsuite-vs-sap/netsuite-vs-sap-hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-right opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071631] via-[#071631]/90 to-[#071631]/25" />
        <div className="relative mx-auto grid max-w-[1232px] items-center gap-7 py-8 sm:py-10 lg:grid-cols-[1fr_36%] lg:gap-12">
          <div>
            <h1 id="comparison-hero" className="text-balance text-[clamp(2.15rem,4.2vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.035em]">
              Oracle NetSuite vs SAP Business One
            </h1>
            <p className="mt-4 text-lg font-medium leading-snug text-sky-100 sm:text-xl">
              Discover the smarter ERP choice for your business&apos;s next chapter.
            </p>
            <p className="mt-2 max-w-2xl leading-7 text-slate-200">
              Explore the differences between Oracle NetSuite and SAP Business One across growth, operational control, financial visibility, and long-term flexibility.
            </p>
            <a href="#comparison-explorer" className={`${cta} mt-5 text-sm`}>
              Explore the ERP comparison <ArrowDown aria-hidden="true" size={17} />
            </a>
          </div>
          <div className="w-full max-w-[390px] justify-self-center lg:-mb-32 lg:justify-self-end">
            <ComparisonLeadForm />
          </div>
        </div>
      </section>

      <ComparisonExplorer />

      <section aria-labelledby="consult-heading" className="relative isolate bg-[#071631] px-5 py-14 text-white lg:px-14 lg:py-20">
        <Image
          src="/images/lap/netsuite_final_cta_bg_hd.webp"
          alt=""
          fill
          sizes="100vw"
          className="-z-20 object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#04152b] via-[#071b34]/90 to-[#071b34]/35 max-md:bg-[#071631]/50" />
        <div className="mx-auto max-w-[1232px]">
          <div className="max-w-2xl">
            <h2 id="consult-heading" className={heading}>Take the Next Step with AGSuite Technologies</h2>
            <p className="mt-5 leading-7 text-slate-100">
              At AGSuite Technologies, we help businesses evaluate, implement and maximize the potential of Oracle NetSuite.
            </p>
            <p className="mt-3 leading-7 text-slate-100">
              Our team understands your business requirements and helps identify the right ERP approach to improve efficiency, visibility and operational control.
            </p>
            <ul className="mt-8 grid gap-4 border-t border-white/25 pt-6 sm:grid-cols-3">
              {[
                { icon: ClipboardCheck, label: "ERP evaluation" },
                { icon: Workflow, label: "Implementation" },
                { icon: ChartNoAxesCombined, label: "Optimization" },
              ].map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3 text-sm font-semibold">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-cyan-200/30 bg-sky-400/15 text-cyan-200">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="free-guide-heading" className="mx-auto max-w-[1344px] px-5 py-10 lg:px-14 lg:py-14">
        <div className="flex flex-col items-start gap-6 rounded-2xl border border-sky-100 bg-gradient-to-r from-sky-50 to-teal-50 p-6 lg:flex-row lg:items-center lg:p-9">
          <FileText className="shrink-0 text-sky-700" size={40} aria-hidden="true" />
          <div className="grow">
            <h2 id="free-guide-heading" className="text-2xl font-semibold tracking-tight md:text-3xl">Curious About What Oracle NetSuite Can Offer?</h2>
            <p className="mt-2 max-w-2xl leading-7 text-slate-600">
              Get expert insights into NetSuite&apos;s capabilities and discover the right ERP approach for your organization.
            </p>
          </div>
          <a href="#guide-form" className={`${cta} shrink-0`}>
            Get Your Free Guide <ArrowRight aria-hidden="true" size={18} />
          </a>
        </div>
      </section>

      <ClientCarousel testimonials={testimonials} />

      <section aria-labelledby="final-cta-heading" className="mx-auto max-w-[1344px] px-5 py-12 lg:px-14 lg:py-16">
        <div className="relative isolate flex flex-col items-center justify-between gap-7 overflow-hidden rounded-3xl bg-slate-950 px-6 py-12 text-center text-white shadow-xl lg:flex-row lg:px-14 lg:py-16 lg:text-left">
          <Image
            src="/images/netsuiteimages/background/netsuiteCTA.webp"
            alt=""
            fill
            sizes="(max-width: 1344px) 100vw, 1232px"
            className="-z-20 object-cover object-center"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/95 via-slate-950/75 to-slate-950/45" />
          <div>
            <h2 id="final-cta-heading" className={heading}>Ready to Transform Your Business?</h2>
            <p className="mt-2 text-lg text-slate-100">Make AGSuite your partner for success.</p>
          </div>
          <Link href="/netsuite/free-consultation" className={`${cta} shrink-0`}>
            Get Free Consultation <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
