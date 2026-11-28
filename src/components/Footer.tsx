"use client";

import Link from "next/link";
import { navLinks, site, socials } from "@/data/site";
import { ArrowLabel, Kinetic, Magnetic, Marquee, Reveal } from "./primitives";

export function Footer() {
  const year = 2026;
  return (
    <footer className="relative overflow-hidden border-t border-bone/[.08] bg-ink-2">
      <div aria-hidden className="pointer-events-none absolute inset-0 mesh-glow opacity-50" />

      <div className="relative px-gutter pt-20 md:pt-28">
        <Reveal>
          <p className="t-label mb-6 text-bone/40">Let&apos;s make something</p>
        </Reveal>

        <Magnetic strength={0.12}>
          <Link href="/contact/" className="group block">
            <Kinetic
              as="h2"
              text="Start a project"
              className="t-display block text-[clamp(2.75rem,12vw,10rem)] leading-[0.85] transition-colors duration-500 group-hover:text-gold"
            />
          </Link>
        </Magnetic>

        <div className="mt-14 grid gap-10 border-t border-bone/[.08] pt-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="t-label mb-4 text-bone/35">Contact</p>
            <ul className="space-y-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="group/al inline-flex items-baseline gap-3 text-[0.95rem] text-bone/70 transition-colors hover:text-bone"
                  >
                    <span className="t-label w-20 shrink-0 text-bone/30">{s.label}</span>
                    <ArrowLabel>
                      <span className="link-underline">{s.handle}</span>
                    </ArrowLabel>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="t-label mb-4 text-bone/35">Index</p>
            <ul className="space-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[0.95rem] text-bone/60 transition-colors hover:text-bone">
                    <span className="link-underline">{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="t-label mb-4 text-bone/35">Studio</p>
            <p className="max-w-[34ch] text-[0.95rem] leading-relaxed text-bone/60">
              {site.brand} is the independent practice of {site.shortName} — brand communication, event identity and
              publication design, working from {site.location}.
            </p>
            <p className="t-meta mt-4 inline-flex items-center gap-2 text-emerald">
              <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald" />
              {site.availability}
            </p>
          </div>
        </div>
      </div>

      <div className="relative mt-16 border-y border-bone/[.08] py-5">
        <Marquee
          items={[site.brand, site.shortName, site.role, site.location, "Est. 2020"]}
          duration={48}
          separator="/"
          className="t-display text-[clamp(1.75rem,5vw,3.5rem)] text-bone/[.09]"
        />
      </div>

      <div className="relative flex flex-col gap-3 px-gutter py-6 t-meta text-bone/30 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {site.name}
        </p>
        <p>All work shown is the property of its respective clients.</p>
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
