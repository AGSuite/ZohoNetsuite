"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Quote } from "lucide-react";
import { redGradient } from "./buttonStyles";

const backdrops = [
  ["threeteam", "from-blue-950/95 to-blue-800/60"],
  ["fourteam", "from-indigo-950/95 to-indigo-800/60"],
  ["laptopmen", "from-emerald-950/95 to-emerald-800/60"],
  ["laptopmen2", "from-sky-950/95 to-sky-800/60"],
  ["scaling", "from-indigo-950/95 to-indigo-800/60"],
];

const control = `${redGradient} grid size-11 shrink-0 place-items-center rounded-full text-white shadow-md hover:brightness-90 focus-visible:outline-red-600`;

export default function ClientCarousel({ testimonials }: { testimonials: string[][] }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reading, setReading] = useState(false);
  const [visible, setVisible] = useState(false);
  const count = testimonials.length;

  const goTo = useCallback((index: number) => {
    const row = track.current;
    if (!row) return;
    const next = (index + count) % count;
    row.scrollTo({ left: next * row.clientWidth, behavior: index === next ? "auto" : "instant" });
  }, [count]);

  useEffect(() => {
    const row = track.current;
    if (!row) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(row);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setPaused(motion.matches);
    updateMotion();
    motion.addEventListener("change", updateMotion);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", updateMotion);
    };
  }, []);

  useEffect(() => {
    if (!visible || paused || reading || count < 2) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) goTo(active + 1);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [active, count, goTo, paused, reading, visible]);

  return (
    <section aria-labelledby="reviews-heading" aria-roledescription="carousel" className="relative isolate overflow-hidden bg-slate-50 px-5 py-14 lg:px-14 lg:py-20">
      <div aria-hidden="true" className="absolute inset-x-[5%] top-20 -z-10 h-64 rounded-3xl bg-gradient-to-r from-red-500 via-yellow-400 to-red-600 opacity-15 blur-3xl" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-tr from-indigo-400/10 via-transparent to-blue-400/10" />
      <div className="mx-auto max-w-6xl">
        <h2 id="reviews-heading" className="mb-9 bg-gradient-to-r from-gray-900 to-indigo-500 bg-clip-text text-center text-3xl font-medium tracking-tight text-transparent md:text-4xl lg:text-5xl">
          What Our Clients Say
        </h2>
        <div className="relative md:px-[72px]">
          <div
            ref={track}
            id="client-reviews"
            role="group"
            aria-label="Client reviews"
            tabIndex={0}
            onScroll={(event) => {
              const row = event.currentTarget;
              setActive(Math.round(row.scrollLeft / row.clientWidth));
            }}
            onMouseEnter={() => setReading(true)}
            onMouseLeave={() => setReading(false)}
            onFocus={() => setPaused(true)}
            onTouchStart={() => setPaused(true)}
            className="grid snap-x snap-mandatory auto-cols-[100%] grid-flow-col overflow-x-auto overscroll-x-contain rounded-[2rem] bg-[#f8faff] shadow-xl shadow-slate-900/5 motion-safe:scroll-smooth [scrollbar-width:none]"
          >
            {testimonials.map(([name, role, quote], index) => {
              const [photo, overlay] = backdrops[index % backdrops.length];
              return (
                <article key={name} aria-label={name} className="flex snap-start flex-col md:flex-row">
                  <div className="relative grid min-h-44 items-end p-6 md:min-h-[400px] md:w-2/5 lg:p-9">
                    <Image src={`/images/people/${photo}.webp`} alt="" fill sizes="(max-width: 767px) 100vw, 400px" className="object-cover object-[center_30%] md:object-center" />
                    <div className={`absolute inset-0 bg-gradient-to-t ${overlay}`} />
                    <div className="relative text-white">
                      <h3 className="text-xl font-bold tracking-tight lg:text-2xl">{name}</h3>
                      <p className="mt-1 text-balance text-sm font-medium leading-5 text-white/95 lg:text-base">{role}</p>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center p-6 md:w-3/5 md:p-8 lg:p-12">
                    <Quote aria-hidden="true" className="mb-3 text-indigo-400" size={30} />
                    <blockquote className="font-medium leading-relaxed text-[#333] lg:text-lg lg:leading-relaxed">“{quote}”</blockquote>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="mt-6 flex items-center justify-center gap-1">
            <button type="button" aria-label="Previous review" className={`${control} md:absolute md:left-0 md:top-1/2 md:-translate-y-1/2`} onClick={() => goTo(active - 1)}>
              <ChevronLeft size={20} />
            </button>
            {testimonials.map(([name], index) => (
              <button type="button" key={name} aria-label={`Read review by ${name}`} aria-current={index === active} onClick={() => goTo(index)} className="grid h-11 w-6 place-items-center sm:w-10">
                <span className={`h-2.5 rounded-full ${index === active ? "w-6 " + redGradient : "w-2.5 bg-slate-400"}`} />
              </button>
            ))}
            <button type="button" aria-label="Next review" className={`${control} md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2`} onClick={() => goTo(active + 1)}>
              <ChevronRight size={20} />
            </button>
            <button type="button" aria-label={paused ? "Play reviews" : "Pause reviews"} className={control} onClick={() => setPaused(!paused)}>
              {paused ? <Play size={17} /> : <Pause size={17} />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
