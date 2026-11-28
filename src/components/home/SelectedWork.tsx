"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";
import { ArrowLabel, Reveal, SectionLabel, Shot } from "../primitives";
import { lerp, useMedia } from "@/lib/hooks";

export function SelectedWork() {
  const [active, setActive] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const isTouch = useMedia("(pointer: coarse)", false);

  /* floating cursor preview */
  useEffect(() => {
    if (isTouch) return;
    const el = preview.current;
    if (!el) return;
    const tgt = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let raf = 0;

    const move = (e: PointerEvent) => {
      tgt.x = e.clientX;
      tgt.y = e.clientY;
    };
    const tick = () => {
      cur.x = lerp(cur.x, tgt.x, 0.1);
      cur.y = lerp(cur.y, tgt.y, 0.1);
      el.style.transform = `translate3d(${cur.x}px, ${cur.y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move);
    };
  }, [isTouch]);

  return (
    <section className="relative px-gutter py-24 md:py-32">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
        <div>
          <SectionLabel index="IV">Selected Work</SectionLabel>
          <Reveal delay={100}>
            <h2 className="t-display mt-5 text-[clamp(2.25rem,8vw,6rem)] leading-[0.86]">
              Eight
              <br />
              case studies
            </h2>
          </Reveal>
        </div>
        <Reveal delay={200}>
          <Link
            href="/work/"
            className="group/al t-label inline-flex items-center gap-2 border-b border-bone/25 pb-1 transition-colors hover:border-cyan hover:text-cyan"
          >
            <ArrowLabel>All work</ArrowLabel>
          </Link>
        </Reveal>
      </div>

      <ul className="border-t border-bone/[.1]">
        {projects.map((p, i) => (
          <li key={p.slug}>
            <Link
              href={`/work/${p.slug}/`}
              data-cursor="Open"
              onPointerEnter={() => setActive(i)}
              onPointerLeave={() => setActive((a) => (a === i ? null : a))}
              onFocus={() => setActive(i)}
              onBlur={() => setActive((a) => (a === i ? null : a))}
              className="group relative block border-b border-bone/[.1] py-6 transition-colors duration-500 md:py-8"
            >
              {/* hover wash */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-[-1.5rem] inset-y-0 -z-10 origin-bottom scale-y-0 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-y-100"
                style={{ background: `linear-gradient(90deg, ${p.accent}14, transparent 70%)` }}
              />

              <div className="grid grid-cols-12 items-center gap-4">
                <span className="t-label col-span-2 text-bone/30 transition-colors group-hover:text-bone/60 md:col-span-1">
                  {p.index}
                </span>

                <h3 className="col-span-10 md:col-span-5">
                  <span
                    className="t-display-tight block text-[clamp(1.5rem,5vw,3.25rem)] leading-[0.95] transition-colors duration-500"
                    style={{ color: active === i ? p.accent : undefined }}
                  >
                    {p.title}
                  </span>
                </h3>

                <p className="col-span-7 col-start-3 text-sm text-bone/45 md:col-span-3 md:col-start-auto">
                  {p.discipline}
                </p>

                <p className="t-meta col-span-2 text-bone/30 md:col-span-2">{p.year}</p>

                <span className="col-span-1 flex justify-end text-bone/30 transition-colors group-hover:text-bone">
                  <svg viewBox="0 0 16 16" aria-hidden className="h-4 w-4">
                    <path
                      d="M4 12L12 4M12 4H5.5M12 4V10.5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      fill="none"
                      className="transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                    />
                  </svg>
                </span>
              </div>

              {/* inline preview strip for touch / small screens */}
              <div className="mt-4 flex gap-2 overflow-hidden md:hidden">
                {p.images.slice(0, 3).map((img) => (
                  <Shot
                    key={img.src}
                    src={img.thumb}
                    lqip={img.lqip}
                    alt=""
                    ratio={1}
                    className="w-1/3 rounded-sm"
                  />
                ))}
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {/* floating preview */}
      {!isTouch && (
        <div
          ref={preview}
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-30 hidden w-[22vw] max-w-[320px] md:block"
        >
          {projects.map((p, i) => (
            <div
              key={p.slug}
              className="absolute inset-0 transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
              style={{
                opacity: active === i ? 1 : 0,
                transform: active === i ? "scale(1) rotate(-2deg)" : "scale(.92) rotate(2deg)",
              }}
            >
              <Shot
                src={p.cover.thumb}
                lqip={p.cover.lqip}
                alt=""
                ratio={p.cover.ratio}
                className="rounded-sm shadow-2xl"
                style={{ boxShadow: `0 30px 80px -20px ${p.accent}55` }}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
