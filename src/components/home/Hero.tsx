"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";
import { disciplines, site } from "@/data/site";
import { useMedia, useReducedMotion } from "@/lib/hooks";
import { ArrowLabel, Magnetic, Marquee, Shot } from "../primitives";

const HeroField = dynamic(() => import("../three/HeroField").then((m) => m.HeroField), { ssr: false });

const heroItems = [
  ["ublc-conference", "ubl-flyer"],
  ["anonify", "anokify-01"],
  ["crescendo", "crescendo"],
  ["eclara", "eclara-abstract"],
  ["hashrent-ai", "hashrent-01"],
  ["jotter-covers", "front-123"],
  ["unizik-blockchain-lab", "x-spaces"],
  ["commissions", "freelance-poster"],
  ["ublc-conference", "conference-101"],
] as const;

export function Hero() {
  const reduced = useReducedMotion();
  const narrow = useMedia("(max-width: 767px)");
  const [mounted, setMounted] = useState(false);
  const scrim = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const update = () => {
      const y = window.scrollY;
      const p = Math.min(1, y / (window.innerHeight || 1));
      if (inner.current) {
        inner.current.style.transform = `translate3d(0, ${(y * 0.18).toFixed(1)}px, 0)`;
        inner.current.style.opacity = String(1 - p * 0.85);
      }
      if (scrim.current) scrim.current.style.opacity = String(p * 0.7);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
    };
  }, [reduced]);

  const allField = heroItems
    .map(([p, s]) => {
      const proj = projects.find((x) => x.slug === p);
      const shot = proj?.images.find((i) => i.slug === s);
      return shot ? { url: shot.thumb, ratio: shot.ratio } : null;
    })
    .filter(Boolean) as { url: string; ratio: number }[];

  const field = narrow ? allField.filter((_, i) => i % 2 === 0) : allField;

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden">
      {/* WebGL field */}
      <div className="absolute inset-0 -z-10">
        <div aria-hidden className="absolute inset-0 mesh-glow" />
        {mounted && !reduced ? (
          <HeroField items={field} narrow={narrow} />
        ) : (
          <div aria-hidden className="absolute inset-0 grid grid-cols-3 gap-2 p-6 opacity-20 md:grid-cols-5">
            {field.slice(0, 5).map((f) => (
              <Shot key={f.url} src={f.url} alt="" ratio={1} className="rounded-sm" />
            ))}
          </div>
        )}
        <div
          ref={scrim}
          aria-hidden
          className="absolute inset-0 bg-ink opacity-0 transition-opacity duration-300"
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 85% at 50% 45%, rgba(4,6,12,.30) 0%, rgba(4,6,12,.42) 34%, rgba(4,6,12,.80) 72%, rgba(4,6,12,.97) 100%)",
          }}
        />
      </div>

      {/* top meta */}
      <div className="px-gutter pt-28 md:pt-32">
        <div className="flex flex-wrap items-start justify-between gap-6 border-b border-bone/[.08] pb-5">
          <p className="t-label text-bone/45">
            {site.location} <span className="mx-2 text-bone/20">·</span> Est. 2020
          </p>
          <p className="t-label whitespace-nowrap text-right text-bone/45">
            Portfolio <span className="mx-2 text-bone/20">/</span> 2026 Edition
          </p>
        </div>
      </div>

      {/* name */}
      <div ref={inner} className="relative px-gutter will-change-transform">
        <h1 className="sr-only">
          {site.name} — {site.roleLong}
        </h1>

        <div aria-hidden className="select-none">
          <span className="t-display block text-[clamp(3rem,13.2vw,12rem)] leading-[0.82] mix-blend-difference">
            Chidiebere
          </span>
          <span className="t-display block text-[clamp(3rem,13.2vw,12rem)] leading-[0.82] mix-blend-difference">
            <span className="inline-block" style={{ fontStretch: "76%" }}>
              Nwokedi
            </span>
            <span
              className="t-serif ml-[0.12em] inline-block align-top text-[0.3em] italic tracking-normal normal-case"
              style={{ color: "var(--color-cyan)" }}
            >
              — graphic designer
            </span>
          </span>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
          <p className="max-w-[46ch] text-[1.0625rem] leading-relaxed text-bone/70 md:col-span-5 md:text-[1.15rem]">
            {site.tagline} Brand communication, event identity and publication design — built as systems, not
            one-offs.
          </p>

          <div className="flex flex-wrap items-center gap-3 md:col-span-4">
            <Magnetic strength={0.3}>
              <Link
                href="/work/"
                data-cursor="View"
                className="group inline-flex items-center gap-3 rounded-full bg-bone px-7 py-4 text-ink transition-colors duration-500 hover:bg-cyan"
              >
                <span className="t-label">Selected work</span>
                <ArrowLabel>
                  <span className="sr-only">Go to work</span>
                </ArrowLabel>
              </Link>
            </Magnetic>
            <Magnetic strength={0.3}>
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 rounded-full border border-bone/20 px-7 py-4 t-label transition-colors duration-500 hover:border-bone/60"
              >
                Get in touch
              </Link>
            </Magnetic>
          </div>

          <div className="md:col-span-3 md:text-right">
            <p className="t-label mb-2 text-bone/35">Experience</p>
            <p className="t-display text-[clamp(2.5rem,6vw,4.5rem)] leading-none" style={{ color: "var(--color-cyan)" }}>
              06<span className="text-[0.4em] align-top">+</span>
            </p>
            <p className="t-meta text-bone/40">years in practice</p>
          </div>
        </div>
      </div>

      {/* ticker */}
      <div className="relative mt-14 border-y border-bone/[.08] bg-ink/40 py-3 backdrop-blur-sm">
        <Marquee
          items={disciplines}
          duration={54}
          separator="◆"
          className="t-label text-bone/50"
          itemClassName="px-1"
        />
      </div>

      <div className="pointer-events-none absolute bottom-24 left-gutter hidden items-center gap-3 md:flex">
        <span className="t-label text-bone/30">Scroll</span>
        <span className="relative block h-10 w-px overflow-hidden bg-bone/15">
          <span className="absolute inset-x-0 top-0 block h-4 animate-[scrollHint_2.2s_ease-in-out_infinite] bg-cyan" />
        </span>
      </div>

      <style jsx global>{`
        @keyframes scrollHint {
          0% { transform: translateY(-100%); }
          60%, 100% { transform: translateY(260%); }
        }
      `}</style>
    </section>
  );
}
