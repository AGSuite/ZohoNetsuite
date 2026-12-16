"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowDownRight,
  CircleCheckBig,
  ExternalLink,
  BanknoteArrowUp,
  BarChart3,
  Bot,
  Building2,
  Calculator,
  ChartNoAxesCombined,
  FileCheck2,
  FileScan,
  Globe2,
  Landmark,
  Layers3,
  ReceiptText,
  ScanLine,
  ShieldCheck,
  Smartphone,
  WalletCards,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";

import { FAQ } from "@/app/components/home/FAQ";
import FooterContactForm from "@/app/components/shared/FooterContactForm";
import OdooUserEcosystem from "@/app/odoo/components/apps/OdooUserEcosystem";
import { odooAppSeoProfiles } from "@/app/odoo/components/apps/odooAppSeoData";

type Capability = { title: string; description: string };
type Faq = { q: string; a: string };

interface OdooAccountingExperienceProps {
  capabilities: Capability[];
  faqs: Faq[];
}

const sectionLinks = [
  { label: "Overview", href: "#overview" },
  { label: "Accounting Features", href: "#features" },
  { label: "Mobile & AI", href: "#mobile-ai" },
  { label: "Compatibility", href: "#compatibility" },
  { label: "Implementation", href: "#implementation" },
  { label: "FAQ", href: "#faq" },
];

const featureIcons: LucideIcon[] = [
  Landmark,
  Bot,
  ReceiptText,
  FileScan,
  ChartNoAxesCombined,
  Globe2,
  Building2,
  ShieldCheck,
  Calculator,
  BarChart3,
  Layers3,
  WalletCards,
];

const featureImages = [
  "/images/modules/bank_reconciliation_custom.webp",
  "/images/modules/intelligent_automation.webp",
  "/images/modules/accounts_receivable_custom.webp",
  "/images/modules/accounts_payable_custom.webp",
  "/images/modules/financial_reporting_custom.webp",
  "/images/modules/multi_currency_custom.webp",
  "/images/modules/gbm_consolidation.webp",
  "/images/modules/tax_management_custom.webp",
  "/images/modules/fixed_assets_custom.webp",
  "/images/modules/financial_management.webp",
  "/images/modules/real_time_visibility.webp",
  "/images/modules/order_management.webp",
];

const featureColors = [
  "18,108,72",
  "95,30,105",
  "145,75,18",
  "20,88,115",
  "65,45,130",
  "18,68,130",
  "20,95,60",
  "130,35,48",
  "12,68,130",
  "75,48,130",
  "18,108,72",
  "145,75,18",
];

const accountingProfile = odooAppSeoProfiles["Odoo Accounting"];

const implementationSteps = [
  { title: "Discover", description: "Confirm users, workflows, controls, data, integrations, reports, and measurable success criteria." },
  { title: "Design", description: "Define the target process, edition, hosting, configuration, security, migration, and test plan." },
  { title: "Configure", description: "Set up the application in controlled iterations and review each workflow with process owners." },
  { title: "Validate", description: "Complete data reconciliation, integration testing, role testing, user acceptance, and cutover rehearsal." },
  { title: "Launch", description: "Train users, execute cutover, monitor adoption, resolve early issues, and prioritize improvements." },
];

const scopePoints = [
  "Chart of accounts design and review",
  "Fiscal localization and tax setup",
  "Historical ledger and data migration",
  "Bank feeds and payment gateways",
  "Sales, purchase and inventory integration",
  "Finance-team training and go-live support",
];

