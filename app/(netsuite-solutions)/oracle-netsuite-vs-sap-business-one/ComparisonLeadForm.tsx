"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { NETSUITE_COMPARISON_PATH } from "@/app/lib/routes";
import { comparisonButton } from "./buttonStyles";
import styles from "./comparison.module.css";

export function GuideHighlightButton() {
  return (
    <button
      type="button"
      aria-controls="guide-form"
      onClick={() => document.getElementById("guide-form")?.focus({ preventScroll: true })}
      className={`${comparisonButton} mt-5 inline-flex text-sm`}
    >
      Get Your Comparison Guide <ArrowRight aria-hidden="true" className="rotate-90 lg:rotate-0" size={17} />
    </button>
  );
}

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
      router.push(`${NETSUITE_COMPARISON_PATH}/thank-you`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Please try again.");
      setLoading(false);
    }
  }

  const field = "mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-base font-normal outline-none focus:border-sky-700 focus:ring-1 focus:ring-sky-700";

  return (
    <form
      id="guide-form"
      tabIndex={-1}
      onSubmit={submit}
      className={`${styles.guideForm} scroll-mt-24 rounded-xl p-5 text-slate-950 shadow-xl sm:p-6`}
      aria-labelledby="guide-heading"
    >
      <h2 id="guide-heading" className="text-xl font-semibold tracking-tight xl:text-2xl">Get Your Comparison Guide</h2>
      <p className="mt-1 text-sm leading-5 text-slate-600">Use your business email and we&apos;ll send the guide after submission.</p>
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm font-medium">
        <label>First name<input name="firstName" required autoComplete="given-name" className={field} /></label>
        <label>Last name<input name="lastName" required autoComplete="family-name" className={field} /></label>
        <label className="col-span-2">
          Business email
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            onInput={(event) => {
              const input = event.currentTarget;
              const blocked = freeEmailDomains.some((domain) => input.value.toLowerCase().endsWith(`@${domain}`));
              input.setCustomValidity(blocked ? "Please use your company email address." : "");
            }}
            className={field}
          />
        </label>
      </div>
      <label className="mt-3 flex items-center gap-2 text-sm text-slate-600">
        <input type="checkbox" name="consent" value="yes" required className="size-4 accent-sky-700" />
        <span>I accept the <a className="font-semibold text-sky-800 underline" href="/privacy-policy" target="_blank" rel="noreferrer">Privacy Policy</a>.</span>
      </label>
      {status && <p role="alert" className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{status}</p>}
      <button disabled={loading} className={`${comparisonButton} mt-4 flex w-full text-sm disabled:cursor-wait disabled:opacity-60`}>
        {loading ? "Sending..." : "Get Your Free Guide"}
      </button>
    </form>
  );
}
