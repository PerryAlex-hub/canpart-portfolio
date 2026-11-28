"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { projects } from "@/data/projects";
import { useReducedMotion } from "@/lib/hooks";
import { ArrowLabel, Kinetic, Reveal, SectionLabel, Shot } from "./primitives";
import type { RingItem } from "./three/Carousel";

const CarouselCanvas = dynamic(() => import("./three/Carousel").then((m) => m.CarouselCanvas), { ssr: false });

const disciplinesList = ["All", ...Array.from(new Set(projects.map((p) => p.discipline)))];

export function WorkIndex() {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [filter, setFilter] = useState("All");
  const [focused, setFocused] = useState(0);
  const spin = useRef({ angle: 0, velocity: 0, target: null as number | null });

  useEffect(() => setMounted(true), []);

  const items: RingItem[] = useMemo(
    () =>
      projects.map((p) => ({
        url: p.cover.thumb,
        ratio: p.cover.ratio,
        accent: p.accent,
        href: `/work/${p.slug}/`,
        title: p.title,
      })),
    [],
  );

  /* keep the DOM caption in sync with the ring */
  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const tick = () => {
      const step = (Math.PI * 2) / items.length;
      const idx = ((Math.round(-spin.current.angle / step) % items.length) + items.length) % items.length;
      setFocused(idx);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [items.length, reduced]);

  const shown = filter === "All" ? projects : projects.filter((p) => p.discipline === filter);
  const current = projects[focused];

  return (
    <>
      {/* ── Masthead ───────────────────────────────────────────── */}
      <section className="relative px-gutter pb-10 pt-32 md:pt-40">
        <SectionLabel index="Index">All Work</SectionLabel>
        <Kinetic
          as="h1"
          text="The Archive"
          className="t-display mt-6 block text-[clamp(3rem,15vw,11rem)] leading-[0.82]"
        />
        <div className="mt-8 grid gap-6 border-t border-bone/[.08] pt-6 md:grid-cols-12">
          <p className="max-w-[48ch] text-bone/60 md:col-span-6">
            Eight case studies, {projects.reduce((n, p) => n + p.images.length, 0)} pieces. Event identity, brand
            systems, Web3 editorial, publication and print — six years of client work, organised.
          </p>
          <p className="t-meta text-bone/35 md:col-span-6 md:text-right">
            {reduced ? "Browse the grid below." : "Drag the ring. Click a cover to open its case study."}
          </p>
        </div>
      </section>

      {/* ── 3D ring ────────────────────────────────────────────── */}
      {!reduced && (
        <section aria-hidden className="relative h-[62svh] min-h-[400px] w-full md:h-[72svh]">
          <div className="absolute inset-0">{mounted && <CarouselCanvas items={items} spin={spin} />}</div>
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(90% 70% at 50% 50%, transparent 40%, rgba(4,6,12,.6) 80%, rgba(4,6,12,.95) 100%)",
            }}
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-6 flex flex-col items-center gap-2 px-gutter text-center">
            <span
              className="t-label rounded-full border px-3 py-1.5"
              style={{ borderColor: `${current?.accent}55`, color: current?.accent }}
            >
              {current?.index} — {current?.discipline}
            </span>
            <span className="t-display-tight text-[clamp(1.25rem,4vw,2.5rem)]">{current?.title}</span>
          </div>
        </section>
      )}

      {/* ── Filter + grid ──────────────────────────────────────── */}
      <section className="px-gutter py-16 md:py-24">
        <div className="mb-10 flex flex-wrap items-center gap-2 border-b border-bone/[.08] pb-6">
          {disciplinesList.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setFilter(d)}
              className="rounded-full border px-4 py-2 t-label transition-all duration-400"
              style={{
                borderColor: filter === d ? "var(--color-cyan)" : "rgba(242,239,231,.14)",
                color: filter === d ? "var(--color-cyan)" : "rgba(242,239,231,.5)",
                background: filter === d ? "rgba(63,184,232,.08)" : "transparent",
              }}
            >
              {d}
            </button>
          ))}
          <span className="t-meta ml-auto text-bone/30">
            {String(shown.length).padStart(2, "0")} {shown.length === 1 ? "project" : "projects"}
          </span>
        </div>

        <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2 md:gap-y-20">
          {shown.map((p, i) => (
            <li key={p.slug} className={i % 2 === 1 ? "md:mt-24" : undefined}>
              <Reveal variant="scale" delay={(i % 2) * 90}>
                <Link href={`/work/${p.slug}/`} data-cursor="Open" className="group block">
                  <div className="relative overflow-hidden rounded-sm">
                    <Shot
                      src={p.cover.src}
                      lqip={p.cover.lqip}
                      alt={p.title}
                      ratio={Math.max(0.78, Math.min(p.cover.ratio, 1.5))}
                      imgClassName="transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]"
                    />
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                      style={{ background: `linear-gradient(to top, ${p.accent}44, transparent 55%)` }}
                    />
                    <span className="t-label absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1.5 backdrop-blur-md">
                      {p.index}
                    </span>
                  </div>

                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <h2
                        className="t-display-tight text-[clamp(1.35rem,3vw,2.1rem)] leading-tight transition-colors duration-500 group-hover:text-[var(--p-accent)]"
                        style={{ ["--p-accent" as string]: p.accent }}
                      >
                        {p.title}
                      </h2>
                      <p className="mt-2 max-w-[44ch] text-sm text-bone/50">{p.blurb}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="t-meta text-bone/35">{p.year}</p>
                      <p className="t-meta mt-1 text-bone/25">{p.images.length} pcs</p>
                    </div>
                  </div>

                  <p className="t-label mt-4 inline-flex text-bone/40 transition-colors group-hover:text-bone">
                    <ArrowLabel>{p.discipline}</ArrowLabel>
                  </p>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
