import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bot,
  BrainCircuit,
  Check,
  CircleGauge,
  Database,
  FileSearch,
  Headphones,
  Lightbulb,
  Mail,
  MessageSquareText,
  PackageSearch,
  ShieldCheck,
  Workflow,
} from "lucide-react";

import { FAQ } from "@/app/components/home/FAQ";
import FooterContactForm from "@/app/components/shared/FooterContactForm";

export const metadata: Metadata = {
  title: "Odoo AI Implementation and Intelligent Automation",
  description:
    "Bring contextual assistance, AI agents, intelligent fields, document processing, and governed automation into connected Odoo workflows with AGSuite.",
  keywords: [
    "Odoo AI",
    "Odoo AI implementation",
    "Odoo artificial intelligence",
    "Odoo AI agents",
    "Odoo intelligent automation",
    "Odoo AI consulting",
    "AGSuite Technologies",
  ],
  alternates: { canonical: "/odoo/apps/artificial-intelligence" },
  openGraph: {
    title: "Odoo AI Implementation and Intelligent Automation",
    description:
      "Design practical, governed Odoo AI experiences for business assistance, insights, content, documents, and connected workflows.",
    url: "/odoo/apps/artificial-intelligence",
    type: "website",
  },
};

const capabilities = [
  {
    icon: MessageSquareText,
    title: "Ask AI in context",
    description:
      "Explore records, summarize conversations, improve content, and find relevant information without leaving the Odoo workspace.",
    tone: "border-violet-200 bg-violet-50/70 text-violet-800",
  },
  {
    icon: Bot,
    title: "Purpose-built AI agents",
    description:
      "Configure role-specific assistants with approved knowledge, clear instructions, useful skills, and defined boundaries.",
    tone: "border-amber-200 bg-amber-50/75 text-amber-900",
  },
  {
    icon: Workflow,
    title: "Intelligent workflows",
    description:
      "Add AI to selected actions where classification, interpretation, or content generation creates measurable value.",
    tone: "border-teal-200 bg-teal-50/75 text-teal-900",
  },
  {
    icon: Database,
    title: "AI-enabled fields",
    description:
      "Generate useful summaries and structured values using prompts grounded in the business context held in Odoo.",
    tone: "border-sky-200 bg-sky-50/75 text-sky-900",
  },
  {
    icon: FileSearch,
    title: "Document intelligence",
    description:
      "Support extraction, organization, routing, and review while keeping exceptions visible to responsible users.",
    tone: "border-rose-200 bg-rose-50/70 text-rose-900",
  },
  {
    icon: BarChart3,
    title: "Faster business insight",
    description:
      "Turn natural-language questions and operational data into accessible views and decision-ready summaries.",
    tone: "border-emerald-200 bg-emerald-50/75 text-emerald-900",
  },
];

const useCases = [
  {
    icon: CircleGauge,
    area: "Finance",
    title: "Reduce document handling",
    description: "Assist bill capture, record review, reconciliation preparation, and finance-team follow-up.",
    items: ["Document extraction", "Exception summaries", "Follow-up assistance"],
    accent: "from-amber-400 to-orange-500",
    flow: ["Vendor bill", "AI extraction", "Review ready"],
    result: "Less manual entry",
  },
  {
    icon: Lightbulb,
    area: "Sales",
    title: "Give sellers better context",
    description: "Summarize lead history and surface relevant record information before the next action.",
    items: ["Lead summaries", "Message drafting", "Contextual next steps"],
    accent: "from-fuchsia-400 to-violet-500",
    flow: ["Lead activity", "AI summary", "Next action"],
    result: "Faster preparation",
  },
  {
    icon: Headphones,
    area: "Service",
    title: "Support faster responses",
    description: "Condense ticket conversations and prepare consistent answers grounded in approved knowledge.",
    items: ["Ticket summaries", "Knowledge-assisted replies", "Classification support"],
    accent: "from-cyan-400 to-teal-500",
    flow: ["Ticket thread", "AI draft", "Agent review"],
    result: "Consistent responses",
  },
  {
    icon: PackageSearch,
    area: "Operations",
    title: "Make exceptions easier to act on",
    description: "Help users interpret operational records and focus attention on work that needs a decision.",
    items: ["Record analysis", "Operational prompts", "Exception routing"],
    accent: "from-emerald-400 to-green-500",
    flow: ["Record signal", "AI analysis", "Exception routed"],
    result: "Clearer priorities",
  },
];

