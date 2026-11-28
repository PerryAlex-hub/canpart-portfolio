"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { HydratedProject } from "@/data/projects";
import { ArrowLabel, Kinetic, Reveal, SectionLabel, Shot } from "./primitives";
import { Lightbox } from "./Lightbox";
import { useReducedMotion } from "@/lib/hooks";

export function CaseStudy({ project, next }: { project: HydratedProject; next: HydratedProject }) {
  const [open, setOpen] = useState<number | null>(null);
  const hero = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  /* theme the page with the project's own accent */
  useEffect(() => {
    const root = document.documentElement;
    const prev = { a: root.style.getPropertyValue("--accent"), b: root.style.getPropertyValue("--accent-2") };
    root.style.setProperty("--accent", project.accent);
    root.style.setProperty("--accent-2", project.accent2);
    return () => {
      root.style.setProperty("--accent", prev.a || "#3fb8e8");
      root.style.setProperty("--accent-2", prev.b || "#f26522");
    };
  }, [project.accent, project.accent2]);

  /* hero parallax */
  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const update = () => {
      if (!hero.current) return;
      const y = scrollY;
      hero.current.style.transform = `translate3d(0, ${(y * 0.22).toFixed(1)}px, 0) scale(${(1 + y * 0.00012).toFixed(4)})`;
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
    };
  }, [reduced]);

  const first = project.images[0];

  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────── */}
      <section className="relative isolate flex min-h-[92svh] flex-col justify-end overflow-hidden pb-12">
        <div className="absolute inset-0 -z-10 overflow-hidden" style={{ background: project.surface }}>
          <div ref={hero} className="absolute inset-0 will-change-transform">
            <Shot
              src={first.src}
              lqip={first.lqip}
              alt=""
              priority
              className="h-full w-full opacity-45"
              imgClassName="scale-110 blur-[2px]"
            />
          </div>
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to top, var(--color-ink) 4%, ${project.surface}cc 48%, ${project.accent}22 100%)`,
            }}
          />
        </div>

        <div className="px-gutter pt-32">
          <div
            className="t-label mb-6 inline-flex items-center gap-2 rounded-full border px-3.5 py-2 backdrop-blur-md"
            style={{ borderColor: `${project.accent}66`, color: project.accent, background: `${project.accent}14` }}
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: project.accent }} />
            {project.index} / {project.discipline}
          </div>

          <Kinetic
            as="h1"
            text={project.title}
            className="t-display block text-[clamp(2.75rem,11vw,9rem)] leading-[0.84]"
          />
          <p className="t-serif mt-4 text-[clamp(1.25rem,3.4vw,2.25rem)] italic" style={{ color: project.accent }}>
            {project.subtitle}
          </p>

          <div className="mt-12 grid gap-8 border-t border-bone/[.12] pt-8 md:grid-cols-12">
            <p className="max-w-[46ch] text-[1.05rem] leading-relaxed text-bone/75 md:col-span-6">{project.blurb}</p>
            <dl className="grid grid-cols-2 gap-6 md:col-span-6 md:grid-cols-3">
              <Meta label="Client" value={project.client} />
              <Meta label="Role" value={project.role} />
              <Meta label="Year" value={project.year} />
            </dl>
          </div>
        </div>
      </section>

      {/* ── Narrative ──────────────────────────────────────────── */}
      <section className="px-gutter py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionLabel index="01">The brief</SectionLabel>
            <Reveal delay={80}>
              <p className="t-serif mt-6 text-[clamp(1.35rem,2.6vw,1.9rem)] leading-[1.25] text-bone/85">
                {project.brief}
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <SectionLabel index="02">The approach</SectionLabel>
            <Reveal delay={140}>
              <p className="mt-6 text-[1.05rem] leading-relaxed text-bone/65">{project.approach}</p>
            </Reveal>

            <Reveal delay={200} className="mt-10">
              <p className="t-label mb-4 text-bone/35">Deliverables</p>
              <ul className="flex flex-wrap gap-2">
                {project.deliverables.map((d) => (
                  <li
                    key={d}
                    className="t-meta rounded-full border px-3 py-1.5"
                    style={{ borderColor: `${project.accent}3a`, color: `${project.accent}` }}
                  >
                    {d}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        {/* palette */}
        <Reveal delay={120} className="mt-16">
          <p className="t-label mb-4 text-bone/35">Palette, sampled from the artwork</p>
          <div className="flex overflow-hidden rounded-sm">
            {project.palette.map((c) => (
              <div
                key={c.hex}
                className="group relative h-20 flex-1 transition-all duration-500 md:h-28"
                style={{ background: c.hex }}
              >
                <span className="t-meta absolute inset-x-0 bottom-2 text-center opacity-0 transition-opacity duration-400 group-hover:opacity-100"
                  style={{ color: contrast(c.hex), textShadow: "0 1px 2px rgba(0,0,0,.3)" }}>
                  {c.hex.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ── Gallery ────────────────────────────────────────────── */}
      <section className="px-gutter pb-20 md:pb-28">
        <div className="mb-10 flex items-end justify-between gap-6 border-t border-bone/[.1] pt-8">
          <SectionLabel index="03">The work</SectionLabel>
          <p className="t-meta text-bone/35">{project.images.length} pieces — click to enlarge</p>
        </div>

        <GalleryLayout
          images={project.images}
          onOpen={setOpen}
          accent={project.accent}
          firstIndex={0}
        />
      </section>

      {/* ── Outcome ────────────────────────────────────────────── */}
      <section className="border-t border-bone/[.08] px-gutter py-20 md:py-24">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel index="04">Outcome</SectionLabel>
          </div>
          <ul className="md:col-span-8">
            {project.outcome.map((o, i) => (
              <Reveal key={o} delay={i * 90} as="li" className="flex gap-6 border-b border-bone/[.1] py-6">
                <span className="t-label shrink-0 pt-1.5 text-bone/25">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[1.05rem] leading-relaxed text-bone/75">{o}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Next ───────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <Link href={`/work/${next.slug}/`} data-cursor="Next" className="group block">
          <div className="relative h-[52svh] min-h-[320px] w-full overflow-hidden">
            <Shot
              src={next.cover.src}
              lqip={next.cover.lqip}
              alt=""
              className="h-full w-full"
              imgClassName="opacity-35 transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
            />
            <div
              aria-hidden
              className="absolute inset-0"
              style={{ background: `linear-gradient(to top, var(--color-ink), ${next.accent}22)` }}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-gutter text-center">
              <p className="t-label mb-4 text-bone/50">Next project</p>
              <h2
                className="t-display text-[clamp(2rem,9vw,7rem)] leading-[0.86] transition-colors duration-500"
                style={{ color: "var(--color-bone)" }}
              >
                {next.title}
              </h2>
              <p className="t-label mt-6" style={{ color: next.accent }}>
                <ArrowLabel>{next.discipline}</ArrowLabel>
              </p>
            </div>
          </div>
        </Link>
      </section>

      <Lightbox
        images={project.images}
        index={open}
        onClose={() => setOpen(null)}
        onIndex={setOpen}
        accent={project.accent}
      />
    </>
  );
}

/* ── Editorial gallery: varied rhythm, never a plain grid ────── */

function GalleryLayout({
  images,
  onOpen,
  accent,
}: {
  images: HydratedProject["images"];
  onOpen: (i: number) => void;
  accent: string;
  firstIndex?: number;
}) {
  /* chunk into a repeating rhythm: 1 wide, 2 up, 1 offset, 3 up */
  const pattern = [1, 2, 1, 3, 2];
  const rows: { items: typeof images; start: number; kind: number }[] = [];
  let i = 0;
  let p = 0;
  while (i < images.length) {
    const n = Math.min(pattern[p % pattern.length], images.length - i);
    rows.push({ items: images.slice(i, i + n), start: i, kind: n });
    i += n;
    p++;
  }

  return (
    <div className="space-y-6 md:space-y-10">
      {rows.map((row, r) => (
        <div
          key={r}
          className={
            row.kind === 1
              ? "grid grid-cols-1"
              : row.kind === 2
                ? "grid items-start gap-6 md:grid-cols-2 md:gap-8"
                : "grid items-start grid-cols-2 gap-4 md:grid-cols-3 md:gap-6"
          }
        >
          {row.items.map((img, k) => {
            const idx = row.start + k;
            const offset = row.kind === 2 && k === 1;
            const solo = row.kind === 1;
            /* a solo piece is shown at its true ratio, width scaled so tall
               artwork never towers and wide artwork can run full-bleed */
            const soloWidth = solo
              ? img.ratio >= 1.9
                ? "w-full"
                : img.ratio >= 1.1
                  ? "mx-auto w-full max-w-5xl"
                  : "mx-auto w-full max-w-2xl"
              : "";
            return (
              <Reveal
                key={img.src}
                variant="scale"
                delay={k * 90}
                className={`${offset ? "md:mt-16 " : ""}${soloWidth}`}
              >
                <figure className="group">
                  <button
                    type="button"
                    onClick={() => onOpen(idx)}
                    data-cursor="Enlarge"
                    className="block w-full overflow-hidden rounded-sm"
                    aria-label={img.caption ?? `Open image ${idx + 1}`}
                  >
                    <Shot
                      src={img.src}
                      lqip={img.lqip}
                      alt={img.caption ?? ""}
                      ratio={row.kind === 3 ? 1 : img.ratio}
                      imgClassName="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.045]"
                    />
                  </button>
                  {img.caption && (
                    <figcaption className="t-meta mt-3 flex items-baseline gap-3 text-bone/40">
                      <span style={{ color: accent }}>{String(idx + 1).padStart(2, "0")}</span>
                      <span>{img.caption}</span>
                    </figcaption>
                  )}
                </figure>
              </Reveal>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="t-label mb-2 text-bone/35">{label}</dt>
      <dd className="text-sm leading-snug text-bone/80">{value}</dd>
    </div>
  );
}

function contrast(hex: string) {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? "#04060c" : "#f2efe7";
}
