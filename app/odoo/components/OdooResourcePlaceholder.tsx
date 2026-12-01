import Link from "next/link";
import { ArrowRight, BookOpen, FileText } from "lucide-react";

interface OdooResourcePlaceholderProps {
  type: "blogs" | "case-studies";
}

export default function OdooResourcePlaceholder({ type }: OdooResourcePlaceholderProps) {
  const isBlog = type === "blogs";
  const Icon = isBlog ? BookOpen : FileText;
  const title = isBlog ? "Odoo Blogs & Insights" : "Odoo Case Studies";
  const description = isBlog
    ? "Practical Odoo guidance, product perspectives, and transformation insights will be published here."
    : "Detailed stories about Odoo implementation, connected operations, and measurable business outcomes will be published here.";

  return (
    <div className="min-h-screen bg-white">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#211121] via-[#3d2138] to-[#714b67] px-6 pb-24 pt-36 text-white">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_center,rgba(255,255,255,.3)_1px,transparent_1px)] [background-size:28px_28px]" />
        <div className="relative mx-auto max-w-4xl text-center">
          <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.18em] text-violet-100">
            <Icon className="h-4 w-4" /> Odoo resources
          </span>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-violet-100/80 sm:text-lg">{description}</p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          {/* RESOURCE CONTENT SLOT
              Keep this area ready for the future Sanity blog or case-study cards. */}
          <div data-resource-slot={type} className="min-h-[360px] rounded-3xl border border-dashed border-violet-200 bg-gradient-to-br from-violet-50/70 to-white" aria-hidden="true" />
          <div className="mt-10 text-center">
            <Link href="/odoo/free-consultation" className="inline-flex items-center gap-2 rounded-xl bg-[#714b67] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#5f3d57]">
              Talk to an Odoo expert <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
