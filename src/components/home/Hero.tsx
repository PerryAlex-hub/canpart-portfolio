"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { useMedia, useReducedMotion } from "@/lib/hooks";
import { Magnetic, Shot } from "../primitives";

const HeroField = dynamic(() => import("../three/HeroField").then((m) => m.HeroField), { ssr: false });

const fieldItems = [
  ["crescendo", "crescendo"],
  ["ublc-conference", "ubl-flyer"],
  ["anonify", "anokify-01"],
  ["commissions", "freelance-poster"],
  ["jotter-covers", "front-123"],
  ["eclara", "eclara-abstract"],
  ["hashrent-ai", "hashrent-01"],
  ["commissions", "pans-health-mission"],
  ["unizik-blockchain-lab", "x-spaces"],
] as const;

/* The four pieces that lead the reel. Real work, above the fold. */
const featured = ["ublc-conference", "crescendo", "anonify", "jotter-covers"] as const;

export function Hero() {
  const reduced = useReducedMotion();
  const narrow = useMedia("(max-width: 767px)");
  const [mounted, setMounted] = useState(false);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const update = () => {
      const y = window.scrollY;
      const p = Math.min(1, y / (window.innerHeight || 1));
      if (inner.current) {
        inner.current.style.transform = `translate3d(0, ${(y * 0.12).toFixed(1)}px, 0)`;
        inner.current.style.opacity = String(1 - p * 0.95);
      }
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

  const all = fieldItems
    .map(([p, s]) => {
      const proj = projects.find((x) => x.slug === p);
      const shot = proj?.images.find((i) => i.slug === s);
      return shot ? { url: shot.thumb, ratio: shot.ratio } : null;
    })
    .filter(Boolean) as { url: string; ratio: number }[];

  const field = narrow ? all.filter((_, i) => i % 2 === 0) : all;
  const reel = featured.map((slug) => projects.find((p) => p.slug === slug)!).filter(Boolean);

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      {/* WebGL field */}
      <div className="absolute inset-0 -z-10">
        <div aria-hidden className="absolute inset-0 warm-glow" />
        {mounted && !reduced ? (
          <HeroField items={field} narrow={narrow} />
        ) : (
          <div aria-hidden className="absolute inset-0 grid grid-cols-3 gap-2 p-6 opacity-20">
            {field.slice(0, 3).map((f) => (
              <Shot key={f.url} src={f.url} alt="" ratio={1} />
            ))}
          </div>
        )}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,7,5,.82) 0%, rgba(10,7,5,.5) 28%, rgba(10,7,5,.66) 62%, rgba(10,7,5,.97) 100%)",
          }}
        />
      </div>

      {/* masthead rail */}
      <div className="flex items-center justify-between gap-4 border-b border-bone/10 px-gutter pb-4 pt-24 md:pt-28">
        <p className="t-label text-bone/50">{site.brand}</p>
        <p className="t-label text-bone/35">Est. 2020</p>
      </div>

      {/* name block */}
      <div ref={inner} className="flex flex-1 flex-col justify-center px-gutter py-10 will-change-transform md:py-14">
        <h1 className="sr-only">
          {site.name}, {site.roleLong}
        </h1>

        <p className="t-label mb-5 flex items-center gap-3 text-gold md:mb-7">
          <span aria-hidden className="h-px w-8 bg-gold/60" />
          Graphic designer
        </p>

        <div aria-hidden className="select-none">
          <span className="t-display-fit block">Chidiebere</span>
          <span className="t-display-fit t-outline block">Nwokedi</span>
        </div>

        <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="max-w-[34ch] text-[0.975rem] leading-relaxed text-bone/70 md:text-[1.0625rem]">
              {site.tagline}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Magnetic strength={0.24}>
                <Link
                  href="/work/"
                  className="flex w-full items-center justify-center rounded-full bg-bone px-7 py-4 t-label text-ink transition-colors duration-500 hover:bg-gold sm:w-auto"
                >
                  See the work
                </Link>
              </Magnetic>
              <Magnetic strength={0.24}>
                <Link
                  href="/contact/"
                  className="flex w-full items-center justify-center rounded-full border border-bone/25 px-7 py-4 t-label transition-colors duration-500 hover:border-gold hover:text-gold sm:w-auto"
                >
                  Get in touch
                </Link>
              </Magnetic>
            </div>
          </div>

          {/* density: the numbers that make the claim concrete */}
          <dl className="grid grid-cols-3 gap-5 border-t border-bone/10 pt-6 md:col-span-5 md:col-start-8 md:border-t-0 md:pt-0 md:text-right">
            {[
              { v: "06+", l: "Years" },
              { v: "08", l: "Case studies" },
              { v: "66+", l: "Pieces" },
            ].map((s) => (
              <div key={s.l}>
                <dt className="sr-only">{s.l}</dt>
                <dd>
                  <span className="t-display block text-[clamp(1.5rem,4.5vw,2.75rem)] leading-none text-bone">
                    {s.v}
                  </span>
                  <span className="t-meta mt-1.5 block text-bone/40">{s.l}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* the work, right here on the first screen */}
      <div className="relative border-t border-bone/10 bg-ink/50 backdrop-blur-sm">
        <div className="flex items-center justify-between gap-4 px-gutter pt-4">
          <p className="t-label text-bone/35">Selected</p>
          <Link href="/work/" className="t-label text-bone/50 transition-colors hover:text-gold">
            All work →
          </Link>
        </div>

        <ul className="flex gap-3 overflow-x-auto px-gutter pb-5 pt-3 [scrollbar-width:none] md:gap-4 [&::-webkit-scrollbar]:hidden">
          {reel.map((p) => (
            <li key={p.slug} className="w-[41vw] shrink-0 sm:w-[30vw] md:w-[21vw] lg:w-[17vw]">
              <Link href={`/work/${p.slug}/`} className="group block">
                <div className="overflow-hidden rounded-sm">
                  <Shot
                    src={p.cover.thumb}
                    lqip={p.cover.lqip}
                    alt={p.title}
                    ratio={1}
                    imgClassName="transition-transform duration-[1.1s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
                  />
                </div>
                <p className="t-meta mt-2 truncate text-bone/70 transition-colors group-hover:text-gold">{p.title}</p>
                <p className="t-meta truncate text-bone/30">{p.discipline}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
