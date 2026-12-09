"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Globe2, Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";

type Region = "All" | "INDIA" | "USA" | "UK";

const locations = [
  { region: "INDIA" as const, city: "Pune", state: "Maharashtra, INDIA", address: "Office No. 1110, 11th Floor, Gera's Imperium Rise, Hinjewadi Rajiv Gandhi Infotech Park, Pune, Maharashtra – 411057", mapUrl: "https://www.google.com/maps/search/?api=1&query=AGSuite+Technologies+Pune", image: "/images/offices/pune_city.webp" },
  { region: "INDIA" as const, city: "Mumbai", state: "Maharashtra, INDIA", address: "3rd Floor, Unit No. 4, Inspire, Main Road, G Block BKC, Bandra Kurla Complex, Mumbai, Maharashtra – 400051", mapUrl: "https://maps.google.com/?q=Inspire+BKC+Bandra+Kurla+Complex+Mumbai", image: "/images/offices/mumbai_city.webp" },
  { region: "INDIA" as const, city: "Bangalore", state: "Karnataka, INDIA", address: "Whitefield, Survey No. 192, Whitefield Main Road, B Narayanapura, Mahadevapura, Bangalore, Karnataka – 560001", mapUrl: "https://maps.google.com/?q=Whitefield+Main+Road+Mahadevapura+Bangalore", image: "/images/offices/bangalore_city.webp" },
  { region: "INDIA" as const, city: "Hyderabad", state: "Telangana, INDIA", address: "6th Floor, N Heights, Plot No. 38, Phase 2 Hitec City, Siddiq Nagar, Hyderabad, Telangana – 500081", mapUrl: "https://maps.google.com/?q=N+Heights+Hitec+City+Hyderabad", image: "/images/offices/hyderabad_city.webp" },
  { region: "INDIA" as const, city: "Gurugram", state: "Haryana, INDIA", address: "7th Floor, Gate No. 03 & 04, Ambience Island, NH 48, Gurugram, Haryana – 122002", mapUrl: "https://maps.google.com/?q=Ambience+Island+NH48+Gurugram", image: "/images/offices/gurugram_city.webp" },
  { region: "INDIA" as const, city: "Udaipur", state: "Rajasthan, INDIA", address: "F-18 Subcity Center, Opp. Income Tax Office, Udaipur, Rajasthan – 313001", mapUrl: "https://maps.google.com/?q=Subcity+Center+Udaipur+Rajasthan", image: "/images/offices/udaipur_city.webp" },
  { region: "USA" as const, city: "Fort Myers", state: "Florida, USA", address: "6421-1 Metro Plantation Road, Fort Myers, Florida – 33966", mapUrl: "https://maps.google.com/?q=6421+Metro+Plantation+Road+Fort+Myers+FL", image: "/images/offices/florida_city.webp" },
  { region: "UK" as const, city: "St Austell", state: "Cornwall, UK", address: "The Old Dairy, Drummers Hill, St Austell, Cornwall – PL26 8XR", mapUrl: "https://maps.google.com/?q=Drummers+Hill+St+Austell+Cornwall", image: "/images/offices/uk_city.webp" },
];

const tabs: { value: Region; label: string }[] = [
  { value: "All", label: "Global Offices" },
  { value: "INDIA", label: "INDIA" },
  { value: "USA", label: "USA" },
  { value: "UK", label: "UK" },
];

export default function OdooContactLocations() {
  const [region, setRegion] = useState<Region>("All");
  const visibleLocations = locations.filter((location) => region === "All" || location.region === region);

  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 text-center sm:mb-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-4 py-2 shadow-sm">
            <Globe2 className="h-4 w-4 text-[#714b67]" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#714b67]">Our Global Presence</span>
          </div>
          <h2 className="mb-3 text-3xl font-medium tracking-tight text-gray-900 sm:text-5xl">
            We&apos;re Where <span className="bg-gradient-to-r from-[#714b67] to-[#a2678f] bg-clip-text text-transparent">Innovation Happens</span>
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-500 sm:text-lg">With offices across India, the USA, and the UK, our Odoo team is always just a conversation away.</p>
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-center gap-2 sm:mb-10 sm:gap-3">
          {tabs.map((tab) => (
            <button key={tab.value} type="button" onClick={() => setRegion(tab.value)} className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition sm:px-5 sm:py-2.5 ${region === tab.value ? "border-transparent bg-gradient-to-r from-[#4a2944] to-[#714b67] text-white shadow-md shadow-[#714b67]/25" : "border-gray-200 bg-white text-gray-600 hover:border-violet-300 hover:bg-violet-50 hover:text-[#714b67]"}`}>
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleLocations.map((location) => (
            <article key={location.city} className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:border-violet-200 hover:shadow-lg">
              <div className="relative h-40 w-full shrink-0 overflow-hidden bg-slate-100">
                <Image src={location.image} alt={`${location.city} office`} fill loading="lazy" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-gray-800 shadow-sm">{location.region}</span>
              </div>
              <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <div><h3 className="text-base font-semibold text-gray-900">{location.city}</h3><p className="mt-0.5 text-xs font-semibold text-[#714b67]">{location.state}</p></div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-100 bg-violet-50"><Building2 className="h-4 w-4 text-[#714b67]" /></div>
                </div>
                <div className="h-px bg-gray-100" />
                <div className="flex flex-1 items-start gap-2.5">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-violet-100 bg-violet-50"><MapPin className="h-3 w-3 text-[#714b67]" /></div>
                  <a href={location.mapUrl} target="_blank" rel="noopener noreferrer" className="text-xs leading-relaxed text-gray-600 transition hover:text-[#714b67] hover:underline sm:text-sm">{location.address}</a>
                </div>
                <a href={location.mapUrl} target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#4a2944] to-[#714b67] px-4 py-2.5 text-xs font-semibold text-white transition hover:shadow-md sm:text-sm">Locate Our Office <ArrowRight className="h-3.5 w-3.5" /></a>
              </div>
            </article>
          ))}
        </div>

        <div className="relative mt-12 overflow-hidden rounded-3xl border border-gray-800 px-6 py-8 text-left sm:mt-14 sm:px-12 sm:py-10">
          <Image src="/images/office/building.webp" alt="AGSuite office building" fill loading="lazy" sizes="(max-width: 1024px) 100vw, 80vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-[#24121f]/90 to-[#4a2944]/90" />
          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h3 className="text-xl font-medium leading-tight text-white sm:text-2xl lg:text-3xl">Ready to connect your business with <span className="font-bold text-violet-200">Odoo?</span></h3>
              <a href="mailto:contact@agsuitetech.com" className="mt-4 flex items-center gap-2.5 text-white/90 transition hover:text-violet-200"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10"><Mail className="h-3.5 w-3.5" /></span><span className="text-xs font-semibold tracking-wide sm:text-sm">contact@agsuitetech.com</span></a>
            </div>
            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
              <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-gray-900 transition hover:bg-gray-100"><Send className="h-4 w-4" />Contact Us Now</button>
              <Link href="/odoo/free-consultation" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white/60 hover:bg-white/15">Free Consultation <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
