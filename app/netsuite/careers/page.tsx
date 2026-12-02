"use client";

import React, { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useSpring,
  useTransform
} from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Briefcase,
  MapPin,
  Search,
  ArrowRight,
  Filter,
  ChevronRight,
  Target,
  Users,
  Rocket,
  Globe
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import {
  careerLocations as locations,
  careerTypes as jobTypes,
  netsuiteCareerOpenings as jobs,
} from "@/app/data/careerOpenings";

function Counter({ value }: { value: number }) {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.1 });
  const spring = useSpring(0, { mass: 0.8, stiffness: 75, damping: 15 });
  const display = useTransform(spring, (current: number) => Math.round(current));
  useEffect(() => {
    spring.set(inView ? value : 0);
  }, [inView, spring, value]);
  return (
    <span ref={ref}>
      <motion.span>{display}</motion.span>
    </span>
  );
}

export default function CareersPage() {
  const [type, setType] = useState('all');
  const [location, setLocation] = useState('all');
  const [highlightForm, setHighlightForm] = useState(false);

  const filteredJobs = jobs.filter(
    (job) =>
      (type === 'all' || job.type === type) &&
      (location === 'all' || job.location === location)
  );

  const { ref: statsRef } = useInView({ triggerOnce: false, threshold: 0.2 });

  const stats = [
    { label: "Global Professionals", value: 150, suffix: "+", icon: Users },
    { label: "Countries Presence", value: 10, suffix: "+", icon: Globe },
    { label: "Projects Delivered", value: 500, suffix: "+", icon: Target },
    { label: "Annual Growth", value: 35, suffix: "%", icon: Rocket },
  ];

  return (
    <div className="min-h-screen bg-white selection:bg-blue-900 selection:text-white">

      {/* ── Hero — matches digital-transformation service page exactly ─────── */}
      <section className="relative min-h-screen overflow-hidden flex flex-col">

        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/people/global.webp"
            alt="Careers Background"
            fill
            className="object-cover object-center"
            priority
           sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
        </div>

        <div className="relative z-10 flex-1 flex flex-col justify-between max-w-7xl mx-auto px-4 sm:px-6 w-full pt-[120px] sm:pt-[136px] pb-8 sm:pb-10">

          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="absolute top-[88px] sm:top-24 left-4 sm:left-6 flex items-center gap-2 text-sm font-medium z-20"
            aria-label="Breadcrumb"
          >
            <Link href="/netsuite" className="text-blue-300 hover:text-white transition-colors duration-200">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/30" />
            <Link href="/netsuite/contact" className="text-blue-300 hover:text-white transition-colors">Contact</Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/30" />
            <span className="text-white/80">Careers</span>
          </motion.nav>

          {/* Main grid — exact same layout as service hero */}
          <div
            className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-center mb-6 lg:mb-8"
            style={{ minHeight: "calc(100vh - 150px)" }}
          >
            {/* LEFT */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* H1 — exact same sizes as digital-transformation: 3xl → 4xl → 5xl */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-3xl sm:text-4xl md:text-5xl font-medium mb-4 sm:mb-5 leading-[1.15] tracking-tight"
              >
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-blue-400">
                  Build Your Career with AGSuite Technologies
                </span>
              </motion.h1>

              {/* Blue accent line */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "80px" }}
                transition={{ delay: 0.45, duration: 0.6 }}
                className="h-[3px] bg-gradient-to-r from-blue-500 to-blue-300 mb-5 sm:mb-6 rounded-full"
              />

              {/* Paragraph — same text-base sm:text-lg as service hero */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="text-base sm:text-lg text-gray-300 font-medium leading-relaxed max-w-xl mb-8 sm:mb-10"
              >
                Be part of a global collective of thinkers, builders, and problem solvers. At AGSuite, we don't just fill roles — we escalate careers through mission-critical NetSuite projects and a culture of radical excellence.
              </motion.p>

              {/* CTA button — same style as service hero */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <a
                  href="#open-positions"
                  className="group inline-flex items-center gap-3 px-7 py-3.5 sm:px-9 sm:py-4 text-sm sm:text-base font-medium rounded-full bg-white text-gray-900 hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
                >
                  Explore Open Roles
                  <motion.span
                    animate={{ x: [0, 6, 0] }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                    className="flex items-center"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </motion.span>
                </a>
              </motion.div>
            </motion.div>

            {/* RIGHT — exact service-hero: w-[88%] ml-auto, height 390, rounded-2xl, 2 floating cards */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.0, delay: 0.4 }}
              className="relative hidden lg:flex items-center justify-center"
              style={{ minHeight: 460 }}
            >
              <div className="relative w-[88%] ml-auto">

                {/* Main image — 390px height, rounded-2xl */}
                <div
                  className="relative w-full rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/50"
                  style={{ height: 390 }}
                >
                  <Image
                    src="/images/contact/carrer.webp"
                    alt="Life at AGSuite"
                    fill
                    className="object-cover object-center"
                    priority
                   sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                </div>

                {/* Bottom floating card — same as service page */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1, duration: 0.6, ease: "easeOut" }}
                  className="absolute -bottom-8 left-4 right-4 bg-white rounded-xl px-4 py-3.5 shadow-xl flex items-center gap-3 z-10"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "linear-gradient(135deg, #0a1f5c, #1d4ed8)" }}
                  >
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-900 text-sm font-bold leading-tight">
                      Join a growing global team
                    </p>
                    <p className="text-gray-500 text-xs mt-0.5 leading-snug">
                      150+ professionals · 10+ countries · 500+ projects delivered
                    </p>
                  </div>
                </motion.div>

                {/* Top-left floating card — same as service page */}
                <motion.div
                  initial={{ opacity: 0, x: -20, y: -10 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.6, ease: "easeOut" }}
                  className="absolute -top-5 -left-10 flex items-center gap-3.5 bg-white rounded-2xl px-4 py-3 shadow-2xl border border-gray-100"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "linear-gradient(135deg, #0a1f5c 0%, #1d4ed8 100%)" }}
                  >
                    <Briefcase className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-900 text-[13px] font-bold leading-tight whitespace-nowrap">
                      AGSuite Careers
                    </p>
                    <p className="text-gray-400 text-[11px] mt-0.5 whitespace-nowrap">
                      NetSuite · ERP · CRM · Cloud · Integration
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
                    <span className="text-blue-400 text-2xl sm:text-3xl md:text-4xl">{stat.suffix}</span>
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

      {/* ── Open Positions ─────────────────────────────────────────────────── */}
      <section id="open-positions" className="pt-16 pb-32 relative overflow-hidden bg-white scroll-mt-20">

        {/* Dashed Grid Background */}
        <div
          className="absolute inset-0 z-0 pointer-events-none opacity-40"
          style={{
            backgroundImage: `
              linear-gradient(to right, #c0d1f9ff 1px, transparent 1px),
              linear-gradient(to bottom, #94b3fbff 1px, transparent 1px)
            `,
            backgroundSize: "20px 20px",
            backgroundPosition: "0 0, 0 0",
            maskImage: `
              repeating-linear-gradient(
                to right,
                black 0px,
                black 3px,
                transparent 3px,
                transparent 8px
              ),
              repeating-linear-gradient(
                to bottom,
                black 0px,
                black 3px,
                transparent 3px,
                transparent 8px
              )
            `,
            WebkitMaskImage: `
              repeating-linear-gradient(
                to right,
                black 0px,
                black 3px,
                transparent 3px,
                transparent 8px
              ),
              repeating-linear-gradient(
                to bottom,
                black 0px,
                black 3px,
                transparent 3px,
                transparent 8px
              )
            `,
            maskComposite: "intersect",
            WebkitMaskComposite: "source-in",
          }}
        />

        {/* Tricolor Ambient Gradient Blobs */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-green-100/30 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 w-[600px] h-[400px] bg-blue-100/40 rounded-full blur-[130px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-red-100/20 rounded-full blur-[120px] translate-y-1/2 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6">

          {/* Section Header — matches Global Offices style */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-14"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-5">
              <Briefcase className="w-4 h-4 text-blue-600" />
              <span className="text-blue-700 text-xs font-medium tracking-widest uppercase">Explore Roles</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-medium text-gray-900 mb-4 tracking-tight">
              Open{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                Positions
              </span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
              Find your perfect role and join our global team of experts.
            </p>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-20">

            {/* LEFT: Position List */}
            <div className="flex-1">

              {/* Filters */}
              <div className="grid sm:grid-cols-2 gap-6 mb-12">
                <div className="relative group">
                  <Filter className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 group-focus-within:text-blue-500 transition-colors" />
                  <label htmlFor="netsuite-career-type" className="sr-only">Filter openings by job type</label>
                  <select
                    id="netsuite-career-type"
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full pl-12 pr-10 py-4 bg-white border border-gray-100 rounded-3xl appearance-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-medium text-gray-700 cursor-pointer shadow-sm shadow-blue-900/5"
                  >
                    {jobTypes.map((jt) => (
                      <option key={jt.value} value={jt.value}>{jt.label}</option>
                    ))}
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <ArrowRight className="w-4 h-4 rotate-90" />
                  </div>
                </div>
                <div className="relative group">
                  <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 group-focus-within:text-blue-500 transition-colors" />
                  <label htmlFor="netsuite-career-location" className="sr-only">Filter openings by location</label>
                  <select
                    id="netsuite-career-location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full pl-12 pr-10 py-4 bg-white border border-gray-100 rounded-3xl appearance-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-medium text-gray-700 cursor-pointer shadow-sm shadow-blue-900/5"
                  >
                    {locations.map((loc) => (
                      <option key={loc.value} value={loc.value}>{loc.label}</option>
                    ))}
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <ArrowRight className="w-4 h-4 rotate-90" />
                  </div>
                </div>
              </div>

              {/* Quick filters keep the dropdowns available while making the two
                  primary opening types immediately accessible. */}
              <div className="grid sm:grid-cols-2 gap-4 -mt-6 mb-12" aria-label="Quick opening filters">
                <button
                  type="button"
                  onClick={() => {
                    setType('full-time');
                    setLocation('all');
                  }}
                  aria-pressed={type === 'full-time'}
                  className={`group text-left rounded-3xl border p-5 transition-all duration-300 ${type === 'full-time' ? 'border-blue-400 bg-blue-50 shadow-lg shadow-blue-900/10 ring-2 ring-blue-100' : 'border-blue-100 bg-white hover:border-blue-300 hover:bg-blue-50/60 hover:shadow-md'}`}
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0a1f5c] to-blue-600 text-white shadow-md">
                      <Briefcase size={21} />
                    </span>
                    <span>
                      <span className="block text-base font-bold text-[#0a1f5c]">NetSuite Jobs</span>
                      <span className="mt-0.5 block text-xs font-medium text-gray-500">View {jobs.filter((job) => job.type === 'full-time').length} full-time openings</span>
                    </span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setType('internship');
                    setLocation('pune');
                  }}
                  aria-pressed={type === 'internship'}
                  className={`group text-left rounded-3xl border p-5 transition-all duration-300 ${type === 'internship' ? 'border-orange-400 bg-orange-50 shadow-lg shadow-orange-900/10 ring-2 ring-orange-100' : 'border-orange-100 bg-gradient-to-br from-orange-50/70 to-red-50/50 hover:border-orange-300 hover:shadow-md'}`}
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 text-white shadow-md">
                      <Rocket size={21} />
                    </span>
                    <span>
                      <span className="block text-base font-bold text-orange-950">Internship Opportunities</span>
                      <span className="mt-0.5 block text-xs font-medium text-orange-800/70">View {jobs.filter((job) => job.type === 'internship').length} internships in Pune</span>
                    </span>
                  </div>
                </button>
              </div>

              {/* Job Cards */}
              <div className="space-y-6">
                <AnimatePresence mode="popLayout">
                  {filteredJobs.length > 0 ? (
                    filteredJobs.map((job, idx) => (
                      <React.Fragment key={job.title}>
                      <motion.div
                        layout
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3, delay: idx * 0.05 }}
                        className={`group relative z-10 hover:z-50 p-6 sm:p-8 rounded-[2rem] border shadow-[0_8px_32px_rgba(0,13,46,0.10)] transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-8 ${job.type === 'internship' ? 'bg-gradient-to-br from-orange-50 via-white to-red-50/70 border-orange-100 hover:border-orange-300 hover:shadow-[0_16px_48px_rgba(194,65,12,0.16)]' : 'bg-gradient-to-br from-white via-blue-50/60 to-indigo-50/40 border-white/90 hover:shadow-[0_16px_48px_rgba(0,13,46,0.18)] hover:border-blue-200'}`}
                      >
                        <div className="flex items-center gap-6 relative z-10">
                          <div
                            className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 text-blue-300 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg"
                            style={{ background: job.type === 'internship' ? "linear-gradient(135deg, #f97316, #dc2626)" : "linear-gradient(135deg, #0a1f5c, #1d4ed8)" }}
                          >
                            <Briefcase size={24} />
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-[#0a1f5c] group-hover:text-blue-700 transition-colors tracking-tight uppercase leading-tight">
                              {job.title}
                            </h3>
                            <div className="flex items-center gap-5 mt-2 text-sm font-semibold">
                              <span className="flex items-center gap-1.5 text-[#0a1f5c]">
                                <MapPin size={14} className="text-blue-500" /> {job.locationName}
                              </span>
                              <span className="w-1.5 h-1.5 rounded-full bg-blue-300" />
                              <span className="capitalize text-[#0a1f5c] font-bold">{job.type.replace('-', ' ')}</span>
                            </div>
                            {job.type === 'internship' && (
                              <div className="mt-2">
                                <p className="text-sm text-gray-600 leading-relaxed">Eligibility: {job.experience}</p>
                                <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] font-semibold">
                                  {job.duration && <span className="rounded-lg border border-orange-200 bg-white/80 px-2 py-1 text-orange-800">Duration: {job.duration}</span>}
                                  {job.opportunity && <span className="rounded-lg border border-red-200 bg-white/80 px-2 py-1 text-red-800">{job.opportunity}</span>}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className={`absolute z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 shadow-2xl left-0 top-full mt-2 w-full translate-y-4 group-hover:translate-y-0 ${idx === filteredJobs.length - 1 ? 'lg:left-full lg:top-0 lg:ml-3 lg:mt-0 lg:w-[420px] lg:translate-x-4 lg:translate-y-0 lg:group-hover:translate-x-0' : ''}`}>
                          <div className="bg-white rounded-3xl border border-blue-100 p-6 relative overflow-hidden shadow-2xl ring-1 ring-black/5">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
                            <div className="absolute -top-2 left-10 w-4 h-4 bg-white border-t border-l border-blue-100 rotate-45" />
                            <h4 className="text-[#0a1f5c] font-bold text-xl mb-3 pr-4 tracking-tight">{job.title}</h4>
                            <div className="flex flex-wrap items-center gap-2 mb-4">
                              <span className="px-3 py-1.5 bg-blue-50 text-blue-700 text-xs font-bold rounded-xl border border-blue-100">{job.type === 'internship' ? 'Eligibility' : 'Exp'}: {job.experience}</span>
                              <span className="px-3 py-1.5 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-xl border border-indigo-100 capitalize">{job.type.replace('-', ' ')}</span>
                              <span className="px-3 py-1.5 bg-orange-50 text-orange-700 text-xs font-bold rounded-xl border border-orange-100">{job.locationName}</span>
                              {job.duration && <span className="px-3 py-1.5 bg-green-50 text-green-700 text-xs font-bold rounded-xl border border-green-100">{job.duration}</span>}
                            </div>
                            <p className="text-gray-600 text-sm leading-relaxed mb-6 font-medium">
                              {job.description}
                            </p>
                            <button
                              onClick={() => {
                                document.getElementById('open-positions')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                setHighlightForm(true);
                                setTimeout(() => setHighlightForm(false), 2000);
                              }}
                              className="w-full py-3.5 rounded-2xl text-white font-bold text-sm shadow-xl shadow-blue-500/30 flex items-center justify-center gap-2 hover:bg-blue-600 transition-all hover:scale-[1.02]"
                              style={{ background: "linear-gradient(135deg, #0a1f5c, #1d4ed8)" }}
                            >
                              Apply For This Role <ArrowRight size={16} />
                            </button>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            document.getElementById('open-positions')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            setHighlightForm(true);
                            setTimeout(() => setHighlightForm(false), 2000);
                          }}
                          className="sm:w-auto w-full px-8 py-4 rounded-2xl text-white font-bold text-sm hover:shadow-xl hover:shadow-blue-500/30 transition-all flex items-center justify-center gap-2 group-hover:translate-x-1 relative z-10"
                          style={{ background: "linear-gradient(135deg, #0a1f5c, #1d4ed8)" }}
                          onMouseEnter={(e) => {
                            (e.currentTarget as HTMLButtonElement).style.background = "linear-gradient(135deg, #1d4ed8, #3b82f6)";
                          }}
                          onMouseLeave={(e) => {
                            (e.currentTarget as HTMLButtonElement).style.background = "linear-gradient(135deg, #0a1f5c, #1d4ed8)";
                          }}
                        >
                          Apply Now <ArrowRight size={18} />
                        </button>
                      </motion.div>
                      </React.Fragment>
                    ))
                  ) : (
                    <div className="py-24 text-center bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
                      <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center mx-auto mb-6 border border-gray-100 text-gray-300 shadow-sm">
                        <Search size={32} />
                      </div>
                      <p className="text-gray-500 font-bold text-xl">No positions found matching your criteria.</p>
                      <p className="text-gray-400 text-sm mt-2">Try adjusting your filters or search terms.</p>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* RIGHT: Form Sticky */}
            <div id="apply-form" className="w-full lg:w-[550px] xl:w-[600px] shrink-0 scroll-mt-36">
              <div className="sticky top-32">
              <div className={`bg-white rounded-3xl overflow-hidden transition-all duration-500 ${highlightForm ? 'border-2 border-green-500 shadow-[0_0_40px_rgba(34,197,94,0.4)]' : 'border border-gray-100 shadow-[0_32px_80px_-15px_rgba(0,0,0,0.1)]'}`}>
                  <iframe
                    title="AGSuite NetSuite Application Form"
                    frameBorder={0}
                    style={{ height: '650px', width: '100%', border: 'none' }}
                    className="w-full rounded-3xl"
                    src="https://agsuitetech.zohorecruit.in/forms/58f06577622ce45d508407aae11148ceb8899baae51685ee90b1efbe959f4f75"
                    allow="fullscreen"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