export default function OdooAccountingExperience({ capabilities, faqs }: OdooAccountingExperienceProps) {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const updateActiveSection = () => {
      const position = window.scrollY + 180;
      for (let index = sectionLinks.length - 1; index >= 0; index -= 1) {
        const id = sectionLinks[index].href.slice(1);
        const section = document.getElementById(id);
        if (section && section.offsetTop <= position) {
          setActiveSection(id);
          return;
        }
      }
      setActiveSection("");
    };

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    updateActiveSection();
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, []);

  return (
    <main className="overflow-x-clip bg-white text-slate-950">
      <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#120e16] px-6 pb-10 pt-28 text-white sm:pt-32 lg:min-h-[calc(100svh-1rem)] lg:pb-12 lg:pt-28">
        <div className="absolute inset-0 -z-30 bg-[radial-gradient(circle_at_76%_32%,rgba(0,160,157,0.26),transparent_26%),radial-gradient(circle_at_18%_78%,rgba(113,75,103,0.55),transparent_34%),linear-gradient(135deg,#100c13_0%,#1b1220_52%,#0b1720_100%)]" />
        <div className="absolute inset-0 -z-20 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.13)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.13)_1px,transparent_1px)] [background-size:54px_54px] [mask-image:linear-gradient(to_bottom,black,transparent_96%)]" />
        <div className="absolute right-[-12rem] top-[-10rem] -z-10 h-[44rem] w-[44rem] rounded-full border border-white/10" />
        <div className="absolute right-[-5rem] top-[-3rem] -z-10 h-[30rem] w-[30rem] rounded-full border border-dashed border-white/15" />
        <div className="absolute left-[7%] top-[22%] h-2 w-2 rounded-full bg-amber-300 shadow-[0_0_28px_8px_rgba(252,211,77,0.32)]" />
        <div className="absolute bottom-[19%] left-[45%] h-3 w-3 rounded-full bg-teal-300 shadow-[0_0_34px_10px_rgba(94,234,212,0.25)]" />

        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-8">
          <div className="relative z-10">
            <h1 className="max-w-3xl text-[clamp(2rem,3.7vw,3.55rem)] font-medium leading-[1.06] tracking-[-0.045em]">
              One AI-ready accounting platform for every financial workflow.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
              Bring reconciliation, expenses, tax operations, receivables, payables and real-time reporting into one connected Odoo Accounting workspace that is faster to navigate, complete in context and easier to control.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="#contact-form" className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 font-bold text-[#4a2944] shadow-xl transition hover:-translate-y-1 hover:bg-violet-50">
                Talk to an Odoo expert <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
              </Link>
              <Link href="#overview" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-3.5 font-bold text-white transition hover:bg-white/10">
                Explore accounting
              </Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[900px] lg:w-[112%] lg:-translate-x-[3%]">
            <div className="absolute -inset-10 rounded-full bg-teal-400/10 blur-3xl" />
            <div className="relative aspect-[16/9]">
              <Image src="/images/odoo-apps/generated/odoo-accounting-dashboard-hero.webp" alt="Odoo Accounting dashboard showing real-time financial operations" fill priority className="object-contain drop-shadow-[0_35px_55px_rgba(0,0,0,0.45)]" sizes="(max-width: 1024px) 100vw, 58vw" />
            </div>
            <div className="absolute -left-5 top-[12%] hidden min-w-[190px] items-center gap-3 rounded-2xl border border-white/15 bg-[#201823]/90 px-4 py-3 shadow-2xl backdrop-blur sm:flex">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-400/15 text-teal-200"><ScanLine className="h-5 w-5" /></span>
              <span><strong className="block text-sm">AI invoice capture</strong><small className="text-white/45">Ready to validate</small></span>
            </div>
            <div className="absolute -bottom-2 -right-2 hidden min-w-[190px] items-center gap-3 rounded-2xl border border-white/15 bg-white px-4 py-3 text-slate-900 shadow-2xl sm:flex">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700"><BanknoteArrowUp className="h-5 w-5" /></span>
              <span><strong className="block text-sm">Smart reconciliation</strong><small className="text-slate-500">Match suggested</small></span>
            </div>
          </div>
        </div>
      </section>

      <nav aria-label="Odoo Accounting page sections" className="sticky top-20 z-40 border-b border-white/10 bg-[#19111b]/95 shadow-lg shadow-black/20 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-center gap-1 overflow-x-auto py-3 [scrollbar-width:none] lg:justify-center">
            {sectionLinks.map((link) => {
              const active = activeSection === link.href.slice(1);
              return <Link key={link.href} href={link.href} className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-bold transition sm:text-base ${active ? "bg-white text-[#714b67] shadow-md" : "text-white/70 hover:bg-white/10 hover:text-white"}`}>{link.label}</Link>;
            })}
          </div>
        </div>
      </nav>

      <section id="overview" className="relative scroll-mt-40 overflow-hidden bg-gradient-to-b from-white via-[#faf7fa] to-white px-6 pb-20 pt-10 sm:pb-24 sm:pt-12">
        <div className="absolute left-[-8rem] top-36 h-80 w-80 rounded-full bg-violet-100 blur-3xl" />
        <div className="absolute right-[-8rem] top-64 h-72 w-72 rounded-full bg-teal-100/70 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mt-2 text-[clamp(1.9rem,3.8vw,3rem)] font-medium leading-[1.12] tracking-[-0.04em]">See the financial story behind every operation</h2>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">Move from disconnected bookkeeping to a live accounting view shaped by invoices, purchases, stock movement, projects and payments.</p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="#contact-form" className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#714b67] px-6 py-3.5 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#5d3d56]">Talk to an Odoo expert <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></Link>
              <Link href="#features" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3.5 font-bold text-slate-700 transition hover:border-[#714b67] hover:text-[#714b67]">Explore accounting features</Link>
            </div>
          </div>

          <div className="relative mx-auto mt-14 max-w-6xl">
            <div className="absolute -left-10 top-[18%] z-10 hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-xl xl:block">
              <FileCheck2 className="h-7 w-7 text-[#714b67]" /><p className="mt-3 text-sm font-black">Audit-ready entries</p><p className="mt-1 text-xs text-slate-500">Trace every source record</p>
            </div>
            <ArrowDownRight className="absolute left-[10%] top-[34%] z-10 hidden h-10 w-10 rotate-12 text-[#714b67]/55 xl:block" />
            <div className="absolute -right-10 bottom-[14%] z-10 hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-xl xl:block">
              <BarChart3 className="h-7 w-7 text-teal-600" /><p className="mt-3 text-sm font-black">Live reporting</p><p className="mt-1 text-xs text-slate-500">Drill into every balance</p>
            </div>
            <ArrowDownRight className="absolute bottom-[29%] right-[10%] z-10 hidden h-10 w-10 -rotate-12 text-teal-600/55 xl:block" />
            <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] border-4 border-slate-900 bg-[#f7f4f7] shadow-[0_30px_90px_rgba(15,23,42,0.24)]">
              <Image src="/images/odoo-apps/generated/odoo-accounting-overview-dashboard.webp" alt="Central Odoo Accounting overview dashboard" fill className="object-cover object-center" sizes="(max-width: 1280px) 100vw, 1180px" />
            </div>
          </div>

          <div className="mx-auto mt-14 max-w-7xl">
            <h3 className="text-center text-[clamp(1.65rem,3vw,2.5rem)] font-medium leading-tight tracking-[-0.035em] text-slate-900">AI-ready accounting across every financial operation</h3>
            <div className="mt-7 grid gap-5 md:grid-cols-3">
              {[
                [Layers3, "from-[#714b67] to-violet-400", "One Ledger. Every Operation", "Connect sales, purchasing, inventory, expenses and payments to one traceable financial record."],
                [Bot, "from-teal-600 to-cyan-400", "AI in Everyday Finance", "Use assisted bill capture, reconciliation suggestions and real-time reporting within daily accounting workflows."],
                [ShieldCheck, "from-amber-500 to-orange-400", "Control as You Scale", "Support multi-company, multi-currency and localized accounting with clear controls and audit trails."],
              ].map(([Icon, color, title, description]) => {
                const CardIcon = Icon as LucideIcon;
                return (
                  <div key={title as string} className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#b896ae] hover:shadow-lg sm:p-6">
                    <div className={`shrink-0 rounded-xl bg-gradient-to-br ${color as string} p-3 text-white shadow-md`}><CardIcon className="h-5 w-5" /></div>
                    <div><h4 className="text-lg font-semibold text-slate-900">{title as string}</h4><p className="mt-1.5 text-sm leading-6 text-slate-600">{description as string}</p></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="relative scroll-mt-40 overflow-hidden bg-[#f7f4f7] px-6 py-20 sm:py-28">
        <div className="absolute right-[-12rem] top-20 h-96 w-96 rounded-full bg-teal-200/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <p className="text-sm font-black uppercase tracking-[0.22em] text-[#714b67]">Accounting features</p>
            <h2 className="mt-5 text-[clamp(1.9rem,3.8vw,3rem)] font-medium leading-[1.12] tracking-[-0.04em]">Odoo Accounting features for faster, more accurate financial operations</h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">Each capability connects to the same accounting foundation, so teams can automate routine work without losing visibility or control.</p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((capability, index) => {
              const Icon = featureIcons[index % featureIcons.length];
              return (
                <motion.article
                  key={capability.title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.45, delay: (index % 3) * 0.05 }}
                  className="group flex min-h-[340px] flex-col overflow-hidden rounded-2xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="relative h-36 shrink-0 overflow-hidden">
                    <Image
                      src={featureImages[index % featureImages.length]}
                      alt={`${capability.title} in Odoo Accounting`}
                      fill
                      className="object-cover object-center transition duration-700 group-hover:scale-110"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div
                      className="absolute inset-0"
                      style={{ background: `linear-gradient(to bottom, transparent 0%, rgba(${featureColors[index]},0.38) 68%, rgba(${featureColors[index]},1) 100%)` }}
                    />
                    <div className="absolute bottom-4 left-5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/55 bg-white/95 text-[#714b67] shadow-lg">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="relative flex flex-1 flex-col p-5 pb-6 text-white" style={{ backgroundColor: `rgb(${featureColors[index]})` }}>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/65">Odoo Accounting</span>
                    <h3 className="mt-2 text-lg font-semibold tracking-wide">{capability.title}</h3>
                    <p className="mt-2 line-clamp-3 text-sm font-medium leading-6 text-white/90">{capability.description}</p>
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-300 via-orange-400 to-pink-400" />
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="mobile-ai" className="relative scroll-mt-40 overflow-hidden bg-[#120e16] px-6 py-16 text-white sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_48%,rgba(113,75,103,0.55),transparent_30%),radial-gradient(circle_at_12%_86%,rgba(0,160,157,0.20),transparent_26%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.02fr_0.98fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm font-bold text-teal-200"><Smartphone className="h-4 w-4" /> Mobile accounting</div>
            <h2 className="mt-5 text-[clamp(1.9rem,3.8vw,3rem)] font-medium leading-[1.12] tracking-[-0.04em]">Capture bills anywhere. Let Odoo AI prepare the next step.</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">Photograph or upload a vendor bill, review extracted fields, and move directly into an assisted matching workflow from a mobile-friendly accounting experience.</p>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {[
                [FileScan, "AI-assisted capture", "Extract supplier, amount and date details from incoming documents."],
                [Landmark, "Smart bank matching", "Surface suggested matches between transactions, bills and invoices."],
                [ReceiptText, "Mobile receipt workflow", "Capture finance documents while teams are away from their desks."],
                [ShieldCheck, "Human validation", "Keep the finance team in control before entries are confirmed."],
              ].map(([Icon, title, text]) => {
                const ItemIcon = Icon as LucideIcon;
                return <div key={title as string} className="rounded-2xl border border-white/10 bg-white/[0.055] p-4 backdrop-blur"><ItemIcon className="h-6 w-6 text-teal-200" /><h3 className="mt-3 font-bold">{title as string}</h3><p className="mt-2 text-sm leading-6 text-white/55">{text as string}</p></div>;
              })}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[470px]">
            <div className="absolute inset-12 rounded-full bg-violet-400/20 blur-3xl" />
            <Image src="/images/odoo-apps/generated/odoo-accounting-mobile-ai.webp" alt="Mobile Odoo Accounting bill capture and smart matching experience" width={900} height={1350} className="relative h-auto max-h-[640px] w-full rounded-[2.2rem] object-contain shadow-[0_40px_100px_rgba(0,0,0,0.5)]" sizes="(max-width: 1024px) 92vw, 48vw" />
          </div>
        </div>
      </section>

      <section id="compatibility" className="scroll-mt-40 px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div><h2 className="text-[clamp(1.8rem,3.8vw,3rem)] font-medium leading-tight tracking-[-0.04em]">Is Odoo Accounting compatible with Odoo Community Edition?</h2><p className="mt-6 text-lg leading-8 text-slate-600">{accountingProfile.edition}</p><p className="mt-5 leading-7 text-slate-600">AGSuite verifies the edition, target version, hosting model, localization, dependencies, and custom modules before confirming scope. This prevents licensing assumptions and upgrade conflicts from entering the build.</p><div className="mt-7 flex flex-wrap gap-3"><a href="https://www.odoo.com/page/editions" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-sm font-bold text-[#714b67] transition hover:bg-purple-50">Official edition comparison <ExternalLink className="h-4 w-4" /></a><a href="https://www.odoo.com/documentation/20.0/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50">Odoo documentation <ExternalLink className="h-4 w-4" /></a></div></div>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50"><table className="w-full border-collapse text-left"><thead className="bg-slate-950 text-white"><tr><th className="w-[32%] px-5 py-4 text-sm font-black">Technical factor</th><th className="px-5 py-4 text-sm font-black">Requirement</th></tr></thead><tbody>{[["Edition", accountingProfile.edition], ["Supported target versions", accountingProfile.versions], ["Hosting", accountingProfile.hosting], ["Dependencies", accountingProfile.dependencies], ["Common integrations", accountingProfile.integrations], ["Data readiness", accountingProfile.dataRequirements]].map(([label, value]) => <tr key={label} className="border-t border-slate-100 align-top"><th className="px-5 py-4 text-sm font-extrabold text-slate-900">{label}</th><td className="px-5 py-4 text-sm leading-6 text-slate-600">{value}</td></tr>)}</tbody></table></div>
          </div>
        </div>
      </section>

      <section id="implementation" className="scroll-mt-40 bg-[#f8f5f8] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl"><h2 className="text-[clamp(1.8rem,3.8vw,3rem)] font-medium leading-tight tracking-[-0.04em]">How does AGSuite implement Odoo Accounting?</h2><p className="mt-5 text-lg leading-8 text-slate-600">AGSuite is an official Odoo Partner. The implementation follows five controlled steps with named business owners, documented acceptance criteria, and production-readiness checks.</p></div>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-5">{implementationSteps.map((step, index) => <li key={step.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#714b67] text-sm font-black text-white">{index + 1}</span><h3 className="mt-5 text-xl font-extrabold">{step.title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p></li>)}</ol>
          <div className="mt-10 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]"><div className="rounded-[2rem] bg-white p-8 shadow-xl shadow-slate-300/40 sm:p-10"><h3 className="text-2xl font-black">Scope checklist</h3><ul className="mt-6 grid gap-4 sm:grid-cols-2">{scopePoints.map((point) => <li key={point} className="flex items-start gap-3 font-semibold text-slate-700"><CircleCheckBig className="mt-0.5 h-5 w-5 shrink-0 text-[#714b67]" />{point}</li>)}</ul></div><div className="rounded-[2rem] bg-gradient-to-br from-[#714b67] via-slate-900 to-black p-8 text-white shadow-xl sm:p-10"><h3 className="text-2xl font-black">Delivery controls, not vague promises</h3><div className="mt-6 grid grid-cols-3 gap-3"><div className="rounded-xl bg-white/10 p-3"><p className="text-2xl font-black">100%</p><p className="mt-1 text-xs leading-5 text-white/65">Scoped critical workflows require test evidence</p></div><div className="rounded-xl bg-white/10 p-3"><p className="text-2xl font-black">2+</p><p className="mt-1 text-xs leading-5 text-white/65">Validation cycles when migration is in scope</p></div><div className="rounded-xl bg-white/10 p-3"><p className="text-2xl font-black">5</p><p className="mt-1 text-xs leading-5 text-white/65">Controlled implementation stages</p></div></div><p className="mt-6 text-sm leading-6 text-white/65">Business outcome targets are agreed after baseline measurement. They are not presented as universal software guarantees.</p></div></div>
        </div>
      </section>
      <section className="bg-white px-6 py-14 sm:py-16">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-[#241620] px-7 py-9 text-white shadow-[0_24px_70px_rgba(71,75,103,0.22)] sm:px-10 sm:py-11">
          <Image src="/images/people/odoo_team_collaboration_customization.webp" alt="" fill className="object-cover object-[center_42%] opacity-45" sizes="(max-width: 1280px) 100vw, 1152px" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#241620] via-[#3f2439]/95 to-[#0b5960]/55" />
          <div className="relative flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-[clamp(1.8rem,3vw,2.65rem)] font-medium leading-[1.12] tracking-[-0.04em]">Connect your finance operations with Odoo Accounting.</h2>
              <p className="mt-3 max-w-xl text-base leading-7 text-white/75">Get a focused review of your workflows, data, controls and essential integrations.</p>
            </div>
            <Link href="#contact-form" className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-white px-6 py-3.5 font-bold text-[#4a2944] transition hover:-translate-y-1 hover:bg-amber-50">Start your accounting assessment <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" /></Link>
          </div>
        </div>
      </section>
      <OdooUserEcosystem />

      <FAQ variant="odoo" layout="sidebar" id="faq" customFaqs={faqs} customSubtitle="Direct answers about Odoo Accounting, connected finance workflows, localization, migration and ongoing operations." stickyTopClass="lg:top-40" />
      <div id="contact-form" className="scroll-mt-40"><FooterContactForm platform="Odoo" /></div>
    </main>
  );
}
