"use client";

import { useEffect, useRef } from "react";
import { site } from "@/data/site";
import { stats } from "@/data/projects";
import { Kinetic, Reveal, SectionLabel } from "../primitives";
import { useReducedMotion } from "@/lib/hooks";

export function Statement() {
  const line = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();

  /* word-by-word brightening as the paragraph crosses the viewport */
  useEffect(() => {
    if (reduced) return;
    const el = line.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
    let raf = 0;

    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = innerHeight;
      const p = (vh * 0.85 - r.top) / (r.height + vh * 0.45);
      words.forEach((w, i) => {
        const local = Math.min(1, Math.max(0, p * words.length - i));
        w.style.opacity = String(0.16 + local * 0.84);
      });
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [reduced]);

  const words = `${site.manifesto[0]} ${site.manifesto[1]}`.split(" ");

  return (
    <section className="relative px-gutter py-24 md:py-36">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-3">
          <SectionLabel index="I">Position</SectionLabel>
          <Reveal delay={120}>
            <p className="t-meta mt-6 max-w-[26ch] text-bone/40">
              Six years, five organisations, one approach: find the system, then let the system do the talking.
            </p>
          </Reveal>
        </div>

        <div className="md:col-span-9">
          <p
            ref={line}
            className="t-serif max-w-[22ch] text-[clamp(2rem,6.4vw,4.75rem)] leading-[1.02] sm:max-w-[18ch]"
          >
            {words.map((w, i) => (
              <span key={i} data-w className="transition-opacity duration-200" style={{ opacity: reduced ? 1 : 0.16 }}>
                {w}{" "}
              </span>
            ))}
          </p>
        </div>
      </div>

      {/* stat band */}
      <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-bone/[.08] bg-bone/[.08] md:mt-28 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 90} className="bg-ink p-6 md:p-8">
            <div className="t-display text-[clamp(2.25rem,5vw,3.75rem)] leading-none">{s.value}</div>
            <div className="mt-3 text-sm text-bone/70">{s.label}</div>
            <div className="t-meta mt-1 text-bone/30">{s.note}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Interlude() {
  return (
    <section className="relative overflow-hidden border-y border-bone/[.08] py-16 md:py-24">
      <div aria-hidden className="absolute inset-0 mesh-glow opacity-40" />
      <div className="relative px-gutter">
        <Kinetic
          as="p"
          text="Systems over one-offs. Hierarchy over decoration. Legible at a thumbnail, flawless at two metres."
          className="t-display-tight mx-auto block max-w-[16ch] text-center text-[clamp(1.75rem,5.2vw,4.25rem)]"
          stagger={34}
        />
      </div>
    </section>
  );
}
