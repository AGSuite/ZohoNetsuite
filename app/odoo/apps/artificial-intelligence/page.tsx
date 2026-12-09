import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bot,
  BrainCircuit,
  Check,
  ChevronRight,
  CircleGauge,
  Database,
  FileSearch,
  Headphones,
  Lightbulb,
  Mail,
  MessageSquareText,
  PackageSearch,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";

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
      "Help users explore records, summarize conversations, improve content, and find relevant information without leaving their Odoo workspace.",
  },
  {
    icon: Bot,
    title: "Purpose-built AI agents",
    description:
      "Configure role-specific assistants with clear instructions, approved knowledge sources, skills, tools, and defined operating boundaries.",
  },
  {
    icon: Workflow,
    title: "Intelligent workflows",
    description:
      "Introduce AI into selected automated or scheduled actions where classification, interpretation, or content generation adds measurable value.",
  },
  {
    icon: Database,
    title: "AI-enabled fields",
    description:
      "Generate summaries, structured values, and useful record content using prompts grounded in the fields and context already held in Odoo.",
  },
  {
    icon: FileSearch,
    title: "Document intelligence",
    description:
      "Support document extraction, organization, naming, routing, and review processes while keeping exceptions visible to responsible users.",
  },
  {
    icon: BarChart3,
    title: "Faster business insight",
    description:
      "Turn natural-language questions and connected operational data into accessible views, explanations, and decision-ready summaries.",
  },
];

const useCases = [
  {
    icon: CircleGauge,
    area: "Finance",
    title: "Reduce document handling",
    description: "Assist bill capture, record review, reconciliation preparation, and finance-team follow-up.",
    items: ["Document extraction", "Exception summaries", "Follow-up assistance"],
  },
  {
    icon: Lightbulb,
    area: "Sales",
    title: "Give sellers better context",
    description: "Summarize lead history, prepare communications, and surface relevant record information before the next action.",
    items: ["Lead summaries", "Message drafting", "Contextual next steps"],
  },
  {
    icon: Headphones,
    area: "Service",
    title: "Support faster responses",
    description: "Condense long ticket conversations and help teams prepare consistent answers grounded in approved knowledge.",
    items: ["Ticket summaries", "Knowledge-assisted replies", "Classification support"],
  },
  {
    icon: PackageSearch,
    area: "Operations",
    title: "Make exceptions easier to act on",
    description: "Help users review operational records, interpret changes, and focus attention on work that needs a decision.",
    items: ["Record analysis", "Operational prompts", "Exception routing"],
  },
];

const deliverySteps = [
  {
    number: "01",
    title: "Prioritize the right use cases",
    description: "Map repetitive work, decision points, risk, expected value, and the users accountable for each outcome.",
  },
  {
    number: "02",
    title: "Prepare context and controls",
    description: "Define approved data, permissions, knowledge sources, prompt instructions, privacy rules, and human review.",
  },
  {
    number: "03",
    title: "Configure and connect",
    description: "Set up agents, fields, actions, and app-specific experiences in a controlled test environment.",
  },
  {
    number: "04",
    title: "Evaluate real scenarios",
    description: "Test representative inputs, edge cases, source grounding, response quality, access controls, and fallback paths.",
  },
  {
    number: "05",
    title: "Launch and improve",
    description: "Train users, monitor adoption and exceptions, review outcomes, and extend only proven workflows.",
  },
];

const faqs = [
  {
    question: "What can Odoo AI help our teams do?",
    answer:
      "Depending on your Odoo version and setup, AI can support contextual questions, summaries, writing, AI-enabled fields, document workflows, configurable agents, and selected automations. AGSuite first validates availability and fit against your specific environment.",
  },
  {
    question: "Can Odoo AI use our own business knowledge?",
    answer:
      "Configurable agents can use approved knowledge sources and instructions. The implementation should define which sources are permitted, who can access them, how they are maintained, and when a user must verify an answer.",
  },
  {
    question: "Will AI automatically change our Odoo records?",
    answer:
      "Not by default in every experience. Actions depend on the agent, tools, permissions, Odoo release, and workflow configuration. AGSuite applies least-privilege access, explicit action boundaries, testing, and human review for sensitive processes.",
  },
  {
    question: "Does Odoo AI require additional licensing or credits?",
    answer:
      "Availability and commercial requirements can vary by Odoo release, edition, installed applications, provider, and region. Some capabilities use Odoo In-App Purchase credits. We confirm these dependencies during solution discovery.",
  },
  {
    question: "How should we begin an Odoo AI project?",
    answer:
      "Start with one or two high-volume, well-understood workflows that have clear owners and measurable outcomes. Validate data quality and controls, run a limited pilot, and expand only after response quality and business value are demonstrated.",
  },
];

