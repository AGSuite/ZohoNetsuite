"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import {
  Brain, Zap, Target, ArrowRight, Check, ChevronRight, Layers,
  TrendingUp, CheckCircle2, Bot, LineChart, ShieldCheck, Lightbulb, Sparkles,
} from "lucide-react";
import { FAQ } from "@/app/components/home/FAQ";
import ContactFormDesign4 from "@/app/netsuite/components/ContactFormDesign4";
import NSServicesSection from '@/app/netsuite/components/NSServicesSection';

const CTA_PARTICLES = [
  { w: 2.1, h: 1.6, top: 12, left: 8, dur: 5.2, delay: 0.5 },
  { w: 1.4, h: 2.1, top: 28, left: 22, dur: 4.1, delay: 1.2 },
  { w: 2.8, h: 1.2, top: 45, left: 37, dur: 6.3, delay: 0.8 },
  { w: 1.7, h: 2.4, top: 62, left: 55, dur: 3.8, delay: 2.1 },
  { w: 2.3, h: 1.8, top: 78, left: 70, dur: 5.5, delay: 0.3 },
  { w: 1.2, h: 1.5, top: 90, left: 85, dur: 4.7, delay: 1.9 },
  { w: 2.6, h: 2.0, top: 5, left: 50, dur: 3.5, delay: 0.6 },
  { w: 1.9, h: 1.3, top: 33, left: 72, dur: 6.1, delay: 1.4 },
];

function Counter({ value }: { value: number }) {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.1 });
  const spring = useSpring(0, { mass: 0.8, stiffness: 75, damping: 15 });
  const display = useTransform(spring, (v) => Math.round(v));
  useEffect(() => {
    if (inView) { spring.set(value); }
    else { spring.set(0); }
  }, [inView, spring, value]);
  return <span ref={ref}><motion.span>{display}</motion.span></span>;
}

