"use client";

import React, { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useSpring,
  useTransform,
} from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useInView } from "react-intersection-observer";
import {
  ArrowRight,
  Check,
  ChevronRight,
  TrendingUp,
  CheckCircle2,
  Globe,
  Zap,
  BarChart3,
  Shield,
  Layers,
  Settings,
  Database,
  Cloud,
  Cpu,
  Users,
  Code2,
  Smartphone,
  Lock,
  Headphones,
  GitMerge,
  BrainCircuit,
  Calendar,
} from "lucide-react";
const FAQ = dynamic(() => import("@/app/components/home/FAQ").then((module) => module.FAQ));
const ContactFormDesign4 = dynamic(
  () => import("@/app/netsuite/components/ContactFormDesign4"),
  { ssr: false },
);

// Static CTA particles to avoid SSR mismatch
const CTA_PARTICLES = [
  { w: 2.1, h: 1.6, top: 12, left: 8, dur: 5.2, delay: 0.5 },
  { w: 1.4, h: 2.1, top: 28, left: 22, dur: 4.1, delay: 1.2 },
  { w: 2.8, h: 1.2, top: 45, left: 37, dur: 6.3, delay: 0.8 },
  { w: 1.7, h: 2.4, top: 62, left: 55, dur: 3.8, delay: 2.1 },
  { w: 2.3, h: 1.8, top: 78, left: 70, dur: 5.5, delay: 0.3 },
  { w: 1.2, h: 1.5, top: 90, left: 85, dur: 4.7, delay: 1.9 },
  { w: 2.6, h: 2.0, top: 5, left: 50, dur: 3.5, delay: 0.6 },
  { w: 1.9, h: 1.3, top: 33, left: 72, dur: 6.1, delay: 1.4 },
  { w: 2.4, h: 2.7, top: 55, left: 15, dur: 4.4, delay: 0.9 },
  { w: 1.5, h: 1.9, top: 70, left: 40, dur: 5.8, delay: 2.5 },
  { w: 2.0, h: 1.4, top: 18, left: 63, dur: 3.9, delay: 1.7 },
  { w: 2.9, h: 2.2, top: 42, left: 88, dur: 5.0, delay: 0.2 },
];

function Counter({ value }: { value: number }) {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.1 });
  const spring = useSpring(0, { mass: 0.8, stiffness: 75, damping: 15 });
  const display = useTransform(spring, (current) => Math.round(current));
  useEffect(() => {
    if (inView) {
      spring.set(value);
    } else {
      spring.set(0);
    }
  }, [inView, spring, value]);
  return (
    <span ref={ref}>
      <motion.span>{display}</motion.span>
    </span>
  );
}

const digitalTransformationFaqs = [
  {
    q: "What is Digital Transformation with NetSuite?",
    a: "Digital Transformation with NetSuite involves moving from siloed legacy systems or manual spreadsheets to a single, unified cloud-native ERP. This transformation optimizes business processes, connects data across finance, sales, and supply chain, and unlocks real-time visibility and scalability.",
  },
  {
    q: "How do you ensure zero data loss during cloud migration?",
    a: "We follow a strict data migration protocol: extracting, cleaning, mapping, and validating data from legacy databases. We conduct parallel run tests and final reconciliation cycles during cutover to ensure all records migration is 100% accurate.",
  },
  {
    q: "Can NetSuite automate all of our workflows?",
    a: "Yes, we automate workflow processes across departments. Using NetSuite's SuiteFlow engine and SuiteScript customizations, we can automate accounts payable/receivable posting, complex purchase order approval routing, inventory management, and lead-to-order processing.",
  },
  {
    q: "How does digital transformation with NetSuite improve business intelligence?",
    a: "It puts all operational and financial data in one unified ledger. Role-specific dashboards and KPIs give real-time analytics to users, allowing teams to analyze performance, configure custom reminders, and generate scheduled reports without batched exports.",
  },
  {
    q: "How does AGSuite manage organizational change and training?",
    a: "To ensure high user adoption, we provide comprehensive change management: structured post-launch hypercare, role-based hands-on user training in a sandbox environment, and custom quick-reference guides for all operational teams.",
  },
  {
    q: "Is NetSuite suitable for international subsidiaries and currency management?",
    a: "Yes, through NetSuite OneWorld. It supports multi-subsidiary structures, multi-GAAP compliance, automated intercompany transaction eliminations, 190+ currencies with real-time conversion rates, and country-specific tax rules.",
  },
  {
    q: "How long does a digital transformation implementation take?",
    a: "Timelines depend on the modules and custom features required. A phased implementation or mid-market SuiteSuccess deployment typically takes between 3 to 6 months, ensuring thorough testing and safe system cutover.",
  },
];

