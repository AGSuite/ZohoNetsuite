"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function ComparisonLeadForm() {
  const router = useRouter();
  const [status, setStatus] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const freeEmailDomains = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "live.com", "icloud.com"];

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    setLoading(true);
    setStatus("");
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    const email = String(payload.email || "").toLowerCase();
    if (freeEmailDomains.some((domain) => email.endsWith(`@${domain}`))) {
      setStatus("Please use your company email address.");
      setLoading(false);
      return;
    }
    try {
      const response = await fetch("/api/netsuite-vs-sap-business-one", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, source: window.location.href }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Unable to submit");
      router.push("/netsuite/netsuite-vs-sap-business-one/thank-you");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Please try again.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="rounded-[2rem] border border-white/20 bg-white p-5 text-slate-950 shadow-2xl sm:p-6" aria-label="Comparison guide form">
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#ba4b35]">Free guide</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight">Get Your Comparison Guide</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">Use your business email and we’ll send the guide after submission.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">First name<input name="firstName" required autoComplete="given-name" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-[#ba4b35]" /></label>
        <label className="text-sm font-semibold">Last name<input name="lastName" required autoComplete="family-name" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-[#ba4b35]" /></label>
      </div>
      <label className="mt-4 block text-sm font-semibold">Business email<input type="email" name="email" required onBlur={(event) => { const value = event.currentTarget.value.toLowerCase(); if (freeEmailDomains.some((domain) => value.endsWith(`@${domain}`))) event.currentTarget.setCustomValidity("Please use your company email address."); else event.currentTarget.setCustomValidity(""); }} autoComplete="email" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-[#ba4b35]" /></label>
      <label className="mt-5 flex items-start gap-3 text-sm leading-6 text-slate-600"><input type="checkbox" name="consent" value="yes" required className="mt-1 h-4 w-4 accent-[#ba4b35]" />I accept the <a className="font-semibold text-[#9e3d2c] underline" href="/privacy-policy" target="_blank" rel="noreferrer">Privacy Policy</a>.</label>
      {status && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{status}</p>}
      <button disabled={loading} className="mt-6 w-full rounded-full bg-[#ba4b35] px-5 py-3.5 font-bold text-white transition hover:bg-[#9d3d2d] disabled:cursor-wait disabled:opacity-60">{loading ? "Sending…" : "Get My Comparison Guide"}</button>
    </form>
  );
}