export default function NetSuiteAIPage() {
  const { ref: statsRef } = useInView({ triggerOnce: false, threshold: 0.2 });
  const [activeBenefit, setActiveBenefit] = useState(0);

  const stats = [
    { label: "Efficiency Gain", value: 30, suffix: "%", icon: Zap },
    { label: "Prediction Accuracy", value: 95, suffix: "%", icon: Target },
    { label: "Tasks Automated", value: 50, suffix: "%", icon: Bot },
    { label: "ROI Improvement", value: 40, suffix: "%", icon: TrendingUp },
  ];

  const modules = [
    { title: "Intelligent Insights", description: "Surface hidden patterns and anomalies across your entire ERP dataset automatically — no data scientist required.", image: "/images/modules/real_time_visibility.webp", color: "#1e8a9e", rgb: "14,108,130" },
    { title: "Cash Flow Forecasting", description: "Predict 30, 60, and 90-day cash positions using historical trends, open AR, and payment behaviour models.", image: "/images/modules/budgeting_planning_custom.webp", color: "#3b5299", rgb: "40,65,145" },
    { title: "Supply Chain AI", description: "Anticipate demand fluctuations, supplier delays, and reorder points before they impact your operations.", image: "/images/modules/supply_chain.webp", color: "#7b3a8a", rgb: "123,58,138" },
    { title: "Smart Automation", description: "Automate approvals, journal entries, and dunning sequences with AI-driven workflow triggers.", image: "/images/modules/intelligent_automation.webp", color: "#1a7a55", rgb: "18,108,72" },
    { title: "Predictive Analytics", description: "AI-powered scenario modelling for revenue forecasting, headcount planning, and budget variance detection.", image: "/images/modules/financial_reporting_custom.webp", color: "#a05a18", rgb: "145,75,18" },
    { title: "Anomaly Detection", description: "Real-time detection of outliers in financial transactions, inventory records, and operational KPIs.", image: "/images/modules/general_ledger_custom.webp", color: "#4a3a8a", rgb: "65,45,130" },
    { title: "Personalised Recommendations", description: "AI-driven product, upsell, and cross-sell recommendations for e-commerce and customer service teams.", image: "/images/modules/ecommerce.webp", color: "#1a6080", rgb: "20,88,115" },
    { title: "Generative AI Assistant", description: "Ask questions in plain English and receive instant answers, summaries, and report generation from your NetSuite data.", image: "/images/modules/analytics_collab.webp", color: "#6a2575", rgb: "95,30,105" },
    { title: "AI-Driven Financials", description: "Smart Financials automates period close, reconciliation, and journal creation based on machine learning patterns.", image: "/images/modules/period_close_custom.webp", color: "#154e8a", rgb: "18,68,130" },
    { title: "Customer Behaviour AI", description: "Predict churn risk, segment customers by lifetime value, and determine next best action for each account.", image: "/images/modules/crm.webp", color: "#1a6545", rgb: "20,95,60" },
    { title: "Demand Sensing", description: "Combine internal sales trends with external signals to build more accurate demand forecasts at SKU level.", image: "/images/modules/inventory_management.webp", color: "#8a2a3a", rgb: "130,35,48" },
    { title: "AI Risk Scoring", description: "Score every customer, supplier, and transaction for risk — enabling proactive decisions before problems occur.", image: "/images/modules/bank_reconciliation_custom.webp", color: "#0f4e8a", rgb: "12,68,130" },
  ];

  const benefits = [
    { title: "Intelligent Business Insights", description: "AI automatically identifies patterns, surfaces anomalies, and recommends actions across your entire ERP data set.", image: "/images/lap/ai_business_insights.webp", points: ["Auto-detected trends and anomalies", "Natural language Q&A on live data", "Proactive alerts before KPIs breach", "AI-curated insights on your dashboard"] },
    { title: "Accurate Demand & Cash Forecasting", description: "ML models trained on your historical data deliver more accurate revenue, cash flow, and demand forecasts.", image: "/images/lap/cash_demand_forecasting.webp", points: ["30/60/90-day cash flow predictions", "SKU-level demand sensing", "Budget vs actuals variance detection", "Seasonal and trend-adjusted forecasting"] },
    { title: "Smart Supply Chain Optimisation", description: "Proactively manage supply chain risk with AI models that predict delays, stockouts, and supplier issues.", image: "/images/lap/supply_chain_optimization.webp", points: ["Predictive reorder point optimisation", "Supplier risk scoring", "Dynamic safety stock recommendations", "Demand-driven procurement triggers"] },
    { title: "Intelligent Automation", description: "Remove humans from repetitive, rules-based work — let AI handle approvals, reconciliations, and data entry.", image: "/images/lap/ai_intelligent_automation.webp", points: ["AI-triggered workflow approvals", "Automated journal entries", "Smart dunning sequences", "Self-healing data quality corrections"] },
    { title: "Embedded Across the Entire Suite", description: "NetSuite's intelligence is woven into every module — finance, supply chain, HR, CRM, and more.", image: "/images/modules/unified_platform.webp", points: ["No separate AI tool or licence needed", "Works with existing NetSuite data", "AI insights in every module natively", "Continuously improves with usage"] },
    { title: "Enterprise-Grade AI Governance", description: "Your data is yours. NetSuite's AI uses tenant-specific models — never trains public AI models.", image: "/images/modules/audit_reports.webp", points: ["Tenant-isolated ML models", "GDPR and SOC 2 compliant", "Full audit trails on AI-driven actions", "Configurable AI confidence thresholds"] },
  ];

  return (
    <div className="min-h-screen selection:bg-blue-900 selection:text-white bg-white">

      {/* Hero */}
      <section className="relative min-h-screen overflow-hidden flex flex-col bg-gradient-to-br from-[#080414] via-[#0d0928] to-[#160840]">
        <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-800/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '70px 70px' }} />

        <div className="relative z-10 flex-1 flex flex-col justify-center max-w-7xl mx-auto px-4 sm:px-6 w-full pt-40 pb-20">
          <motion.nav initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="absolute top-24 sm:top-28 left-4 sm:left-6 flex items-center gap-2 text-sm font-medium z-20">
            <Link href="/netsuite" className="text-blue-300 hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/30" />
            <Link href="/netsuite/solutions" className="text-blue-300 hover:text-white transition-colors">Solutions</Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/30" />
            <span className="text-white/80">NetSuite AI & Machine Learning</span>
          </motion.nav>

          <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-center mb-16 sm:mb-20">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                className="text-3xl sm:text-4xl md:text-5xl font-medium mb-4 leading-[1.15] tracking-tight">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-blue-400">
                  NetSuite Artificial Intelligence & Machine Learning
                </span>
              </motion.h1>
              <motion.div initial={{ width: 0 }} animate={{ width: "80px" }} transition={{ delay: 0.45, duration: 0.6 }}
                className="h-[3px] bg-gradient-to-r from-blue-500 to-cyan-300 mb-5 rounded-full" />
              <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
                className="text-base sm:text-lg text-gray-300 font-medium leading-relaxed max-w-xl mb-8">
                Harness AI and machine learning embedded directly into your ERP — predict outcomes, automate decisions, and surface insights automatically across finance, supply chain, and operations.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                <Link href="#contact-form" className="group inline-flex items-center gap-3 px-7 py-3.5 sm:px-9 sm:py-4 text-sm sm:text-base font-medium rounded-full bg-white text-gray-900 hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105">
                  Start AI Journey
                  <motion.span animate={{ x: [0, 6, 0] }} transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }} className="flex items-center">
                    <ArrowRight className="w-4 h-4" />
                  </motion.span>
                </Link>
              </motion.div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.0, delay: 0.4 }}
              className="relative hidden lg:flex items-center justify-center" style={{ minHeight: 460 }}>
              <div className="relative w-[88%] ml-auto">
                <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/50" style={{ height: 390 }}>
                  <Image src="/images/hero/ai_hero.webp" alt="NetSuite AI Dashboard" fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover object-center" priority />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                </div>
                
                {/* Bottom card — same width as image, sits at bottom edge */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.6 }}
                  className="absolute -bottom-6 left-4 right-4 bg-white rounded-xl px-4 py-3.5 shadow-xl flex items-center gap-3 z-10">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg, #1e3a8a, #2563eb)' }}>
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-900 text-sm font-bold leading-tight">Now with Generative AI</p>
                    <p className="text-gray-500 text-xs mt-0.5">Forecasting · Anomaly Detection · Smart Automation · NL Queries</p>
                  </div>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: -20, y: -10 }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ delay: 0.8, duration: 0.6 }}
                  className="absolute -top-5 -left-10 flex items-center gap-3.5 bg-white rounded-2xl px-4 py-3 shadow-2xl border border-gray-100">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg, #1e3a8a, #2563eb)' }}>
                    <Brain className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-900 text-[13px] font-bold leading-tight whitespace-nowrap">NetSuite AI & Machine Learning</p>
                    <p className="text-gray-400 text-[11px] mt-0.5 whitespace-nowrap">Predict · Automate · Detect · Recommend · Generate</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* COMMENTED FOR NOW - Hero Stats Metrics */}
          {/* <motion.div ref={statsRef} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.8 }}
            className="border-t border-white/15 pt-8 sm:pt-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
              {stats.map((s, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 + i * 0.12 }} className="text-center group">
                  <div className="flex justify-center mb-2 sm:mb-3">
                    <div className="p-2 sm:p-3 bg-blue-700/20 rounded-xl group-hover:bg-blue-700/30 transition-colors">
                      <s.icon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400 group-hover:scale-110 transition-transform" />
                    </div>
                  </div>
                  <div className="text-3xl sm:text-4xl md:text-5xl font-medium text-white mb-1 flex items-center justify-center gap-1">
                    <Counter value={s.value} /><span className="text-blue-400 text-2xl sm:text-3xl md:text-4xl">{s.suffix}</span>
                  </div>
                  <div className="text-gray-400 font-medium text-xs sm:text-sm px-2">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div> */}
        </div>
      </section>

      {/* Sticky Nav */}
      <nav className="sticky top-[72px] z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-center gap-1 py-2 sm:py-4">
            {[{ label: "What is NetSuite Artificial Intelligence?", href: "#what-is-ai" }, { label: "Modules", href: "#modules" }, { label: "Benefits", href: "#benefits" }, { label: "Services", href: "#services" }, { label: "Pricing", href: "#pricing" }, { label: "FAQ", href: "#faq" }].map(l => (
              <a key={l.href} href={l.href} className="px-4 py-2 text-base font-semibold hover:bg-blue-50 rounded-lg transition-all whitespace-nowrap">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-700 via-indigo-600 to-blue-500">{l.label}</span>
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* What is NetSuite AI */}
      <section id="what-is-ai" className="pt-5 pb-14 bg-white scroll-mt-36">
        <div className="max-w-8xl mx-auto px-16">
          <div className="grid lg:grid-cols-2 gap-12 items-stretch">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative flex items-center justify-center rounded-3xl overflow-hidden"
            >
              <div className="relative w-full h-full p-4 lg:p-6">
                <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/10 border-4 border-blue-100">
                  <Image
                    src="/images/Dashboard/Artifical Intelligence 2 dashboard.webp"
                    alt="NetSuite Artificial Intelligence and Machine Learning Dashboard"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover rounded-xl transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex flex-col justify-between py-6 h-full"
            >
              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl lg:text-[40px] font-medium text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-blue-500 leading-tight">
                  Work Smarter with NetSuite Artificial Intelligence.
                </h2>
              </div>
              <div className="space-y-2 my-auto pt-2 md:pt-4">
                <p className="text-base text-gray-600 leading-relaxed">
                  NetSuite AI and machine learning are embedded natively into the platform, providing actionable insights without the need for external data scientists. As a specialized NetSuite AI implementation partner, we help businesses leverage predictive analytics to anticipate market trends, automate complex financial workflows, and enhance operational efficiency.
                </p>
                <p className="text-base text-gray-600 leading-relaxed">
                  From intelligent cash flow forecasting to automated anomaly detection, NetSuite AI empowers your team to make data-driven decisions with confidence. Eliminate manual data processing and focus on strategic initiatives with a platform that continuously learns and optimizes your business processes.
                </p>
              </div>
              <div className="pt-4 mt-auto">
                <Link
                  href="#contact-form"
                  className="group inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-sm uppercase tracking-widest transition-all duration-300 shadow-lg hover:shadow-xl"
                  style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)', color: '#ffffff' }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLAnchorElement).style.background = '#ffffff';
                    (e.currentTarget as HTMLAnchorElement).style.color = '#1e3a8a';
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 10px 25px -5px rgba(30, 58, 138, 0.3)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLAnchorElement).style.background = 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)';
                    (e.currentTarget as HTMLAnchorElement).style.color = '#ffffff';
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'none';
                  }}
                >
                  <span>Explore NetSuite AI Advantage</span>
                  <motion.span
                    className="flex items-center"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <ArrowRight size={17} strokeWidth={2.5} />
                  </motion.span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Modules Grid */}
      <section id="modules" className="py-16 bg-white relative overflow-hidden scroll-mt-36">
        <div className="max-w-7xl mx-auto px-10 flex flex-col items-center gap-5">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-5xl font-medium text-gray-900 text-center">NetSuite AI Modules</motion.h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="text-gray-600 text-lg max-w-2xl text-center">
            12 AI and machine learning capabilities embedded across every dimension of your NetSuite platform
          </motion.p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full mt-8">
            {modules.map((mod, index) => (
              <Link key={index} href="#contact-form" className="block h-full">
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.06, ease: "easeOut" }} whileHover={{ scale: 1.03, boxShadow: `0 20px 40px -8px rgba(${mod.rgb}, 0.5)`, transition: { duration: 0.3 } }}
                  className="group flex flex-col rounded-2xl overflow-hidden shadow-lg transition-all duration-300 cursor-pointer bg-white h-full" style={{ minHeight: 380 }}>
                  <div className="relative h-56 shrink-0 overflow-hidden">
                    <Image src={mod.image} alt={mod.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover object-top group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, transparent 0%, rgba(${mod.rgb},0.4) 70%, rgba(${mod.rgb},1) 100%)` }} />
                  </div>
                  <div className="flex-1 p-5 pb-6 flex flex-col relative" style={{ backgroundColor: `rgb(${mod.rgb})` }}>
                    <div className="flex-1">
                      <h4 className="text-white font-bold text-lg mb-2 tracking-wide">{mod.title}</h4>
                      <p className="text-white/90 text-sm leading-snug font-medium">{mod.description}</p>
                    </div>
                    <div className="absolute bottom-6 left-5 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <span className="inline-flex items-center gap-2 bg-white text-gray-900 font-bold uppercase tracking-widest text-[10px] px-3 py-1.5 rounded-full shadow-md">Explore <ArrowRight size={10} /></span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 via-indigo-500 to-blue-600" />
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-24 relative overflow-hidden scroll-mt-36"
        style={{ background: "linear-gradient(135deg, #000814 0%, #000f22 25%, #001535 55%, #000c1a 80%, #000810 100%)" }}>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[100px] -translate-y-1/3 translate-x-1/3" style={{ background: "radial-gradient(circle, rgba(37,99,235,0.25) 0%, transparent 70%)" }} />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-8">
            <h3 className="text-3xl md:text-5xl font-medium mt-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-200">Why Enterprises Choose NetSuite AI</h3>
          </motion.div>
          <div className="grid lg:grid-cols-[2fr_3fr] gap-10 items-stretch">
            <div className="order-2 lg:order-1 relative min-h-[380px] lg:min-h-[480px] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
              <AnimatePresence mode="wait">
                <motion.div key={activeBenefit} initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="absolute inset-0">
                  <Image src={benefits[activeBenefit].image} alt={benefits[activeBenefit].title} fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover object-center" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="order-1 lg:order-2 rounded-3xl border border-white/10 bg-white/[0.03] p-4 flex flex-col gap-2 justify-center backdrop-blur-sm">
              {benefits.map((item, index) => (
                <button key={index} onClick={() => setActiveBenefit(index)} suppressHydrationWarning
                  className={`group w-full flex flex-col justify-center px-5 py-4 text-left rounded-xl transition-all duration-300 outline-none ${activeBenefit === index ? 'bg-white shadow-xl border-l-4 border-blue-600' : 'bg-white/5 border-l-4 border-transparent hover:bg-white/10'}`}>
                  <div className="flex items-center gap-4 w-full">
                    <div className={`shrink-0 transition-colors ${activeBenefit === index ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-200'}`}>
                      {index === 0 && <Lightbulb size={20} />}{index === 1 && <LineChart size={20} />}{index === 2 && <TrendingUp size={20} />}
                      {index === 3 && <Bot size={20} />}{index === 4 && <Layers size={20} />}{index >= 5 && <ShieldCheck size={20} />}
                    </div>
                    <span className={`text-base md:text-lg flex-1 font-semibold transition-all ${activeBenefit === index ? 'text-gray-900' : 'text-gray-300 group-hover:text-white'}`}>{item.title}</span>
                    <ChevronRight className={`w-4 h-4 shrink-0 transition-all ${activeBenefit === index ? 'text-blue-600 rotate-90' : 'text-gray-500 opacity-0 group-hover:opacity-60'}`} />
                  </div>
                  {activeBenefit === index && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} transition={{ duration: 0.3 }} className="overflow-hidden mt-3 pl-9">
                      <p className="text-gray-500 text-sm leading-relaxed mb-3">{item.description}</p>
                      <ul className="space-y-1.5">
                        {item.points.map((pt, pi) => (
                          <li key={pi} className="flex items-start gap-2 text-sm text-gray-600"><Check size={13} className="text-blue-600 mt-0.5 shrink-0" /> {pt}</li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div id="services">
        <NSServicesSection />
      </div>

      {/* Pricing */}
      <section id="pricing" className="py-12 bg-gray-50 overflow-hidden scroll-mt-36">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            className="rounded-3xl overflow-hidden shadow-2xl" style={{ backgroundColor: '#000d1a' }}>
            <div className="grid lg:grid-cols-[3fr_2fr] gap-0 items-stretch">
              <div className="py-12 px-10 lg:px-16 flex flex-col justify-center">
                <div className="w-14 h-1 bg-blue-400 mb-5 rounded-full" />
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-5 leading-snug">How Much Does NetSuite AI Cost?</h2>
                <p className="text-white/75 text-base leading-relaxed mb-8">
                  NetSuite&apos;s core AI and machine learning capabilities — including Intelligent Insights, Smart Financials, and Supply Chain AI — are included within the standard NetSuite Platform licence. Advanced add-ons such as Analytics Workbench and custom ML model development carry additional investment based on your data volumes and use cases.
                </p>
                <div>
                  <Link href="#contact-form" className="inline-flex items-center gap-2 bg-white text-gray-900 font-semibold text-sm px-8 py-3 rounded hover:bg-blue-400 hover:text-white transition-all duration-200 shadow-md">
                    Talk to an AI Expert <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
              <div className="relative flex items-start justify-center min-h-[340px] overflow-hidden">
                <div className="absolute inset-0 bg-[#001022]" />
                <div className="absolute top-[-40px] right-[-40px] w-[400px] h-[380px] bg-[#002040]" style={{ borderRadius: '40% 60% 55% 45% / 45% 55% 45% 55%' }} />
                <div className="absolute top-[-20px] right-[-10px] w-[340px] h-[320px] bg-[#003060]" style={{ borderRadius: '45% 55% 50% 50% / 50% 50% 50% 50%' }} />
                <div className="relative z-10 mt-6 w-[280px] h-[320px] lg:w-[300px] lg:h-[340px] overflow-hidden shadow-2xl" style={{ borderRadius: '50% 50% 46% 54% / 52% 48% 52% 48%' }}>
                  <Image src="/images/people/laptopgirl.webp" alt="NetSuite AI Pricing" fill sizes="(max-width: 768px) 100vw, 20vw" className="object-cover object-top" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <FAQ
        variant="netsuite"
        id="faq"
        customSubtitle="Everything you need to know about NetSuite AI & Machine Learning — what it does, how it's priced, and what outcomes to expect."
        customFaqs={[
          { q: "What AI capabilities are built into NetSuite?", a: "NetSuite includes AI-powered Intelligent Insights (predictive analytics for financial and inventory decisions), Smart Financials (anomaly detection and GL coding), Supply Chain AI (demand forecasting and reorder suggestions), and Text Enhancement (AI-generated content for item descriptions and customer communications) — all embedded directly in the platform." },
          { q: "Do we need data scientists to use NetSuite AI?", a: "No. NetSuite AI capabilities are designed for business users — not data scientists. Insights, recommendations, and automated decisions are surfaced directly in the workflows users already use, with no model training, no data pipelines, and no external AI vendor required." },
          { q: "How does NetSuite AI improve financial management?", a: "NetSuite's Smart Financials uses machine learning to automatically suggest GL coding for AP invoices, detect unusual journal entries for fraud prevention, predict cash flow based on historical patterns, and flag variance anomalies in P&L — helping finance teams close faster and audit more confidently." },
          { q: "Can NetSuite AI help with inventory and supply chain?", a: "Yes. NetSuite Supply Chain AI analyses historical demand, lead times, seasonality, and supplier performance to recommend optimal reorder points and quantities — reducing stockouts by up to 40% and overstock by up to 30% without manual forecasting work." },
          { q: "What is NetSuite Analytics Workbench and how does AI use it?", a: "Analytics Workbench is NetSuite's embedded data warehousing and BI layer. It combines your full transaction history with AI-powered trend detection, predictive dashboards, and natural language queries — allowing executives to ask questions in plain English and get instant data-driven answers." },
          { q: "How does NetSuite handle AI for ecommerce and customer experience?", a: "NetSuite AI powers personalized product recommendations, customer lifetime value scoring, churn prediction, and automated upsell/cross-sell triggers — integrated with SuiteCommerce and CRM so sales and marketing teams act on AI signals without switching tools." },
          { q: "Is NetSuite AI available in all NetSuite editions?", a: "Core AI features like Intelligent Insights and Smart Financials are included in standard NetSuite licences. Advanced capabilities such as Analytics Workbench, custom ML models, and AI-powered Text Enhancement may require add-on licensing. AGSuite can advise on what's included in your specific edition." },
          { q: "How long does it take to start seeing value from NetSuite AI?", a: "For customers already live on NetSuite, AI insights begin generating recommendations within days of activation — as soon as sufficient transaction history exists. New implementations using AGSuite's SuiteSuccess methodology typically see their first AI-driven forecasts and anomaly alerts within 4–6 weeks of go-live." },
        ]}
      />

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#000814] via-[#001233] to-[#002a8c] shadow-2xl">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {CTA_PARTICLES.map((p, i) => (
                <motion.div key={i} className="absolute bg-white rounded-full"
                  style={{ width: `${p.w}px`, height: `${p.h}px`, top: `${p.top}%`, left: `${p.left}%` }}
                  animate={{ y: [0, -30, 0], opacity: [0.2, 0.8, 0.2] }}
                  transition={{ duration: p.dur, repeat: Infinity, ease: 'easeInOut', delay: p.delay }} />
              ))}
            </div>
            <div className="relative z-10 px-10 py-16 lg:px-20 flex flex-col md:flex-row items-center justify-between gap-10">
              <div className="text-left max-w-2xl">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">Make Your NetSuite ERP Intelligent — <span className="text-cyan-200">Start Today.</span></h2>
                <p className="text-white/80 text-base md:text-lg font-medium">Join thousands of businesses using NetSuite AI to predict outcomes, automate decisions, and gain a competitive edge — without leaving their ERP.</p>
              </div>
              <Link href="#contact-form" className="shrink-0 inline-flex items-center gap-3 bg-white text-blue-900 hover:bg-blue-50 font-bold text-base px-8 py-4 rounded-xl shadow-xl transition-all duration-200 group active:scale-95">
                Request a NetSuite AI Demo <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <ContactFormDesign4 />
    </div>
  );
}




