import { BarChart3, Building2, Cloud, Globe2, PlugZap, ReceiptText } from "lucide-react";

const criteria = [
  { title: "Cloud Architecture & Deployment", icon: Cloud },
  { title: "Financial Management & Reporting", icon: ReceiptText },
  { title: "Multi-Subsidiary Management", icon: Building2 },
  { title: "Business Intelligence & Real-Time Dashboards", icon: BarChart3 },
  { title: "Global Operations & Multi-Currency", icon: Globe2 },
  { title: "Customization, Integration & Scalability", icon: PlugZap },
];

export default function ComparisonExplorer() {
  return (
    <section id="comparison-explorer" aria-labelledby="comparison-title" className="mx-auto max-w-[1344px] scroll-mt-20 px-5 py-12 lg:px-14 lg:pb-16">
      <div className="lg:w-[61%]">
        <h2 id="comparison-title" className="text-balance text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
          Oracle NetSuite vs SAP Business One: What Should You Consider?
        </h2>
        <p className="mt-4 leading-7 text-slate-600">
          We&apos;ve created a simple visual guide highlighting the key differences between{" "}
          <strong className="font-semibold text-[#102640]">Oracle NetSuite and SAP Business One</strong>:
        </p>
      </div>
      <ul className="mt-7 grid gap-x-8 border-b border-slate-200 md:grid-cols-2 lg:grid-cols-3">
        {criteria.map(({ title, icon: Icon }) => (
          <li key={title} className="flex items-center gap-4 border-t border-slate-200 py-5 font-medium leading-6">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sky-50 text-sky-700">
              <Icon aria-hidden="true" size={22} />
            </span>
            {title}
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-5xl leading-7 text-slate-600">
        Discover how Oracle NetSuite&apos;s unified cloud platform, OneWorld capabilities and SuiteCloud technology can help your business streamline operations and prepare for its next stage of growth.
      </p>
    </section>
  );
}
