"use client";

import { site } from "@/data/site";
import { stats } from "@/data/projects";
import { Kinetic, Reveal } from "../primitives";

export function Statement() {
  return (
    <section className="relative px-gutter py-20 md:py-28">
      <Kinetic
        as="p"
        text={site.manifesto[0]}
        className="t-serif block max-w-[16ch] text-[clamp(2rem,7vw,5rem)] leading-[1.02]"
        stagger={38}
      />

      <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-bone/10 pt-10 md:mt-20 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 80}>
            <div className="t-display text-[clamp(2rem,5vw,3.5rem)] leading-none text-gold">{s.value}</div>
            <div className="mt-2 text-sm text-bone/60">{s.label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