const deliverySteps = [
  ["01", "Prioritize the right use cases", "Map repetitive work, decision points, risk, expected value, and accountable users."],
  ["02", "Prepare context and controls", "Define approved data, permissions, knowledge, privacy rules, and human review."],
  ["03", "Configure and connect", "Set up agents, fields, actions, and app experiences in a controlled environment."],
  ["04", "Evaluate real scenarios", "Test representative inputs, edge cases, response quality, controls, and fallback paths."],
  ["05", "Launch and improve", "Train users, monitor outcomes, and extend only the workflows that demonstrate value."],
];

const faqs = [
  {
    q: "What can Odoo AI help our teams do?",
    a: "Depending on your Odoo version and setup, AI can support contextual questions, summaries, writing, AI-enabled fields, document workflows, configurable agents, and selected automations. AGSuite validates availability and fit against your environment.",
  },
  {
    q: "Can Odoo AI use our own business knowledge?",
    a: "Configurable agents can use approved knowledge sources and instructions. The implementation defines which sources are permitted, who can access them, how they are maintained, and when a user must verify an answer.",
  },
  {
    q: "Will AI automatically change our Odoo records?",
    a: "Not by default in every experience. Actions depend on the configured tools, permissions, Odoo release, and workflow. We apply least-privilege access, clear action boundaries, testing, and human review for sensitive processes.",
  },
  {
    q: "Does Odoo AI require additional licensing or credits?",
    a: "Commercial requirements vary by Odoo release, edition, installed applications, provider, and region. Some capabilities may use Odoo In-App Purchase credits. We confirm these dependencies during solution discovery.",
  },
  {
    q: "How should we begin an Odoo AI project?",
    a: "Start with one or two high-volume, well-understood workflows with clear owners and measurable outcomes. Validate data quality and controls, run a limited pilot, and expand after quality and value are demonstrated.",
  },
];

