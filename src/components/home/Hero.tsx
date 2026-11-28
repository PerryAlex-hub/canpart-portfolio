"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";
import { disciplines, site } from "@/data/site";
import { useMedia, useReducedMotion } from "@/lib/hooks";
import { Magnetic, Marquee, Shot } from "../primitives";

const HeroField = dynamic(() => import("../three/HeroField").then((m) => m.HeroField), { ssr: false });

const heroItems = [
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
        inner.current.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0)`;
        inner.current.style.opacity = String(1 - p * 0.92);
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

  const all = heroItems
    .map(([p, s]) => {
      const proj = projects.find((x) => x.slug === p);
      const shot = proj?.images.find((i) => i.slug === s);
      return shot ? { url: shot.thumb, ratio: shot.ratio } : null;
    })
    .filter(Boolean) as { url: string; ratio: number }[];

  const field = narrow ? all.filter((_, i) => i % 2 === 0) : all;

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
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
              "radial-gradient(125% 90% at 50% 40%, rgba(10,7,5,.22) 0%, rgba(10,7,5,.46) 38%, rgba(10,7,5,.88) 76%, rgba(10,7,5,.99) 100%)",
          }}
        />
      </div>

      {/* top rail */}
      <div className="flex items-center justify-between gap-4 px-gutter pt-24 md:pt-28">
        <p className="t-label text-bone/40">Est. 2020</p>
        <p className="t-label inline-flex items-center gap-2 text-emerald">
          <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald" />
          Available
        </p>
      </div>

      {/* name block */}
      <div ref={inner} className="flex flex-1 flex-col justify-center px-gutter py-10 will-change-transform">
        <h1 className="sr-only">
          {site.name}, {site.roleLong}
        </h1>

        <div aria-hidden className="select-none">
          <span className="t-display-fit block">Chidiebere</span>
          <span className="t-display-fit block">Nwokedi</span>
        </div>

        <p className="t-serif mt-4 text-[clamp(1.25rem,5vw,2.4rem)] italic text-gold md:mt-5">Graphic designer</p>

        <p className="mt-5 max-w-[34ch] text-[0.975rem] leading-relaxed text-bone/65 md:mt-6 md:text-[1.0625rem]">
          {site.tagline}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-10">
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

      <div className="relative border-y border-bone/10 bg-ink/40 py-3 backdrop-blur-sm">
        <Marquee items={disciplines} duration={56} separator="◆" className="t-label text-bone/45" />
      </div>
    </section>
  );
}
