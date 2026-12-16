"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Quote } from "lucide-react";
import { redGradient } from "./buttonStyles";

const control = `${redGradient} grid size-10 place-items-center rounded-full text-white shadow-sm hover:brightness-90 focus-visible:outline-red-600`;

export default function ClientCarousel({ testimonials }: { testimonials: string[][] }) {
  const track = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [reading, setReading] = useState(false);
  const [visible, setVisible] = useState(false);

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
    const row = track.current;
    if (!row || paused || reading || !visible) return;

    // The second copy keeps the seam invisible. Accumulate fractional pixels
    // so a slow marquee also moves smoothly on high-refresh-rate screens.
    let position = row.scrollLeft;
    let previous = performance.now();
    let frame: number;
    function advance(now: number) {
      if (!row) return;
      const distance = Math.min(now - previous, 64) * 0.022;
      previous = now;
      position = (position + distance) % (row.scrollWidth / 2);
      row.scrollLeft = position;
      frame = requestAnimationFrame(advance);
    }
    frame = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(frame);
  }, [paused, reading, visible]);

  function step(direction: number) {
    const row = track.current;
    if (!row) return;
    setPaused(true);
    const loop = row.scrollWidth / 2;
    const width = loop / testimonials.length;
    const next = Math.round(row.scrollLeft / width) + direction;
    row.scrollLeft = (next * width + loop) % loop;
  }

  return (
    <section aria-labelledby="reviews-heading" className="relative isolate overflow-hidden bg-slate-50 px-5 py-12 lg:px-14 lg:py-16">
      <div aria-hidden="true" className="absolute inset-x-[5%] top-20 -z-10 h-64 rounded-3xl bg-gradient-to-r from-red-500 via-yellow-400 to-red-600 opacity-15 blur-3xl" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-tr from-indigo-400/10 via-transparent to-blue-400/10" />
      <div className="mx-auto max-w-[1232px]">
        <h2 id="reviews-heading" className="mb-6 bg-gradient-to-r from-gray-900 to-indigo-500 bg-clip-text text-center text-3xl font-medium tracking-tight text-transparent md:text-4xl lg:text-5xl">
          What Our Clients Say
        </h2>
        <div
          ref={track}
          id="client-reviews"
          role="group"
          aria-label="Client reviews"
          tabIndex={0}
          onPointerEnter={(event) => { if (event.pointerType === "mouse") setReading(true); }}
          onPointerLeave={() => setReading(false)}
          onFocus={() => setPaused(true)}
          onTouchStart={() => setPaused(true)}
          onWheel={(event) => { if (event.deltaX) setPaused(true); }}
          className={`flex overflow-x-auto overscroll-x-contain py-3 [container-type:inline-size] [scrollbar-width:none] ${paused ? "snap-x snap-mandatory" : ""}`}
        >
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-5 pr-5">
              {testimonials.map(([name, role, quote]) => (
                <figure key={name} className="flex w-[min(100cqi,28rem)] shrink-0 snap-start flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-900/5 sm:p-7">
                  <Quote aria-hidden="true" className="mb-4 text-indigo-400" size={26} />
                  <blockquote className="mb-6 leading-relaxed text-slate-700">&ldquo;{quote}&rdquo;</blockquote>
                  <figcaption className="mt-auto border-t border-slate-200 pt-4">
                    <p className="text-lg font-semibold text-[#102640]">{name}</p>
                    <p className="mt-0.5 text-sm text-slate-600">{role}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-center gap-3">
          <button type="button" aria-label="Previous review" className={control} onClick={() => step(-1)}>
            <ChevronLeft size={20} />
          </button>
          <button type="button" aria-label={paused ? "Play reviews" : "Pause reviews"} className={control} onClick={() => setPaused(!paused)}>
            {paused ? <Play size={17} /> : <Pause size={17} />}
          </button>
          <button type="button" aria-label="Next review" className={control} onClick={() => step(1)}>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
