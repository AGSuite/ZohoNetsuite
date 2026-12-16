import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { NETSUITE_COMPARISON_PATH } from "@/app/lib/routes";
import { SITE_URL } from "@/app/lib/seo";
import { ArrowRight, ChartNoAxesCombined, ClipboardCheck, Workflow } from "lucide-react";
import ComparisonLeadForm, { GuideHighlightButton } from "./ComparisonLeadForm";
import ComparisonExplorer from "./ComparisonExplorer";
import ClientCarousel from "./ClientCarousel";
import { comparisonButton } from "./buttonStyles";

const comparisonUrl = `${SITE_URL}${NETSUITE_COMPARISON_PATH}`;

export const metadata: Metadata = {
  title: "Oracle NetSuite vs SAP Business One",
  description: "Compare Oracle NetSuite and SAP Business One across cloud deployment, financial management, scalability, reporting, and global operations.",
  keywords: ["Oracle NetSuite vs SAP Business One", "NetSuite vs SAP B1", "ERP comparison guide", "Cloud ERP comparison", "NetSuite ERP", "SAP Business One", "ERP consulting"],
  alternates: { canonical: comparisonUrl },
  openGraph: { title: "Oracle NetSuite vs SAP Business One", description: "Evaluate two ERP approaches against the requirements that matter to your next stage of growth.", url: comparisonUrl, type: "website" },
};

const testimonials = [
  ["Amanda Morrison", "VP", "We had a difficult experience with our previous technology vendor, which eventually led to a disruption in our contract. When we connected with AGSuite, their team gave us the confidence to upgrade our business technology and move forward with Oracle NetSuite ERP. It has been three years of working together, and we appreciate their consistent customer service, timely query resolution and continued support."],
  ["Anthony Jenner", "Director", "Working with a comprehensive ERP platform like Oracle NetSuite ERP comes with its own learning curve. The team at AGSuite helped us navigate this by providing consistent support, understanding our business requirements and addressing our queries. Their assistance has helped us streamline our operations and bring more structure to our day-to-day processes."],
  ["William Ramey", "VP of Finance & Administration", "Ankur and his team at AGSuite have been extremely cooperative in addressing our technology requirements. With Oracle NetSuite ERP, they helped us develop better customer service processes, templates and forms to collect accurate customer feedback. They also supported us with PDF and PHP formatting and API integration requirements."],
  ["Vivek Kulkarni", "Director", "What stood out about AGSuite Technologies was their approach to our Oracle NetSuite ERP implementation. The team took time to understand our processes, suggested practical solutions and responded promptly whenever we had concerns. Their involvement and hands-on support made the implementation process much easier for our team."],
  ["Atul Gupta", "CFO", "AGSuite Technologies helped us understand how Oracle NetSuite ERP could align with our business requirements. Their team demonstrated a good understanding of our processes and guided us through the ERP evaluation. Their inputs helped us identify opportunities to improve operational visibility and manage our business processes more efficiently."],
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
              Discover why Oracle NetSuite stands out as a efficient, more scalable alternative to SAP Business One
            </p>
            <p className="mt-2 max-w-2xl leading-7 text-slate-200">
              Explore the differences between Oracle NetSuite and SAP Business One across growth, operational control, financial visibility, and long-term flexibility.
            </p>
            <GuideHighlightButton />
          </div>
          <div className="w-full max-w-[390px] justify-self-center lg:relative lg:top-6 lg:-mb-20 lg:justify-self-end">
            <ComparisonLeadForm />
          </div>
        </div>
      </section>

      <section aria-labelledby="growth-heading" className="mx-auto max-w-[1344px] px-5 py-12 lg:px-14 lg:pb-14 lg:pt-20">
        <h2 id="growth-heading" className={heading}>Is Your ERP Ready for Your Business Growth?</h2>
        <div className="mt-6 grid gap-6 leading-7 text-slate-600 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
          <div className="space-y-3">
            <p>Disconnected systems, manual data entry, increasing spreadsheets and complex business processes can limit operational efficiency as your business grows.</p>
            <p>A unified cloud ERP solution helps overcome these challenges by connecting finance, inventory, sales and operations on a single platform.</p>
          </div>
          <div className="space-y-3 border-t border-slate-200 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
            <h3 className="text-xl font-semibold tracking-tight text-[#102640]">But which ERP solution is right for your business?</h3>
            <p>Choosing an ERP is a strategic business decision. You need to consider scalability, financial visibility, multi-entity management, flexibility and long-term business requirements.</p>
          </div>
        </div>
      </section>

      <ComparisonExplorer />

      <section aria-labelledby="consult-heading" className="relative isolate bg-[#071631] px-5 py-11 text-white lg:px-14 lg:py-14">
        <Image
          src="/images/lap/netsuite_final_cta_bg_hd.webp"
          alt=""
          fill
          sizes="100vw"
          className="-z-20 object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#04152b] via-[#071b34]/90 to-[#071b34]/50 max-md:bg-[#071631]/60" />
        <div className="mx-auto max-w-[1232px]">
          <h2 id="consult-heading" className="text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-[clamp(1.75rem,3.5vw,2.25rem)]">
            Take the Next Step with AGSuite Technologies
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-100">
            At AGSuite Technologies, we help you evaluate, implement and optimize Oracle NetSuite to improve efficiency, visibility and control across your business.
          </p>
          <ul className="mt-5 flex flex-wrap justify-between gap-y-3 sm:justify-start sm:gap-x-6">
            {[
              { icon: ClipboardCheck, label: "ERP evaluation" },
              { icon: Workflow, label: "Implementation" },
              { icon: ChartNoAxesCombined, label: "Optimization" },
            ].map(({ icon: Icon, label }) => (
              <li key={label} className="flex flex-col items-center gap-2 text-xs font-medium sm:flex-row sm:text-sm">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-cyan-200/25 bg-sky-400/15 text-cyan-200">
                  <Icon size={17} aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-col items-start justify-between gap-5 border-t border-white/25 pt-6 lg:flex-row lg:items-center">
            <div>
              <h3 className="text-balance text-xl font-semibold tracking-tight md:text-2xl">Curious About What Oracle NetSuite Can Offer?</h3>
              <p className="mt-2 max-w-3xl leading-6 text-slate-100">
                Get expert insights into NetSuite&apos;s capabilities and discover the right ERP approach for your organization.
              </p>
            </div>
            <a href="#guide-form" className={`${cta} shrink-0`}>
              Get Your Free Guide <ArrowRight aria-hidden="true" size={18} />
            </a>
          </div>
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
