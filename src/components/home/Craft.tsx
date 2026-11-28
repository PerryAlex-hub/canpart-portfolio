"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import { tools } from "@/data/site";
import { Reveal, Shot } from "../primitives";

const capabilities = [
  { title: "Brand & Event Identity", tags: ["Logotype", "Systems", "Rollout"], accent: "var(--color-gold)" },
  { title: "Social & Campaign", tags: ["Carousels", "Threads", "Templates"], accent: "var(--color-vermillion)" },
  { title: "Publication & Print", tags: ["Covers", "Spreads", "Large format"], accent: "var(--color-flame)" },
  { title: "Corporate Comms", tags: ["Profiles", "Stationery", "Decks"], accent: "var(--color-sand)" },
];

export function Craft() {
  return (
    <section className="border-t border-bone/10 px-gutter py-20 md:py-28">
      <p className="t-label mb-10 text-bone/35">What I do</p>

      <ul className="grid gap-px bg-bone/10 md:grid-cols-2">
        {capabilities.map((c, i) => (
          <Reveal key={c.title} delay={i * 70} className="bg-ink p-6 md:p-8">
            <span className="t-label" style={{ color: c.accent }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="t-display-tight mt-4 text-[clamp(1.35rem,3.4vw,2.1rem)]">{c.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {c.tags.map((t) => (
                <li key={t} className="t-meta shrink-0 whitespace-nowrap rounded-full border border-bone/15 px-3 py-1 text-bone/55">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>

      <div className="mt-12 flex flex-wrap items-center gap-2">
        <span className="t-label mr-2 text-bone/35">Tools</span>
        {tools.map((t) => (
          <span key={t.name} className="t-meta shrink-0 whitespace-nowrap rounded-full border border-bone/15 px-3 py-1.5 text-bone/55">
            {t.name}
          </span>
        ))}
      </div>
    </section>
  );
}

/* ── Palette, sampled from the real artwork ─────────────────── */

export function Palette() {
  const [active, setActive] = useState(0);
  const p = projects[active];

  return (
    <section className="border-t border-bone/10 py-20 md:py-28">
      <div className="px-gutter">
        <p className="t-label mb-3 text-bone/35">Colour</p>
        <h2 className="t-display max-w-[12ch] text-[clamp(1.85rem,6vw,4rem)]">Lifted from the work</h2>
      </div>

      <div className="mt-10 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <ul className="flex min-w-max gap-2 px-gutter">
          {projects.map((proj, i) => (
            <li key={proj.slug} className="shrink-0">
              <button
                type="button"
                onClick={() => setActive(i)}
                className="whitespace-nowrap rounded-full border px-4 py-2 t-label transition-all duration-400"
                style={{
                  borderColor: active === i ? proj.accent : "rgba(244,239,228,.14)",
                  color: active === i ? proj.accent : "rgba(244,239,228,.5)",
                  background: active === i ? `${proj.accent}14` : "transparent",
                }}
              >
                {proj.title}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 grid grid-cols-5">
        {p.palette.map((c, i) => (
          <div key={c.hex + i} className="h-24 md:h-40" style={{ background: c.hex }} />
        ))}
      </div>

      <div className="grid grid-cols-3 gap-px bg-bone/10 md:grid-cols-6">
        {p.images.slice(0, 6).map((img) => (
          <Shot key={img.src} src={img.thumb} lqip={img.lqip} alt="" ratio={1} className="bg-ink" />
        ))}
      </div>
    </section>
  );
}
