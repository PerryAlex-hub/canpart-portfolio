"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import { tools } from "@/data/site";
import { Reveal, SectionLabel, Shot } from "../primitives";

const capabilities = [
  {
    title: "Brand & Event Identity",
    body: "Logotypes, systems and the rules that keep them honest across every surface a brand actually lives on.",
    tags: ["Logotype", "Systems", "Guidelines", "Rollout"],
    accent: "var(--color-cyan)",
  },
  {
    title: "Social & Campaign Design",
    body: "Template systems a small team can run weekly — carousels, threads, announcements, countdowns.",
    tags: ["Carousels", "Threads", "Templates", "Motion-ready"],
    accent: "var(--color-emerald)",
  },
  {
    title: "Publication & Print",
    body: "Covers, spreads, certificates and large-format work, built to bleed, fold and trim without surprises.",
    tags: ["Covers", "Spreads", "Certificates", "Large format"],
    accent: "var(--color-vermillion)",
  },
  {
    title: "Corporate Communication",
    body: "Company profiles, stationery and the quiet material that decides whether a business reads as serious.",
    tags: ["Profiles", "Stationery", "Decks", "Reports"],
    accent: "var(--color-amber)",
  },
];

export function Craft() {
  const [open, setOpen] = useState(0);

  return (
    <section className="relative border-t border-bone/[.08] px-gutter py-24 md:py-32">
      <div className="grid gap-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionLabel index="V">Capabilities</SectionLabel>
          <Reveal delay={100}>
            <h2 className="t-display mt-5 text-[clamp(2rem,6vw,4rem)] leading-[0.88]">
              What I
              <br />
              actually do
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-6 max-w-[34ch] text-bone/55">
              Four lanes, one method. Understand the message, find the constraint, build the system, then make it
              beautiful — in that order.
            </p>
          </Reveal>

          <Reveal delay={260} className="mt-10">
            <p className="t-label mb-4 text-bone/35">Toolkit</p>
            <ul className="flex flex-wrap gap-2">
              {tools.map((t) => (
                <li
                  key={t.name}
                  title={t.note}
                  className="rounded-full border border-bone/15 px-3.5 py-1.5 t-meta text-bone/60 transition-colors hover:border-cyan/50 hover:text-bone"
                >
                  {t.name}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* accordion */}
        <div className="md:col-span-8">
          <ul className="border-t border-bone/[.1]">
            {capabilities.map((c, i) => {
              const isOpen = open === i;
              return (
                <li key={c.title} className="border-b border-bone/[.1]">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center gap-5 py-6 text-left md:py-7"
                  >
                    <span className="t-label w-8 shrink-0 text-bone/30">{String(i + 1).padStart(2, "0")}</span>
                    <span
                      className="t-display-tight flex-1 text-[clamp(1.25rem,3.6vw,2.4rem)] leading-tight transition-colors duration-500"
                      style={{ color: isOpen ? c.accent : undefined }}
                    >
                      {c.title}
                    </span>
                    <span
                      aria-hidden
                      className="relative block h-3 w-3 shrink-0 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
                      style={{ transform: isOpen ? "rotate(135deg)" : "none", color: isOpen ? c.accent : undefined }}
                    >
                      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
                      <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-current" />
                    </span>
                  </button>

                  <div
                    className="grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(.16,1,.3,1)]"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-8 pl-[3.25rem] pr-2">
                        <p className="max-w-[52ch] text-bone/65">{c.body}</p>
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {c.tags.map((t) => (
                            <li
                              key={t}
                              className="t-meta rounded-sm px-2.5 py-1"
                              style={{ background: `${c.accent}1a`, color: c.accent }}
                            >
                              {t}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ── Palette, sampled from the real artwork ─────────────────── */

export function Palette() {
  const [active, setActive] = useState(0);
  const p = projects[active];

  return (
    <section className="relative overflow-hidden border-t border-bone/[.08] py-24 md:py-32">
      <div className="px-gutter">
        <div className="grid gap-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <SectionLabel index="VI">Colour</SectionLabel>
            <Reveal delay={100}>
              <h2 className="t-display mt-5 text-[clamp(2rem,6vw,4rem)] leading-[0.88]">
                Palettes,
                <br />
                not preferences
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160} className="md:col-span-6">
            <p className="max-w-[44ch] text-bone/55">
              Every palette below is lifted straight from the work itself. Pick a project to see the exact range it was
              built on — and how the same discipline reads completely differently depending on the brief.
            </p>
          </Reveal>
        </div>
      </div>

      {/* project selector */}
      <div className="mt-12 overflow-x-auto px-gutter [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <ul className="flex min-w-max gap-2">
          {projects.map((proj, i) => (
            <li key={proj.slug}>
              <button
                type="button"
                onClick={() => setActive(i)}
                className="rounded-full border px-4 py-2 t-label transition-all duration-400"
                style={{
                  borderColor: active === i ? proj.accent : "rgba(242,239,231,.14)",
                  color: active === i ? proj.accent : "rgba(242,239,231,.5)",
                  background: active === i ? `${proj.accent}14` : "transparent",
                }}
              >
                {proj.title}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* swatches */}
      <div className="mt-10 grid gap-px bg-bone/[.08] md:grid-cols-5">
        {p.palette.map((c, i) => (
          <div
            key={c.hex + i}
            className="group relative flex h-36 flex-col justify-end overflow-hidden p-4 transition-[height] duration-700 md:h-56"
            style={{ background: c.hex }}
          >
            <div
              aria-hidden
              className="absolute inset-0 origin-bottom scale-y-0 bg-ink/80 transition-transform duration-600 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-y-100"
            />
            <div className="relative">
              <p
                className="t-label"
                style={{ color: isLight(c.hex) ? "#04060c" : "#f2efe7", mixBlendMode: "normal" }}
              >
                {c.hex.toUpperCase()}
              </p>
              <p
                className="t-meta mt-1 opacity-70"
                style={{ color: isLight(c.hex) ? "#04060c" : "#f2efe7" }}
              >
                {c.name}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* proof strip */}
      <div className="mt-px grid grid-cols-3 gap-px bg-bone/[.08] md:grid-cols-6">
        {p.images.slice(0, 6).map((img) => (
          <Shot key={img.src} src={img.thumb} lqip={img.lqip} alt="" ratio={1} className="bg-ink" />
        ))}
      </div>
    </section>
  );
}

function isLight(hex: string) {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 150;
}
