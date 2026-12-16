import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { NETSUITE_COMPARISON_PATH } from "@/app/lib/routes";

export const metadata: Metadata = {
  title: "Thank You | NetSuite vs SAP Business One Guide",
  alternates: { canonical: `${NETSUITE_COMPARISON_PATH}/thank-you` },
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  const guideUrl = process.env.NETSUITE_SAP_COMPARISON_GUIDE_URL;
  return <main className="grid min-h-[70vh] place-items-center bg-[#071631] px-6 py-24 text-center text-white"><div className="max-w-2xl"><CheckCircle2 className="mx-auto h-16 w-16 text-[#f1a38e]" /><p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-[#f1a38e]">Request received</p><h1 className="mt-4 text-4xl font-semibold sm:text-6xl">Thank You for Your Interest!</h1><p className="mt-6 text-lg leading-8 text-slate-300">Your request for the Oracle NetSuite vs SAP Business One comparison guide has been received. Please check your business email for the guide.</p><div className="mt-10 flex flex-wrap justify-center gap-3">{guideUrl && <a href={guideUrl} className="rounded-full bg-[#ba4b35] px-6 py-3.5 font-bold text-white">Access comparison guide</a>}<Link href="/netsuite/free-consultation" className="rounded-full bg-white px-6 py-3.5 font-bold text-[#071631]">Book a free consultation</Link><Link href="/" className="rounded-full border border-white/25 px-6 py-3.5 font-bold text-white">Back to website</Link></div>{!guideUrl && <p className="mt-8 text-sm text-slate-400">The guide access link will appear after the comparison guide asset is configured.</p>}</div></main>;
}