export default function DigitalTransformationPage() {
  const { ref: statsRef } = useInView({ triggerOnce: false, threshold: 0.2 });
  const [activeBenefit, setActiveBenefit] = useState(0);

  const stats = [
    { label: "Faster Go-Live", value: 60, suffix: "%", icon: Calendar },
    { label: "Process Automation", value: 80, suffix: "%", icon: Zap },
    { label: "Cost Reduction", value: 35, suffix: "%", icon: TrendingUp },
    { label: "ROI Within Year One", value: 3, suffix: "x", icon: CheckCircle2 },
  ];

  const services = [
    {
      title: "ERP Integration",
      description:
        "Replace siloed legacy ERPs with NetSuite's unified cloud-native platform — eliminating data silos, manual reconciliations, and costly custom code.",
      image: "/images/netsuiteimages/Servicesimg/erp_integration.webp",
      color: "#1e3a8a",
      rgb: "14,50,130",
      Icon: Database,
    },
    {
      title: "Cloud Migration",
      description:
        "Safely lift and shift your on-premise systems to the cloud with zero data loss — including data cleansing, parallel run testing, and cutover support.",
      image: "/images/netsuiteimages/Servicesimg/cloud_migration.webp",
      color: "#0e7490",
      rgb: "14,116,144",
      Icon: Cloud,
    },
    {
      title: "Process Automation",
      description:
        "Identify and eliminate repetitive manual workflows across finance, operations, and HR using NetSuite SuiteFlow, workflows, and custom scripts.",
      image: "/images/netsuiteimages/Servicesimg/process_automation.webp",
      color: "#065f46",
      rgb: "6,95,70",
      Icon: Settings,
    },
    {
      title: "System Integration",
      description:
        "Connect NetSuite to your CRM, e-commerce, WMS, HRMS, or third-party platforms via pre-built connectors and custom REST/SOAP APIs.",
      image: "/images/netsuiteimages/Servicesimg/system_integration.webp",
      color: "#581c87",
      rgb: "88,28,135",
      Icon: GitMerge,
    },
    {
      title: "Data & Analytics",
      description:
        "Unlock the value hidden in your data with custom NetSuite dashboards, saved searches, SuiteAnalytics, and embedded Power BI / Tableau integrations.",
      image: "/images/netsuiteimages/Servicesimg/data_analytics.webp",
      color: "#92400e",
      rgb: "146,64,14",
      Icon: BarChart3,
    },
    {
      title: "AI & Intelligent Automation",
      description:
        "Embed AI-driven anomaly detection, demand forecasting, and smart approval routing into your NetSuite workflows for next-generation automation.",
      image: "/images/netsuiteimages/Servicesimg/ai_intelligent_automation.webp",
      color: "#1e1b4b",
      rgb: "30,27,75",
      Icon: BrainCircuit,
    },
    {
      title: "Custom Development",
      description:
        "Build bespoke SuiteApps, custom forms, and proprietary logic using SuiteScript 2.x — perfectly tailored to your unique industry requirements.",
      image: "/images/netsuiteimages/Servicesimg/custom_development.webp",
      color: "#1a4365",
      rgb: "26,67,101",
      Icon: Code2,
    },
    {
      title: "Mobile & Portal Solutions",
      description:
        "Extend NetSuite to field teams, customers, and vendors with responsive mobile interfaces, self-service portals, and PWA deployments.",
      image: "/images/netsuiteimages/Servicesimg/mobile_portal.webp",
      color: "#4a1942",
      rgb: "74,25,66",
      Icon: Smartphone,
    },
    {
      title: "Digital Strategy & Consulting",
      description:
        "Define a phased digital roadmap aligned with your business goals — from quick-win automations to multi-year transformation programmes.",
      image: "/images/netsuiteimages/Servicesimg/digital_strategy.webp",
      color: "#14532d",
      rgb: "20,83,45",
      Icon: Globe,
    },
    {
      title: "Change Management",
      description:
        "Ensure lasting adoption with end-user training, executive workshops, role-based learning paths, and structured hypercare post go-live.",
      image: "/images/netsuiteimages/Servicesimg/change_management.webp",
      color: "#7f1d1d",
      rgb: "127,29,29",
      Icon: Users,
    },
    {
      title: "Cybersecurity & Compliance",
      description:
        "Harden your NetSuite environment with role-based access controls, SOC 2 / ISO 27001 alignment, audit trails, and penetration testing.",
      image: "/images/netsuiteimages/Servicesimg/cybersecurity_compliance.webp",
      color: "#312e81",
      rgb: "49,46,129",
      Icon: Lock,
    },
    {
      title: "Managed Support Services",
      description:
        "Protect your investment with 24/7 monitoring, proactive upgrades, SLA-backed support, and a dedicated NetSuite success manager.",
      image: "/images/netsuiteimages/Servicesimg/managed_support.webp",
      color: "#0c4a6e",
      rgb: "12,74,110",
      Icon: Headphones,
    },
  ];

  const benefits = [
    {
      title: "Accelerated Time-to-Value",
      description:
        "Our proven rapid-deployment methodology gets your teams live on NetSuite in weeks, not months — with a structured cutover plan and hypercare that minimises disruption.",
      image: "/images/lap/netsuite_person_using_automated_dashboard.webp",
      points: [
        "Pre-configured industry templates",
        "Parallel run testing before cutover",
        "Phased or big-bang deployment options",
        "Hypercare support for 60 days post go-live",
      ],
    },
    {
      title: "Unified Business Operations",
      description:
        "Eliminate data silos by connecting finance, supply chain, HR, and CRM in a single source of truth — giving every team the same real-time picture of the business.",
      image: "/images/lap/netsuite_ai_hero.webp",
      points: [
        "One platform across all departments",
        "Automated inter-company transactions",
        "Real-time inventory and order visibility",
        "Consolidated multi-subsidiary reporting",
      ],
    },
    {
      title: "Real-Time Business Intelligence",
      description:
        "Stop running the business on last month's numbers. NetSuite's live dashboards and configurable KPIs put decision-critical data in front of every role, always up to date.",
      image: "/images/lap/ai_business_insights.webp",
      points: [
        "Role-based executive dashboards",
        "Drill down from KPI to transaction",
        "Automated scheduled reports to inboxes",
        "Embedded SuiteAnalytics Workbook",
      ],
    },
    {
      title: "Scalable Cloud Architecture",
      description:
        "Add new subsidiaries, regions, currencies, and users in minutes — not months. NetSuite scales with you, with zero infrastructure investment and 99.99% uptime SLA.",
      image: "/images/lap/supply_chain_optimization.webp",
      points: [
        "190+ currency support built-in",
        "Multi-subsidiary in a single tenant",
        "No hardware or IT overhead",
        "Automatic twice-yearly upgrades",
      ],
    },
    {
      title: "AI-Powered Process Automation",
      description:
        "Remove humans from repetitive, rules-based tasks across finance, procurement, and operations — freeing your team to focus on growth, not administration.",
      image: "/images/lap/netsuite_cfo_predictive_cashflow.webp",
      points: [
        "Automated AP/AR matching & posting",
        "AI-driven demand forecasting",
        "Smart approval routing via SuiteFlow",
        "Anomaly detection in financial data",
      ],
    },
    {
      title: "Enterprise-Grade Security & Compliance",
      description:
        "Protect your business data with SOC 1 & SOC 2 certified controls, field-level security, full audit trails, and multi-factor authentication — out of the box.",
      image: "/images/netsuiteimages/Servicesimg/cybersecurity_compliance.webp",
      points: [
        "SOC 1, SOC 2 & ISO 27001 aligned",
        "Role-based access with field-level control",
        "Immutable audit trail on every record",
        "MFA and IP-based access restrictions",
      ],
    },
  ];

  return (
    <div className="min-h-screen selection:bg-blue-900 selection:text-white bg-white">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen overflow-hidden flex flex-col">
        {/* ── Hero Background Image ── */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/netsuiteimages/Servicesimg/Digital transformation.webp"
            alt="Digital Transformation Background"
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
        </div>

        <div className="relative z-10 flex-1 flex flex-col justify-between max-w-7xl mx-auto px-4 sm:px-6 w-full pt-24 sm:pt-32 pb-8 sm:pb-10">
          {/* Breadcrumb */}
          <motion.nav
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="absolute top-20 sm:top-24 left-4 sm:left-6 flex items-center gap-2 text-sm font-medium z-20"
            aria-label="Breadcrumb"
          >
            <Link
              href="/netsuite"
              className="text-blue-300 hover:text-white transition-colors duration-200"
            >
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/30" />
            <span className="text-white/50">Services</span>
            <ChevronRight className="w-3.5 h-3.5 text-white/30" />
            <span className="text-white/80">Digital Transformation</span>
          </motion.nav>

          <div
            className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-center mb-6 lg:mb-8"
            style={{ minHeight: "calc(100vh - 150px)" }}
          >
            {/* LEFT */}
            <motion.div
              initial={false}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.h1
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-3xl sm:text-4xl md:text-5xl font-medium mb-4 sm:mb-5 leading-[1.15] tracking-tight"
              >
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-blue-400">
                  NetSuite Digital Transformation Services
                </span>
              </motion.h1>

              <motion.div
                initial={false}
                animate={{ width: "80px" }}
                transition={{ delay: 0.45, duration: 0.6 }}
                className="h-[3px] bg-gradient-to-r from-blue-500 to-blue-300 mb-5 sm:mb-6 rounded-full"
              />

              <motion.p
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="text-base sm:text-lg text-gray-300 font-medium leading-relaxed max-w-xl mb-8 sm:mb-10"
              >
                Modernise your enterprise from the ground up. We replace legacy
                systems with NetSuite's unified cloud platform — automating
                processes, connecting data, and unlocking growth at scale.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <a
                  href="#contact-form"
                  className="group inline-flex items-center gap-3 px-7 py-3.5 sm:px-9 sm:py-4 text-sm sm:text-base font-medium rounded-full bg-white text-gray-900 hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
                >
                  Start Your Transformation
                  <motion.span
                    animate={{ x: [0, 6, 0] }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="flex items-center"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </motion.span>
                </a>
              </motion.div>
            </motion.div>

            {/* RIGHT */}
            <motion.div
              initial={false}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.0, delay: 0.4 }}
              className="relative hidden lg:flex items-center justify-center"
              style={{ minHeight: 460 }}
            >
              <div className="relative w-[88%] ml-auto">
                {/* Main image */}
                <div
                  className="relative w-full rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/50"
                  style={{ height: 390 }}
                >
                  <Image
                    src="/images/Services/digitaltrans.webp"
                    alt="NetSuite Digital Transformation"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                </div>

                {/* Bottom card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1, duration: 0.6, ease: "easeOut" }}
                  className="absolute -bottom-8 left-4 right-4 bg-white rounded-xl px-4 py-3.5 shadow-xl flex items-center gap-3 z-10"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: "linear-gradient(135deg, #0a1f5c, #1d4ed8)",
                    }}
                  >
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-900 text-sm font-bold leading-tight">
                      Go-live up to 60% faster
                    </p>
                    <p className="text-gray-500 text-xs mt-0.5 leading-snug">
                      Proven methodology · Zero data loss · Hypercare included
                    </p>
                  </div>
                </motion.div>

                {/* Top-left card */}
                <motion.div
                  initial={{ opacity: 0, x: -20, y: -10 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.6, ease: "easeOut" }}
                  className="absolute -top-5 -left-10 flex items-center gap-3.5 bg-white rounded-2xl px-4 py-3 shadow-2xl border border-gray-100"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background:
                        "linear-gradient(135deg, #0a1f5c 0%, #1d4ed8 100%)",
                    }}
                  >
                    <Cpu className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-900 text-[13px] font-bold leading-tight whitespace-nowrap">
                      NetSuite Digital Transformation
                    </p>
                    <p className="text-gray-400 text-[11px] mt-0.5 whitespace-nowrap">
                      ERP · Cloud · AI · Integration · Analytics
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* COMMENTED FOR NOW - Stats row */}
          {/* <motion.div
            ref={statsRef}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="border-t border-white/15 pt-8 sm:pt-10"
          >
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + index * 0.12, duration: 0.5 }}
                  className="text-center group"
                >
                  <div className="flex justify-center mb-2 sm:mb-3">
                    <div className="p-2 sm:p-3 bg-blue-700/20 rounded-xl sm:rounded-2xl group-hover:bg-blue-700/30 transition-colors duration-300">
                      <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                  </div>
                  <div className="text-3xl sm:text-4xl md:text-5xl font-medium text-white mb-1 sm:mb-2 flex items-center justify-center gap-1">
                    <Counter value={stat.value} />
                    <span className="text-blue-400 text-2xl sm:text-3xl md:text-4xl">
                      {stat.suffix}
                    </span>
                  </div>
                  <div className="text-gray-400 font-medium text-xs sm:text-sm md:text-base px-2">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div> */}
        </div>
      </section>

      {/* ── Sticky Nav ───────────────────────────────────────────────────── */}
      <nav className="sticky top-[72px] z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-center gap-1 py-2 sm:py-4">
            {[
              { label: "What is NetSuite Digital Transformation?", href: "#what-is-dt" },
              { label: "Services", href: "#services" },
              { label: "Benefits", href: "#benefits" },
              { label: "Pricing", href: "#pricing" },
              { label: "FAQ", href: "#faq" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-base font-semibold hover:bg-blue-50 rounded-lg transition-all whitespace-nowrap"
              >
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 via-blue-600 to-blue-900">
                  {link.label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* ── What is Digital Transformation ───────────────────────────────── */}
      <section id="what-is-dt" className="pt-5 pb-14 bg-white scroll-mt-36">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative w-full h-full min-h-[350px] lg:min-h-full rounded-2xl overflow-hidden shadow-2xl border border-gray-100"
            >
              <Image
                src="/images/Services/ns_service_digital_transformation_new.webp"
                alt="NetSuite Digital Transformation"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-6"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-indigo-500 leading-tight">
                Transform Your Business with NetSuite.
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Digital transformation isn't just about technology — it's about
                reimagining how your business operates, delivers value, and
                grows. NetSuite provides the unified cloud platform, and AGSuite
                provides the expertise to make it real.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We work with growing businesses and enterprises to replace
                disconnected legacy systems with a single, intelligent cloud ERP
                — automating workflows, unifying data, and enabling smarter
                decisions faster.
              </p>
              <div className="pt-4">
                <a
                  href="#contact-form"
                  className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full font-bold text-sm uppercase tracking-widest transition-all duration-300 shadow-lg hover:shadow-xl"
                  style={{
                    background:
                      "linear-gradient(135deg, #0a1f5c 0%, #1d4ed8 100%)",
                    color: "#ffffff",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background =
                      "#ffffff";
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "#0a1f5c";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background =
                      "linear-gradient(135deg, #0a1f5c 0%, #1d4ed8 100%)";
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "#ffffff";
                  }}
                >
                  <span>Start Your Transformation</span>
                  <motion.span
                    className="flex items-center"
                    animate={{ x: [0, 5, 0] }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <ArrowRight size={17} strokeWidth={2.5} />
                  </motion.span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Services Grid ─────────────────────────────────────────────────── */}
      <section
        id="services"
        className="py-16 bg-white relative overflow-hidden scroll-mt-36"
      >
        <div className="max-w-7xl mx-auto px-10 flex flex-col items-center gap-5">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-medium text-gray-900 text-center"
          >
            Our Digital Transformation Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-gray-600 text-lg max-w-2xl text-center"
          >
            12 end-to-end services that take you from legacy systems to a fully
            optimised, cloud-native NetSuite operation
          </motion.p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full mt-8">
            {services.map((svc, index) => (
              <Link key={index} href="#contact-form" className="block">
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.06,
                    ease: "easeOut",
                  }}
                  whileHover={{ y: -10, transition: { duration: 0.3 } }}
                  className="group flex flex-col rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer bg-white"
                  style={{ minHeight: 340 }}
                >
                  <div className="relative h-44 shrink-0 overflow-hidden">
                    <Image
                      src={svc.image}
                      alt={svc.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top group-hover:scale-110 transition-transform duration-700"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(to bottom, transparent 0%, rgba(${svc.rgb},0.4) 70%, rgba(${svc.rgb},1) 100%)`,
                      }}
                    />
                  </div>
                  <div
                    className="flex-1 p-5 pb-6 flex flex-col relative"
                    style={{ backgroundColor: `rgb(${svc.rgb})` }}
                  >
                    <div className="flex-1">
                      <h4 className="text-white font-bold text-lg mb-2 tracking-wide">
                        {svc.title}
                      </h4>
                      <p className="text-white/90 text-sm leading-snug font-medium line-clamp-3">
                        {svc.description}
                      </p>
                    </div>
                    <div className="absolute bottom-6 left-5 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <span className="inline-flex items-center gap-2 bg-white text-gray-900 font-bold uppercase tracking-widest text-[10px] px-3 py-1.5 rounded-full shadow-md">
                        Learn More <ArrowRight size={10} />
                      </span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-500" />
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Benefits Section ─────────────────────────────────────────────── */}
      <section
        id="benefits"
        className="py-24 relative overflow-hidden scroll-mt-36"
        style={{
          background:
            "linear-gradient(135deg, #060e1f 0%, #0a1e4a 25%, #0f2a57 55%, #091828 80%, #050d1a 100%)",
        }}
      >
        {/* Stars */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <style>{`
            @keyframes twinkle { 0%,100%{opacity:0.1;transform:scale(1)} 50%{opacity:1;transform:scale(1.4)} }
            @keyframes drift { 0%{transform:translateY(0px) translateX(0px)} 50%{transform:translateY(-12px) translateX(6px)} 100%{transform:translateY(0px) translateX(0px)} }
            .star-dt { position:absolute; border-radius:9999px; background:white; animation: twinkle var(--tw-dur, 3s) ease-in-out infinite var(--tw-delay, 0s), drift calc(var(--tw-dur, 3s) * 2) ease-in-out infinite var(--tw-delay, 0s); }
          `}</style>
          {[
            { w: 2, h: 2, top: "8%", left: "12%", dur: "2.5s", delay: "0s" },
            { w: 1, h: 1, top: "20%", left: "35%", dur: "3.2s", delay: "0.5s" },
            { w: 3, h: 3, top: "15%", left: "60%", dur: "4s", delay: "1s" },
            { w: 1, h: 1, top: "50%", left: "8%", dur: "2.8s", delay: "0.3s" },
            { w: 2, h: 2, top: "70%", left: "22%", dur: "3.5s", delay: "1.5s" },
            { w: 1, h: 1, top: "42%", left: "80%", dur: "2.1s", delay: "0.7s" },
            { w: 2, h: 2, top: "80%", left: "55%", dur: "3.8s", delay: "0.2s" },
            { w: 3, h: 3, top: "30%", left: "90%", dur: "4.2s", delay: "0.9s" },
          ].map((s, i) => (
            <div
              key={i}
              className="star-dt"
              style={
                {
                  width: `${s.w}px`,
                  height: `${s.h}px`,
                  top: s.top,
                  left: s.left,
                  "--tw-dur": s.dur,
                  "--tw-delay": s.delay,
                } as React.CSSProperties
              }
            />
          ))}
          <div
            className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[100px] -translate-y-1/3 translate-x-1/3"
            style={{
              background:
                "radial-gradient(circle, rgba(59,130,246,0.25) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full blur-[120px] translate-y-1/3 -translate-x-1/3"
            style={{
              background:
                "radial-gradient(circle, rgba(99,179,237,0.18) 0%, transparent 70%)",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h3 className="text-3xl md:text-5xl font-medium mt-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-200">
              Why Businesses Choose AGSuite for Digital Transformation
            </h3>
          </motion.div>

          <div className="grid lg:grid-cols-[2fr_3fr] gap-10 items-stretch">
            {/* Left image */}
            <div className="order-2 lg:order-1 relative min-h-[380px] lg:min-h-[480px] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeBenefit}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 h-full w-full"
                >
                  <Image
                    src={benefits[activeBenefit].image}
                    alt={benefits[activeBenefit].title}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right accordion */}
            <div className="order-1 lg:order-2 rounded-3xl border border-white/10 bg-white/[0.03] p-4 flex flex-col gap-2 justify-center shadow-inner backdrop-blur-sm">
              {benefits.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setActiveBenefit(index)}
                  className={`group relative w-full flex flex-col justify-center px-5 py-4 text-left rounded-xl transition-all duration-300 outline-none ${activeBenefit === index
                    ? "bg-white shadow-xl border-l-4 border-blue-600"
                    : "bg-white/5 border-l-4 border-transparent hover:bg-white/10"
                    }`}
                  suppressHydrationWarning
                >
                  <div className="flex items-center gap-4 w-full">
                    <div
                      className={`shrink-0 transition-colors duration-300 ${activeBenefit === index ? "text-blue-600" : "text-gray-400 group-hover:text-gray-200"}`}
                    >
                      {index === 0 && <Calendar size={20} />}
                      {index === 1 && <Layers size={20} />}
                      {index === 2 && <BarChart3 size={20} />}
                      {index === 3 && <Cloud size={20} />}
                      {index === 4 && <Zap size={20} />}
                      {index >= 5 && <Shield size={20} />}
                    </div>
                    <span
                      className={`text-base md:text-lg flex-1 font-semibold transition-all duration-300 ${activeBenefit === index ? "text-gray-900" : "text-gray-300 group-hover:text-white"}`}
                    >
                      {item.title}
                    </span>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 transition-all duration-300 ${activeBenefit === index ? "text-blue-600 rotate-90" : "text-gray-500 opacity-0 group-hover:opacity-60"}`}
                    />
                  </div>
                  {activeBenefit === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden mt-3 pl-9"
                    >
                      <p className="text-gray-500 text-sm leading-relaxed mb-3">
                        {item.description}
                      </p>
                      <ul className="space-y-1.5">
                        {item.points.map((pt, pi) => (
                          <li
                            key={pi}
                            className="flex items-start gap-2 text-sm text-gray-600"
                          >
                            <Check
                              size={13}
                              className="text-blue-600 mt-0.5 shrink-0"
                            />{" "}
                            {pt}
                          </li>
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

      {/* ── Pricing Section ───────────────────────────────────────────────── */}
      <section
        id="pricing"
        className="py-12 bg-gray-50 overflow-hidden scroll-mt-36"
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl overflow-hidden shadow-2xl"
            style={{ backgroundColor: "#06303f" }}
          >
            <div className="grid lg:grid-cols-[3fr_2fr] gap-0 items-stretch">
              {/* Left */}
              <div className="py-12 px-10 lg:px-16 flex flex-col justify-center">
                <div className="w-14 h-1 bg-yellow-400 mb-5 rounded-full" />
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-5 leading-snug">
                  How Much Does NetSuite Digital Transformation Cost?
                </h2>
                <p className="text-white/75 text-base leading-relaxed mb-8">
                  Pricing is scoped to your organisation's size, complexity, and
                  the services you need. Every engagement includes a fixed-scope
                  statement of work — no surprise invoices. Our implementations
                  typically start from a defined project fee covering discovery,
                  configuration, data migration, testing, training, and go-live
                  support, with optional ongoing managed services thereafter.
                </p>
                <div>
                  <a
                    href="#contact-form"
                    className="inline-flex items-center gap-2 bg-white text-gray-900 font-semibold text-sm px-8 py-3 rounded hover:bg-yellow-400 hover:text-gray-900 transition-all duration-200 shadow-md hover:shadow-lg"
                  >
                    Get a Custom Quote <ArrowRight size={16} />
                  </a>
                </div>
              </div>

              {/* Right — organic image */}
              <div className="relative flex items-start justify-center min-h-[340px] overflow-hidden">
                <div className="absolute inset-0 bg-[#052838]" />
                <div
                  className="absolute top-[-40px] right-[-40px] w-[400px] h-[380px] bg-[#07404f]"
                  style={{ borderRadius: "40% 60% 55% 45% / 45% 55% 45% 55%" }}
                />
                <div
                  className="absolute top-[-20px] right-[-10px] w-[340px] h-[320px] bg-[#0a5060]"
                  style={{ borderRadius: "45% 55% 50% 50% / 50% 50% 50% 50%" }}
                />
                <div
                  className="absolute bottom-8 left-6 w-14 h-14 bg-[#1a8fa0]/60 z-10"
                  style={{
                    borderRadius: "40% 60% 50% 50% / 50% 40% 60% 50%",
                    transform: "rotate(20deg)",
                  }}
                />
                <div className="absolute bottom-16 left-14 w-3 h-3 bg-yellow-400/60 rounded-full z-10" />
                <div
                  className="relative z-10 mt-6 w-[280px] h-[320px] lg:w-[300px] lg:h-[340px] overflow-hidden shadow-2xl"
                  style={{ borderRadius: "50% 50% 46% 54% / 52% 48% 52% 48%" }}
                >
                  <Image
                    src="/images/people/laptopgirl.webp"
                    alt="Digital Transformation Pricing"
                    fill
                    className="object-cover object-top"
                   sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────────────── */}
      <FAQ
        variant="netsuite"
        id="faq"
        customSubtitle="Everything you need to know about NetSuite Digital Transformation — from cloud migration and workflow automation to change management and project timelines."
        customFaqs={digitalTransformationFaqs}
      />

      {/* ── CTA Banner ────────────────────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#000814] via-[#001240] to-[#1d4ed8] shadow-2xl"
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {CTA_PARTICLES.map((p, i) => (
                <motion.div
                  key={i}
                  className="absolute bg-white rounded-full"
                  style={{
                    width: `${p.w}px`,
                    height: `${p.h}px`,
                    top: `${p.top}%`,
                    left: `${p.left}%`,
                  }}
                  animate={{ y: [0, -30, 0], opacity: [0.2, 0.8, 0.2] }}
                  transition={{
                    duration: p.dur,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: p.delay,
                  }}
                />
              ))}
            </div>
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
                backgroundSize: "50px 50px",
              }}
            />
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-indigo-600/20 rounded-full blur-3xl" />

            <div className="relative z-10 px-10 py-16 lg:px-20 flex flex-col md:flex-row items-center justify-between gap-10">
              <div className="text-left max-w-2xl">
                <h2 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
                  Your Digital Future Starts{" "}
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-blue-300">
                    Here.
                  </span>
                </h2>
                <p className="text-white/80 text-lg md:text-xl font-medium">
                  Join hundreds of businesses that modernised with NetSuite and
                  AGSuite. Replace legacy systems, automate processes, and
                  unlock real-time insight — faster than you think.
                </p>
              </div>
              <a
                href="#contact-form"
                className="shrink-0 inline-flex items-center gap-3 bg-white text-[#0a1f5c] hover:bg-blue-50 font-bold text-lg px-10 py-5 rounded-xl shadow-xl transition-all duration-200 group active:scale-95"
              >
                Start Your Transformation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Contact Form ─────────────────────────────────────────────────── */}
      <ContactFormDesign4 />
    </div>
  );
}




