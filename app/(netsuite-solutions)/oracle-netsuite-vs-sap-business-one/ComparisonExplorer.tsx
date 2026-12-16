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
    <section id="comparison-explorer" aria-labelledby="comparison-title" className="scroll-mt-20 border-t border-sky-100 bg-gradient-to-br from-[#eaf5ff] via-white to-[#edf6ff] px-5 py-12 lg:px-14 lg:py-16">
      <div className="mx-auto max-w-[1232px] text-center">
        <h2 id="comparison-title" className="text-balance text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
          Oracle NetSuite vs SAP Business One: What Should You Consider?
        </h2>
        <p className="mt-4 leading-7 text-slate-600">
          We&apos;ve created a simple guide highlighting the key differences between Oracle NetSuite and SAP Business One:
        </p>
        <ul className="mt-8 grid gap-4 text-left md:grid-cols-2 lg:grid-cols-3">
          {criteria.map(({ title, icon: Icon }) => (
            <li key={title} className="flex items-center gap-4 rounded-2xl border border-blue-100 bg-white/90 p-5 font-medium leading-6 shadow-sm shadow-blue-900/5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sky-50 text-sky-700">
                <Icon aria-hidden="true" size={22} />
              </span>
              {title}
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-7 max-w-4xl text-pretty leading-7 text-slate-600">
          Discover how Oracle NetSuite&apos;s unified cloud platform, OneWorld capabilities and SuiteCloud technology can help your business streamline operations and prepare for its next stage of growth.
        </p>
      </div>
    </section>
  );
}
