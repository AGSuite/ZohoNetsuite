import Link from "next/link";
import { ArrowRight, CheckCircle2, CircleDot, Sparkles } from "lucide-react";
import FooterContactForm from "@/app/components/shared/FooterContactForm";

interface OdooContactPageTemplateProps {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  panelTitle: string;
  panelDescription: string;
  steps: Array<{ title: string; description: string }>;
  benefits: string[];
  showLeadForm?: boolean;
}

export default function OdooContactPageTemplate({
  eyebrow,
  title,
  accent,
  description,
  panelTitle,
  panelDescription,
  steps,
  benefits,
  showLeadForm = true,
}: OdooContactPageTemplateProps) {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_15%_20%,rgba(168,85,247,0.22),transparent_34%),radial-gradient(circle_at_85%_75%,rgba(20,184,166,0.16),transparent_32%),linear-gradient(135deg,#160d1b_0%,#2c1834_48%,#482942_100%)] px-6 pb-20 pt-32 text-white lg:pb-24 lg:pt-36">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:48px_48px]" />
        <div className="relative mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-14">
          <div className="flex flex-col justify-center">
            <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-violet-300/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-violet-100 backdrop-blur-sm">
              <Sparkles className="h-4 w-4" /> {eyebrow}
            </span>
            <h1 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              {title} <span className="bg-gradient-to-r from-violet-300 via-fuchsia-200 to-teal-200 bg-clip-text text-transparent">{accent}</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-violet-100/80 sm:text-lg">{description}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {steps.map((step, index) => (
                <article key={step.title} className="rounded-2xl border border-white/15 bg-white/[0.08] p-5 backdrop-blur-sm">
                  <span className="text-xs font-black tracking-[0.16em] text-violet-300">{String(index + 1).padStart(2, "0")}</span>
                  <h2 className="mt-2 text-base font-bold text-white">{step.title}</h2>
                  <p className="mt-1 text-sm leading-6 text-violet-100/70">{step.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div id="contact-form" className="relative min-h-[560px] scroll-mt-28 rounded-3xl border border-violet-100/80 bg-white p-7 text-slate-900 shadow-[0_28px_80px_rgba(0,0,0,.35)] sm:p-8">
            <div className="absolute inset-x-0 top-0 h-1.5 rounded-t-3xl bg-gradient-to-r from-[#714b67] via-violet-500 to-teal-400" />
            <h2 className="text-2xl font-extrabold tracking-tight text-[#3d2138]">{panelTitle}</h2>
            <p className="mt-2 max-w-lg text-sm leading-6 text-slate-500">{panelDescription}</p>

            {showLeadForm ? (
              <FooterContactForm
                platform="Odoo"
                embedded
                subjectTitle={`${panelTitle} - Website Enquiry`}
              />
            ) : (
              <div data-form-slot="odoo-careers" className="min-h-[430px]" aria-hidden="true" />
            )}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div>
            <span className="text-xs font-black uppercase tracking-[0.18em] text-[#714b67]">AGSuite Odoo expertise</span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">A clear next step for your Odoo journey</h2>
            <p className="mt-4 text-base leading-8 text-slate-600">Our team keeps the conversation focused on your operational priorities, current systems, users, data, and expected business outcomes.</p>
            <Link href="/odoo/about-us" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#714b67] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#5f3d57]">
              Learn about AGSuite <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#714b67]" />
                <p className="text-sm font-semibold leading-6 text-slate-700">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-100 bg-slate-50 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <span className="inline-flex items-center gap-2"><CircleDot className="h-4 w-4 text-teal-600" /> Odoo consulting, implementation, customization, integration, and support</span>
          <Link href="/odoo" className="font-bold text-[#714b67] hover:underline">Back to Odoo solutions</Link>
        </div>
      </section>
    </div>
  );
}
