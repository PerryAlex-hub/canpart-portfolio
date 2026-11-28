"use client";

import Link from "next/link";
import { navLinks, site, socials } from "@/data/site";
import { Kinetic, Magnetic, Reveal } from "./primitives";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-bone/10 bg-ink-2">
      <div aria-hidden className="pointer-events-none absolute inset-0 warm-glow opacity-40" />

      {/* ── Call to action ─────────────────────────────────────── */}
      <div className="relative px-gutter pt-16 md:pt-24">
        <p className="t-label mb-5 text-bone/40">Got something to make?</p>

        <Magnetic strength={0.1}>
          <Link href="/contact/" className="group block">
            <Kinetic
              as="h2"
              text="Start a project"
              className="t-display block text-[clamp(2.5rem,12.5vw,9rem)] leading-[0.86] transition-colors duration-500 group-hover:text-gold"
            />
          </Link>
        </Magnetic>

        <p className="mt-6 max-w-[42ch] text-[0.975rem] leading-relaxed text-bone/60">
          {site.brand} is the independent design practice of {site.shortName}. Brand communication, event identity
          and publication design, for clients anywhere.
        </p>
      </div>

      {/* ── Contact, stacked and tappable on mobile ───────────── */}
      <ul className="relative mt-12 border-t border-bone/10">
        {socials.map((s, i) => (
          <Reveal key={s.label} as="li" delay={i * 70} className="border-b border-bone/10">
            <a
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 px-gutter py-5 transition-colors duration-400 hover:bg-bone/[.03]"
            >
              <span className="min-w-0">
                <span className="t-label block text-bone/35">{s.label}</span>
                <span className="mt-1.5 block truncate text-[0.95rem] text-bone/80 transition-colors group-hover:text-gold md:text-[1.05rem]">
                  {s.handle}
                </span>
              </span>
              <svg viewBox="0 0 16 16" aria-hidden className="h-4 w-4 shrink-0 text-bone/30 transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold">
                <path d="M4 12L12 4M12 4H5.5M12 4V10.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
              </svg>
            </a>
          </Reveal>
        ))}
      </ul>

      {/* ── Nav + status ──────────────────────────────────────── */}
      <div className="relative flex flex-col gap-8 px-gutter py-10 sm:flex-row sm:items-start sm:justify-between">
        <nav aria-label="Footer">
          <p className="t-label mb-4 text-bone/35">Pages</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-[0.95rem] text-bone/65 transition-colors hover:text-bone">
                  <span className="link-underline">{l.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sm:text-right">
          <p className="t-label mb-4 text-bone/35">Elsewhere</p>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-[0.95rem] text-bone/65 transition-colors hover:text-bone"
          >
            <span className="link-underline">LinkedIn</span>
          </a>
        </div>
      </div>

      {/* ── Wordmark ──────────────────────────────────────────────
          Drawn as SVG rather than set in CSS: textLength pins it to the
          viewBox width, so it scales to the container at every size
          instead of overflowing and losing its last letter. */}
      <div className="relative select-none border-t border-bone/10 px-gutter pt-8">
        <svg
          aria-hidden
          viewBox="0 0 1030 160"
          preserveAspectRatio="xMidYMid meet"
          className="block w-full"
        >
          <text
            x="15"
            y="148"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            className="t-display"
            fontSize="200"
            style={{ fill: "rgba(244,239,228,.08)" }}
          >
            {site.brand}
          </text>
        </svg>
      </div>

      <div className="relative flex flex-col gap-2 px-gutter pb-8 pt-5 t-meta text-bone/30 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {site.name}</p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-left transition-colors hover:text-bone sm:text-right"
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
