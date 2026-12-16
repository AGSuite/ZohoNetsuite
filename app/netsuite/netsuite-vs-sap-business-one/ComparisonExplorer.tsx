"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, BarChart3, Cloud, Globe2, Layers3, Network, Scale } from "lucide-react";

const items = [
  { title: "Cloud Architecture & Deployment", copy: "Compare cloud-first access, upgrades, security and deployment effort.", image: "/images/netsuite-vs-sap/cloud-architecture.svg", icon: Cloud },
  { title: "Financial Management & Reporting", copy: "See how connected financials, controls and live reporting support faster decisions.", image: "/images/netsuite-vs-sap/financial-reporting.svg", icon: BarChart3 },
  { title: "Multi-Subsidiary Management", copy: "Evaluate consolidation, intercompany processes, currencies and local requirements.", image: "/images/netsuite-vs-sap/multi-subsidiary.svg", icon: Globe2 },
  { title: "Business Intelligence & Real-Time Dashboards", copy: "Turn operational data into role-based dashboards and clear next actions.", image: "/images/netsuite-vs-sap/business-intelligence.svg", icon: Network },
  { title: "Global Operations & Multi-Currency", copy: "Plan for international entities, localization, tax and currency complexity.", image: "/images/netsuite-vs-sap/global-operations.svg", icon: Scale },
  { title: "Customization, Integration & Scalability", copy: "Understand APIs, SuiteCloud extensibility and the path from today’s needs to tomorrow’s growth.", image: "/images/netsuite-vs-sap/integration-scale.svg", icon: Layers3 },
];

export default function ComparisonExplorer() {
  const [active, setActive] = useState(0);
  const selected = items[active];
  return (
    <section id="comparison-explorer" className="bg-[#071631] px-6 py-20 text-white sm:py-28" aria-labelledby="comparison-explorer-title">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#f1a38e]">02 · Compare what matters</p>
          <h2 id="comparison-explorer-title" className="mt-4 text-[clamp(2rem,4vw,3.7rem)] font-medium leading-tight tracking-tight">Oracle NetSuite vs SAP Business One: What Should You Consider?</h2>
          <p className="mt-5 leading-8 text-slate-300">We&apos;ve created a simple visual guide highlighting the key differences between Oracle NetSuite and SAP Business One.</p>
        </div>
        <div className="mt-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {items.map((item, index) => { const Icon = item.icon; return <button key={item.title} type="button" onClick={() => setActive(index)} aria-pressed={active === index} className={`text-left rounded-2xl border p-5 transition ${active === index ? "border-[#f1a38e] bg-white/12 shadow-[0_0_0_1px_rgba(241,163,142,.25)]" : "border-white/15 bg-white/[0.04] hover:border-white/35"}`}><span className="flex items-start gap-3"><Icon className="mt-0.5 shrink-0 text-[#f1a38e]" size={21} /><span><strong className="block text-base font-medium">{item.title}</strong><span className="mt-2 block text-sm leading-6 text-slate-300">{item.copy}</span></span></span></button>; })}
          </div>
          <div className="rounded-3xl border border-white/15 bg-[#0d2345] p-4 shadow-2xl sm:p-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#f1a38e]/35 bg-[#071631] p-3"><Image key={selected.image} src={selected.image} alt={`NetSuite advantage: ${selected.title}`} width={900} height={520} className="h-auto w-full rounded-xl" priority={active === 0} /></div>
            <div className="flex items-center justify-between gap-4 px-1 pt-5"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f1a38e]">NetSuite perspective</p><h3 className="mt-2 text-2xl font-medium">{selected.title}</h3></div><ArrowRight className="shrink-0 text-[#f1a38e]" /></div>
            <p className="mt-3 px-1 text-sm leading-7 text-slate-300">Discover how NetSuite&apos;s unified cloud platform, OneWorld capabilities and SuiteCloud technology can help your business streamline operations and prepare for its next stage of growth.</p>
          </div>
        </div>
      </div>
    </section>
  );
}