function AiOperationsDashboard() {
  return (
    <div
      className="relative mx-auto w-full max-w-[680px]"
      role="img"
      aria-label="Illustrative Odoo AI operations dashboard showing an assistant, connected business applications, and workflow activity"
    >
      <div className="absolute -left-8 top-12 h-28 w-28 rounded-full bg-fuchsia-400/25 blur-3xl" />
      <div className="absolute -right-5 bottom-4 h-36 w-36 rounded-full bg-amber-300/25 blur-3xl" />
      <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#17121c]/95 p-3 shadow-[0_35px_90px_rgba(0,0,0,.48)] ring-1 ring-white/10 sm:p-4">
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[.055] px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#a86797] to-[#714b67]">
              <Sparkles className="h-4 w-4 text-white" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-white">AI Operations Workspace</p>
              <p className="text-[10px] font-semibold uppercase tracking-[.16em] text-violet-200/55">Illustrative dashboard</p>
            </div>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-3 py-1 text-[10px] font-bold text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> Ready
          </span>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-[1.25fr_.75fr]">
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[.09] to-white/[.035] p-4">
            <div className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#fbb945] text-[#2d1830]">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="rounded-2xl rounded-tl-sm bg-white/[.08] p-3">
                <p className="text-xs font-semibold leading-5 text-violet-50">
                  Which open opportunities need attention this week?
                </p>
              </div>
            </div>
            <div className="ml-12 mt-3 rounded-2xl rounded-tr-sm bg-gradient-to-br from-[#714b67] to-[#4b2946] p-4">
              <p className="text-[11px] leading-5 text-violet-50/85">
                I found three opportunity groups to review based on activity, expected close date, and missing next actions.
              </p>
              <div className="mt-3 space-y-2">
                {["High-value follow-up", "No recent activity", "Closing this week"].map((label, index) => (
                  <div key={label} className="flex items-center justify-between rounded-lg bg-black/15 px-3 py-2">
                    <span className="text-[10px] font-semibold text-white/80">{label}</span>
                    <span className="text-[10px] font-black text-amber-200">{[4, 7, 3][index]} records</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 rounded-xl border border-white/10 bg-black/15 px-3 py-2.5">
              <span className="flex-1 text-[10px] text-white/40">Ask about your business data...</span>
              <ArrowRight className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            </div>
          </div>

          <div className="grid gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/[.06] p-4">
              <p className="text-[10px] font-black uppercase tracking-[.15em] text-violet-200/55">Connected context</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {[
                  ["CRM", "#a86797"],
                  ["Finance", "#fbb945"],
                  ["Helpdesk", "#5dc5bd"],
                  ["Inventory", "#8b7ed8"],
                ].map(([label, color]) => (
                  <div key={label} className="rounded-xl border border-white/10 bg-black/15 p-2.5">
                    <span className="mb-2 block h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
                    <span className="text-[10px] font-bold text-white/75">{label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[.06] p-4">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-black uppercase tracking-[.15em] text-violet-200/55">Workflow activity</p>
                <Workflow className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              </div>
              <div className="mt-4 flex h-20 items-end gap-1.5">
                {[35, 52, 43, 68, 57, 82, 72, 91, 76].map((height, index) => (
                  <span
                    key={height + index}
                    className="flex-1 rounded-t bg-gradient-to-t from-[#714b67] to-[#d39bc6]"
                    style={{ height: `${height}%`, opacity: 0.55 + index * 0.045 }}
                  />
                ))}
              </div>
              <p className="mt-2 text-[9px] text-white/35">Sample activity visualization</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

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
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <div className="overflow-x-clip bg-white text-slate-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="relative isolate overflow-hidden bg-[radial-gradient(circle_at_18%_18%,rgba(168,103,151,.24),transparent_32%),radial-gradient(circle_at_86%_72%,rgba(251,185,69,.13),transparent_28%),linear-gradient(135deg,#120d16_0%,#29182a_50%,#42233b_100%)] px-5 pb-20 pt-32 text-white sm:px-8 lg:pb-24 lg:pt-40">
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-15 [background-image:linear-gradient(rgba(255,255,255,.09)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.09)_1px,transparent_1px)] [background-size:52px_52px]" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[.08] px-4 py-2 backdrop-blur-sm">
              <Image src="/images/odoo-apps/all/artificial-intelligence.svg" alt="" width={24} height={24} priority />
              <span className="text-xs font-black uppercase tracking-[.18em] text-violet-100">Odoo AI solutions</span>
            </div>
            <h1 className="mt-7 max-w-3xl text-[clamp(2.45rem,5.6vw,5rem)] font-semibold leading-[1.03] tracking-[-.055em]">
              Put intelligence inside your{" "}
              <span className="bg-gradient-to-r from-[#e7c7df] via-white to-[#fbd38d] bg-clip-text text-transparent">
                everyday Odoo work
              </span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-violet-100/75 sm:text-lg">
              Design practical AI assistance, role-specific agents, intelligent fields, and governed automation around the connected business context already available in Odoo.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/odoo/contact" className="inline-flex items-center gap-2 rounded-full bg-[#fbb945] px-6 py-3.5 text-sm font-black text-[#2d1830] shadow-xl shadow-black/20 transition hover:-translate-y-0.5 hover:bg-amber-300">
                Talk to an Odoo AI expert <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="#capabilities" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[.07] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/[.13]">
                Explore capabilities <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-violet-100/65">
              {["Context-aware assistance", "Controlled automation", "Human review by design"].map((item) => (
                <span key={item} className="flex items-center gap-2"><Check className="h-4 w-4 text-amber-300" />{item}</span>
              ))}
            </div>
          </div>
          <AiOperationsDashboard />
        </div>
      </section>

      <section className="border-b border-slate-200 bg-[#fbf8fb] px-6 py-7">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm leading-6 text-slate-600 md:flex-row md:items-center md:justify-between">
          <p className="font-bold text-[#59384f]">Built for responsible adoption, not disconnected experimentation.</p>
          <p className="max-w-3xl md:text-right">Feature availability depends on your Odoo release, edition, installed apps, configured services, IAP credits, and region.</p>
        </div>
      </section>

      <section id="capabilities" className="scroll-mt-32 px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-black uppercase tracking-[.2em] text-[#714b67]">Connected intelligence</p>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-tight tracking-[-.045em]">What Odoo AI can bring into your workflow</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">Select the capabilities that solve a clear operational problem, then configure the data, permissions, instructions, and review process around them.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((capability, index) => (
              <article key={capability.title} className="group relative overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#b58aaa] hover:shadow-xl hover:shadow-[#714b67]/10">
                <div className="absolute -right-14 -top-14 h-36 w-36 rounded-full bg-gradient-to-br from-purple-100 to-amber-50 opacity-0 transition duration-500 group-hover:opacity-100" />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#f3edf2] text-[#714b67]"><capability.icon className="h-5 w-5" /></span>
                    <span className="text-xs font-black text-slate-300">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-7 text-xl font-extrabold tracking-tight">{capability.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{capability.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#f7f3f6] px-6 py-20 sm:py-24">
        <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#fbb945]/15 blur-3xl" />
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.82fr_1.18fr] lg:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[.2em] text-[#714b67]">From prompt to governed action</p>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-tight tracking-[-.045em]">Give every assistant a defined role, context, and boundary</h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">A useful business agent needs more than a prompt. AGSuite designs the surrounding operating model so teams understand what the agent knows, what it may do, and when a person must decide.</p>
            <div className="mt-8 space-y-4">
              {[
                ["Instructions", "Purpose, tone, responsibilities, and explicit constraints."],
                ["Knowledge", "Approved documents, pages, and business references."],
                ["Skills and tools", "The specific information and actions available to the agent."],
                ["Triggers and review", "When work starts, who validates it, and how exceptions are handled."],
              ].map(([title, description]) => (
                <div key={title} className="flex gap-4 rounded-2xl border border-white bg-white/80 p-4 shadow-sm">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#714b67]" />
                  <div><h3 className="font-extrabold text-slate-900">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{description}</p></div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative rounded-[2rem] border border-[#d9c7d4] bg-white p-5 shadow-[0_28px_70px_rgba(70,38,64,.14)] sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#714b67] text-white"><BrainCircuit className="h-5 w-5" /></span><div><p className="font-extrabold">Customer Service Agent</p><p className="text-xs text-slate-500">Example configuration blueprint</p></div></div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-black text-emerald-700">Controlled</span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                ["Role", "Summarize requests and prepare a response for agent review."],
                ["Sources", "Approved help articles, service policies, and product guidance."],
                ["Allowed tools", "Search knowledge and read permitted ticket context."],
                ["Escalation", "Route uncertain, sensitive, or high-impact requests to a person."],
              ].map(([title, text], index) => (
                <div key={title} className="rounded-2xl bg-[#faf7f9] p-5">
                  <div className="flex items-center gap-2"><span className="grid h-6 w-6 place-items-center rounded-full bg-[#eadde7] text-[10px] font-black text-[#714b67]">{index + 1}</span><h3 className="text-sm font-extrabold">{title}</h3></div>
                  <p className="mt-3 text-xs leading-6 text-slate-600">{text}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-6 text-amber-950">
              <strong>Human checkpoint:</strong> a support agent reviews the suggested answer before it is sent to the customer.
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-black uppercase tracking-[.2em] text-[#714b67]">Practical applications</p>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-tight tracking-[-.045em]">Use AI where connected context matters</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">Apply assistance inside the workflow instead of forcing teams to copy business information into separate tools.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {useCases.map((useCase) => (
              <article key={useCase.area} className="group rounded-[1.75rem] border border-slate-200 bg-white p-7 transition hover:border-[#b58aaa] hover:shadow-xl hover:shadow-[#714b67]/10 sm:p-8">
                <div className="flex items-start gap-5">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#714b67] to-[#4a2944] text-white shadow-lg shadow-[#714b67]/20"><useCase.icon className="h-6 w-6" /></span>
                  <div>
                    <p className="text-xs font-black uppercase tracking-[.18em] text-[#9b6c8e]">{useCase.area}</p>
                    <h3 className="mt-2 text-2xl font-extrabold tracking-tight">{useCase.title}</h3>
                    <p className="mt-3 leading-7 text-slate-600">{useCase.description}</p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {useCase.items.map((item) => <span key={item} className="rounded-full bg-[#f5eff4] px-3 py-1.5 text-xs font-bold text-[#624057]">{item}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#17121c] px-6 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
            <div>
              <p className="text-xs font-black uppercase tracking-[.2em] text-amber-300">AGSuite delivery approach</p>
              <h2 className="mt-4 text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-tight tracking-[-.045em]">Move from an AI idea to a controlled business capability</h2>
              <p className="mt-5 text-base leading-8 text-violet-100/65">We connect process design, Odoo configuration, data controls, testing, user enablement, and ongoing improvement.</p>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2">
              {deliverySteps.map((step, index) => (
                <li key={step.number} className={`rounded-2xl border border-white/10 bg-white/[.055] p-5 ${index === 4 ? "sm:col-span-2" : ""}`}>
                  <div className="flex gap-4"><span className="text-sm font-black text-amber-300">{step.number}</span><div><h3 className="font-extrabold text-white">{step.title}</h3><p className="mt-2 text-sm leading-6 text-violet-100/60">{step.description}</p></div></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.72fr_1.28fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-[.2em] text-[#714b67]">Frequently asked questions</p>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-tight tracking-[-.045em]">Planning Odoo AI with confidence</h2>
            <p className="mt-5 leading-8 text-slate-600">The exact capability set should be confirmed against the Odoo environment you plan to deploy.</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-2xl border border-slate-200 bg-white p-6 open:border-[#c4a2bb] open:shadow-lg open:shadow-[#714b67]/5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-extrabold text-slate-900">
                  {faq.question}<span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#f3edf2] text-[#714b67] transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f3f6] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] border border-[#decfda] bg-white shadow-[0_25px_75px_rgba(70,38,64,.12)] lg:grid-cols-[.8fr_1.2fr]">
          <div className="relative overflow-hidden bg-[radial-gradient(circle_at_15%_15%,rgba(251,185,69,.16),transparent_34%),linear-gradient(145deg,#241425,#4a2944)] p-8 text-white sm:p-10 lg:p-12">
            <div className="absolute -bottom-24 -right-20 h-72 w-72 rounded-full border-[48px] border-white/[.035]" />
            <div className="relative">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10"><Mail className="h-6 w-6 text-amber-300" /></span>
              <h2 className="mt-7 text-3xl font-semibold tracking-[-.04em] sm:text-4xl">Plan your first high-value Odoo AI workflow</h2>
              <p className="mt-5 leading-8 text-violet-100/70">Share your process, users, current Odoo setup, and the work you want to simplify. Our team will help define a practical starting point.</p>
              <div className="mt-8 space-y-3 text-sm font-semibold text-violet-50/80">
                {["Use-case and feasibility review", "Data, access, and control assessment", "Pilot roadmap and success measures"].map((item) => <p key={item} className="flex items-center gap-3"><Check className="h-4 w-4 text-amber-300" />{item}</p>)}
              </div>
            </div>
          </div>
          <div id="contact-form" className="scroll-mt-32 p-6 sm:p-9 lg:p-12">
            <p className="text-xs font-black uppercase tracking-[.18em] text-[#714b67]">Start a conversation</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#3d2138] sm:text-3xl">Talk to an Odoo Expert</h2>
            <FooterContactForm platform="Odoo" embedded subjectTitle="Odoo AI Consultation Enquiry" />
          </div>
        </div>
      </section>
    </div>
  );
}
