"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import { tools } from "@/data/site";
import { Reveal, Section, Shot } from "../primitives";

const capabilities = [
  { title: "Brand & Event Identity", tags: ["Logotype", "Systems", "Rollout"], accent: "var(--color-gold)" },
  { title: "Social & Campaign", tags: ["Carousels", "Threads", "Templates"], accent: "var(--color-vermillion)" },
  { title: "Publication & Print", tags: ["Covers", "Spreads", "Large format"], accent: "var(--color-flame)" },
  { title: "Corporate Comms", tags: ["Profiles", "Stationery", "Decks"], accent: "var(--color-sand)" },
];

export function Craft() {
  return (
    <Section index="04" label="Capabilities">
      <ul className="grid gap-px overflow-hidden rounded-sm bg-bone/10 md:grid-cols-2">
        {capabilities.map((c, i) => (
          <Reveal key={c.title} delay={i * 70} className="bg-ink p-6 md:p-9">
            <span className="t-label" style={{ color: c.accent }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="t-display-tight mt-4 text-[clamp(1.35rem,3.4vw,2.1rem)]">{c.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {c.tags.map((t) => (
                <li
                  key={t}
                  className="t-meta shrink-0 whitespace-nowrap rounded-full border border-bone/15 px-3 py-1 text-bone/55"
                >
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>

      <div className="mt-10 flex flex-wrap items-center gap-2">
        <span className="t-label mr-2 text-bone/35">Tools</span>
        {tools.map((t) => (
          <span
            key={t.name}
            className="t-meta shrink-0 whitespace-nowrap rounded-full border border-bone/15 px-3 py-1.5 text-bone/55"
          >
            {t.name}
          </span>
        ))}
      </div>
    </Section>
  );
}

/* ── Interactive palette, sampled from the real artwork ──────── */

export function Palette() {
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const p = projects[active];

  const copy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
      setTimeout(() => setCopied(null), 1400);
    } catch {
      setCopied(null);
    }
  };

  return (
    <Section index="05" label="Colour" tone="raised">
      <div className="grid gap-6 md:grid-cols-12 md:items-end">
        <h2 className="t-display max-w-[11ch] text-[clamp(1.85rem,6vw,4rem)] md:col-span-7">Lifted from the work</h2>
        <p className="t-meta text-bone/40 md:col-span-5 md:text-right">Pick a project. Tap a colour to copy it.</p>
      </div>

      {/* project chooser */}
      <div className="mt-8 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <ul className="flex min-w-max gap-2 pr-6">
          {projects.map((proj, i) => (
            <li key={proj.slug} className="shrink-0">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={active === i}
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

      {/* swatches expand as you move across them */}
      <div className="mt-8 flex h-56 gap-1.5 md:h-80" onMouseLeave={() => setHover(null)}>
        {p.palette.map((c, i) => {
          const isOpen = hover === i;
          return (
            <button
              key={c.hex + i}
              type="button"
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onClick={() => copy(c.hex.toUpperCase())}
              aria-label={`Copy ${c.name}, ${c.hex}`}
              className="group relative overflow-hidden rounded-sm transition-[flex-grow] duration-700 ease-[cubic-bezier(.16,1,.3,1)]"
              style={{ background: c.hex, flexGrow: isOpen ? 2.6 : 1, flexBasis: 0 }}
            >
              <span
                className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-0.5 p-3 text-left transition-opacity duration-300 md:p-4"
                style={{ color: readable(c.hex), opacity: hover === null || isOpen ? 1 : 0.3 }}
              >
                <span className="t-label">{copied === c.hex.toUpperCase() ? "Copied" : c.hex.toUpperCase()}</span>
                <span className="t-meta hidden opacity-70 sm:block">{c.name}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* and the work those colours came from */}
      <div className="mt-6 grid grid-cols-3 gap-1.5 md:grid-cols-6">
        {p.images.slice(0, 6).map((img) => (
          <Shot key={img.src} src={img.thumb} lqip={img.lqip} alt="" ratio={1} className="rounded-sm bg-ink-2" />
        ))}
      </div>
    </Section>
  );
}

function readable(hex: string) {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? "#0a0705" : "#f4efe4";
}