export default function OdooArtificialIntelligencePage() {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Odoo Artificial Intelligence",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web browser",
    description: metadata.description,
    provider: { "@type": "Organization", name: "AGSuite Technologies" },
  };

  return (
    <main className="overflow-x-clip bg-white text-slate-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />

      <section className="relative isolate overflow-hidden bg-[radial-gradient(circle_at_18%_20%,rgba(154,98,141,.30),transparent_30%),radial-gradient(circle_at_84%_68%,rgba(251,185,69,.12),transparent_25%),linear-gradient(135deg,#120d16_0%,#251526_52%,#3d2237_100%)] px-5 pb-16 pt-32 text-white sm:px-8 lg:pb-20 lg:pt-40">
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.07)_1px,transparent_1px)] [background-size:56px_56px]" />
        <div className="pointer-events-none absolute -left-32 top-24 -z-10 h-96 w-96 rounded-full bg-[#9c668e]/20 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[.88fr_1.12fr]">
          <div>
            <h1 className="max-w-3xl text-[clamp(2.25rem,4.4vw,4.15rem)] font-medium leading-[1.08] tracking-[-.045em] text-white">
              Make everyday Odoo work more intelligent
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-violet-100/75 sm:text-lg">
              Bring contextual assistance, role-specific agents, intelligent fields, and governed automation into the connected business processes your teams already use.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="#contact-form" className="inline-flex items-center gap-2 rounded-full bg-[#f6c967] px-6 py-3.5 text-sm font-black text-[#35202f] shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-0.5 hover:bg-amber-200">
                Talk to an Odoo AI expert <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="#use-cases" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[.07] px-6 py-3.5 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white/[.13]">
                Explore use cases <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-violet-100/70">
              {["Context-aware assistance", "Controlled automation", "Human review by design"].map((item) => (
                <span key={item} className="flex items-center gap-2"><Check className="h-4 w-4 text-amber-300" aria-hidden="true" />{item}</span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[760px] lg:-mr-8">
            <div className="absolute inset-x-[10%] bottom-[7%] h-[18%] rounded-full bg-[#b87ca8]/25 blur-3xl" />
            <Image
              src="/images/odoo-apps/generated/odoo-ai-dashboard-hero.webp"
              alt="Odoo AI dashboard graphic connecting intelligent assistance, workflow activity, and business applications"
              width={1536}
              height={1024}
              priority
              unoptimized
              sizes="(max-width: 1024px) 100vw, 56vw"
              className="relative h-auto w-full object-contain drop-shadow-[0_30px_42px_rgba(0,0,0,.28)]"
            />
          </div>
        </div>
      </section>

      <section id="capabilities" className="scroll-mt-32 px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-tight tracking-[-.045em]">AI capabilities designed around real work</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">Choose capabilities that solve a clear operational problem, then configure the right data, permissions, instructions, and review process.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((capability, index) => (
              <article key={capability.title} className={`group relative overflow-hidden rounded-[1.65rem] border p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#714b67]/10 ${capability.tone}`}>
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-white/55 transition duration-500 group-hover:scale-125" />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/80 shadow-sm"><capability.icon className="h-5 w-5" aria-hidden="true" /></span>
                    <span className="text-xs font-black opacity-35">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-7 text-xl font-extrabold tracking-tight text-slate-950">{capability.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{capability.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_85%_20%,rgba(251,185,69,.10),transparent_24%),linear-gradient(135deg,#171019_0%,#2b192b_55%,#3e2439_100%)] px-6 py-20 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.82fr_1.18fr] lg:items-center">
          <div>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-tight tracking-[-.045em]">Give every assistant a defined role, context, and boundary</h2>
            <p className="mt-6 text-lg leading-8 text-violet-100/65">A useful business agent needs more than a prompt. AGSuite designs the surrounding operating model so teams understand what the agent knows, what it may do, and when a person must decide.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                ["Instructions", "Purpose, tone, responsibilities, and explicit constraints."],
                ["Knowledge", "Approved documents, pages, and business references."],
                ["Skills and tools", "Specific information and actions available to the agent."],
                ["Triggers and review", "When work starts and how exceptions reach a person."],
              ].map(([title, description]) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-white/[.06] p-5 shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:border-white/20 hover:bg-white/[.09]">
                  <ShieldCheck className="h-5 w-5 text-amber-300" aria-hidden="true" />
                  <h3 className="mt-3 font-extrabold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-violet-100/60">{description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white p-5 text-slate-950 shadow-[0_28px_70px_rgba(0,0,0,.28)] sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#714b67] text-white"><BrainCircuit className="h-5 w-5" aria-hidden="true" /></span><div><p className="font-extrabold">Customer Service Agent</p><p className="text-xs text-slate-500">Example configuration blueprint</p></div></div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-black text-emerald-700">Controlled</span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                ["Role", "Prepare a response for agent review."],
                ["Sources", "Approved articles and service policies."],
                ["Allowed tools", "Search knowledge and read ticket context."],
                ["Escalation", "Route uncertain or sensitive requests."],
              ].map(([title, text], index) => (
                <div key={title} className="rounded-2xl bg-[#faf6f9] p-5 transition hover:bg-[#f6edf4]">
                  <div className="flex items-center gap-2"><span className="grid h-6 w-6 place-items-center rounded-full bg-[#eadde7] text-[10px] font-black text-[#714b67]">{index + 1}</span><h3 className="text-sm font-extrabold">{title}</h3></div>
                  <p className="mt-3 text-xs leading-6 text-slate-600">{text}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-6 text-amber-950"><strong>Human checkpoint:</strong> a support agent reviews the suggested answer before it is sent.</div>
          </div>
        </div>
      </section>

      <section id="use-cases" className="scroll-mt-32 bg-[#0f1720] px-6 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-tight tracking-[-.045em]">Use AI where connected context matters</h2>
            <p className="mt-5 text-lg leading-8 text-slate-400">Keep assistance inside the workflow instead of moving sensitive business information into disconnected tools.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {useCases.map((useCase) => (
              <article key={useCase.area} className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[.045] p-7 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[.07] hover:shadow-2xl sm:p-8">
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${useCase.accent}`} />
                <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-white/[.035] transition duration-500 group-hover:scale-125" />
                <div className="relative">
                  <div className="flex items-start gap-4">
                    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${useCase.accent} text-white shadow-lg`}><useCase.icon className="h-5 w-5" aria-hidden="true" /></span>
                    <div><p className="text-sm font-black text-slate-400">{useCase.area}</p><h3 className="mt-1 text-2xl font-extrabold tracking-tight text-white">{useCase.title}</h3></div>
                  </div>
                  <p className="mt-4 leading-7 text-slate-400">{useCase.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">{useCase.items.map((item) => <span key={item} className="rounded-full border border-white/10 bg-white/[.06] px-3 py-1.5 text-xs font-bold text-slate-300">{item}</span>)}</div>
                  <div className="mt-7 rounded-2xl border border-white/10 bg-[#111923]/80 p-4 shadow-inner">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[10px] font-black uppercase tracking-[.16em] text-slate-500">Example AI flow</p>
                      <span className={`h-2 w-2 rounded-full bg-gradient-to-r ${useCase.accent} shadow-[0_0_12px_rgba(255,255,255,.35)]`} />
                    </div>
                    <div className="mt-4 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2">
                      {useCase.flow.map((step, stepIndex) => (
                        <div key={step} className="contents">
                          <div className={`relative min-h-16 rounded-xl border p-2.5 ${stepIndex === 1 ? "border-white/20 bg-white/[.10]" : "border-white/[.07] bg-white/[.035]"}`}>
                            <span className={`mb-2 block h-1.5 w-8 rounded-full bg-gradient-to-r ${useCase.accent} ${stepIndex === 1 ? "opacity-100" : "opacity-45"}`} />
                            <p className="text-[10px] font-bold leading-4 text-slate-300">{step}</p>
                          </div>
                          {stepIndex < useCase.flow.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />}
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 flex items-center justify-between rounded-xl bg-white/[.045] px-3 py-2">
                      <span className="text-[10px] font-semibold text-slate-500">Workflow outcome</span>
                      <span className="text-[11px] font-extrabold text-white">{useCase.result}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(135deg,#f5edf3,#fff7e8)] px-6 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.72fr_1.28fr]">
          <div>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-tight tracking-[-.045em]">Move from an AI idea to a controlled business capability</h2>
            <p className="mt-5 leading-8 text-slate-600">We connect process design, Odoo configuration, data controls, testing, user enablement, and ongoing improvement.</p>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {deliverySteps.map(([number, title, description], index) => (
              <li key={number} className={`rounded-2xl border border-white bg-white/80 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md ${index === 4 ? "sm:col-span-2" : ""}`}>
                <div className="flex gap-4"><span className="text-sm font-black text-[#9a6d8e]">{number}</span><div><h3 className="font-extrabold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{description}</p></div></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 overflow-hidden rounded-[2rem] bg-[linear-gradient(115deg,#714b67,#8d607e)] p-8 text-white shadow-xl shadow-[#714b67]/15 sm:p-10 lg:flex-row lg:items-center">
          <div><h2 className="max-w-3xl text-3xl font-semibold tracking-[-.04em] sm:text-4xl">Ready to identify your first high-value Odoo AI workflow?</h2><p className="mt-4 max-w-2xl leading-7 text-violet-100/85">Start with a focused use case, clear ownership, and controls designed around your data and teams.</p></div>
          <Link href="#contact-form" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#ffd889] px-6 py-3.5 text-sm font-black text-[#42253b] transition hover:-translate-y-0.5 hover:bg-white">Plan an AI consultation <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </section>

      <FAQ variant="odoo" layout="sidebar" cardTheme="light" id="faq" customFaqs={faqs} customSubtitle="Clear answers for planning a practical, controlled Odoo AI implementation." stickyTopClass="lg:top-40" />

      <section id="contact-form" className="scroll-mt-28 bg-[#f8f3f7] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] border border-[#decfda] bg-white shadow-[0_25px_75px_rgba(70,38,64,.12)] lg:grid-cols-[.8fr_1.2fr]">
          <div className="relative overflow-hidden bg-[linear-gradient(145deg,#5d3d56,#7d5572)] p-8 text-white sm:p-10 lg:p-12">
            <div className="absolute -bottom-24 -right-20 h-72 w-72 rounded-full border-[48px] border-white/[.05]" />
            <div className="relative">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10"><Mail className="h-6 w-6 text-amber-200" aria-hidden="true" /></span>
              <h2 className="mt-7 text-3xl font-semibold tracking-[-.04em] sm:text-4xl">Plan your first high-value Odoo AI workflow</h2>
              <p className="mt-5 leading-8 text-violet-100/80">Share your process, current Odoo setup, and the work you want to simplify. We will help define a practical starting point.</p>
              <div className="mt-8 space-y-3 text-sm font-semibold text-violet-50/90">
                {["Use-case and feasibility review", "Data, access, and control assessment", "Pilot roadmap and success measures"].map((item) => <p key={item} className="flex items-center gap-3"><Check className="h-4 w-4 text-amber-200" aria-hidden="true" />{item}</p>)}
              </div>
            </div>
          </div>
          <div className="p-6 sm:p-9 lg:p-12">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#3d2138] sm:text-3xl">Talk to an Odoo Expert</h2>
            <FooterContactForm platform="Odoo" embedded subjectTitle="Odoo AI Consultation Enquiry" />
          </div>
        </div>
      </section>
    </main>
  );
}
