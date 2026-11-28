"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { corridorShots } from "@/data/projects";
import { useMedia, useReducedMotion, clamp } from "@/lib/hooks";
import { Shot, SectionLabel } from "./primitives";
import type { CorridorItem } from "./three/Corridor";

const CorridorCanvas = dynamic(() => import("./three/Corridor").then((m) => m.CorridorCanvas), {
  ssr: false,
});

type Drive = { p: number; v: number; pointer: { x: number; y: number } };

export function GalleryCorridor() {
  const router = useRouter();
  const wrapRef = useRef<HTMLDivElement>(null);
  const drive = useRef<Drive>({ p: 0, v: 0, pointer: { x: 0, y: 0 } });

  const isNarrow = useMedia("(max-width: 767px)");
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => setMounted(true), []);

  const items: CorridorItem[] = useMemo(() => {
    const source = isNarrow ? corridorShots.filter((_, i) => i % 2 === 0) : corridorShots;
    return source.map(({ shot, project }) => ({
      url: shot.thumb,
      ratio: shot.ratio,
      title: shot.caption ?? project.title,
      index: project.index,
      discipline: project.discipline,
      accent: project.accent,
      href: `/work/${project.slug}/`,
    }));
  }, [isNarrow]);

  /* scroll → drive */
  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    let last = 0;

    const update = () => {
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const span = r.height - vh;
      const p = clamp(span > 0 ? -r.top / span : 0);

      drive.current.v = (p - last) * 1200;
      last = p;
      drive.current.p = p;

      setProgress(p);
      setActive(Math.round(p * (items.length - 1)));
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    const onPointer = (e: PointerEvent) => {
      drive.current.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      drive.current.pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointer);
    };
  }, [items.length, reduced]);

  const current = items[hovered ?? active] ?? items[0];

  if (reduced) return <CorridorFallback />;

  return (
    <section
      ref={wrapRef}
      aria-label="Three-dimensional archive"
      className="relative"
      style={{ height: `${Math.max(items.length * 42, 600)}vh` }}
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* canvas */}
        <div className="absolute inset-0">
          {mounted && (
            <CorridorCanvas
              items={items}
              drive={drive}
              colors={["#0e6e7f", "#1e73be", "#f26522"]}
              onActivate={(i) => router.push(items[i].href)}
              onHover={setHovered}
            />
          )}
        </div>

        {/* vignette */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(130% 90% at 50% 50%, transparent 38%, rgba(4,6,12,.55) 76%, rgba(4,6,12,.95) 100%)",
          }}
        />

        {/* HUD scrims — keep the overlay legible over bright artwork */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-48"
          style={{ background: "linear-gradient(to bottom, rgba(4,6,12,.82), transparent)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56"
          style={{ background: "linear-gradient(to top, rgba(4,6,12,.9), transparent)" }}
        />

        {/* HUD */}
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-gutter">
          <div className="flex items-start justify-between gap-6">
            <div>
              <SectionLabel index="III">The Archive</SectionLabel>
              <p className="t-meta mt-3 max-w-[22ch] text-bone/45">
                Scroll to travel. Click any piece to open its case study.
              </p>
            </div>
            <div className="text-right">
              <div className="t-label text-bone/40">Depth</div>
              <div
                className="t-display mt-2 text-[clamp(2rem,5vw,3.75rem)] tabular-nums"
                style={{ color: current?.accent }}
              >
                {String(Math.round(progress * 100)).padStart(3, "0")}
              </div>
            </div>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div className="max-w-[46ch]">
              <div className="mb-3">
                <span
                  key={current?.title}
                  className="t-label inline-flex items-center gap-2 rounded-full border px-3 py-1.5 leading-[1.5] backdrop-blur-sm"
                  style={{
                    borderColor: `${current?.accent}55`,
                    color: current?.accent,
                    background: `${current?.accent}12`,
                  }}
                >
                  <span
                    className="inline-block h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: current?.accent }}
                  />
                  {current?.index} — {current?.discipline}
                </span>
              </div>
              <h3
                key={`t-${current?.title}`}
                className="t-display-tight text-[clamp(1.25rem,4vw,3rem)] leading-[0.96]"
              >
                {current?.title}
              </h3>
            </div>

            <div className="hidden shrink-0 items-center gap-4 md:flex">
              <span className="t-label text-bone/40">
                {String((hovered ?? active) + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              <div className="relative h-px w-40 bg-bone/15">
                <div
                  className="absolute inset-y-0 left-0 transition-[width] duration-150"
                  style={{ width: `${progress * 100}%`, background: current?.accent }}
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

/* ── Static fallback ──────────────────────────────────────────── */

function CorridorFallback() {
  return (
    <section className="px-gutter py-24">
      <SectionLabel index="III" className="mb-10">
        The Archive
      </SectionLabel>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {corridorShots.slice(0, 12).map(({ shot, project }) => (
          <Link key={shot.src} href={`/work/${project.slug}/`} className="group block">
            <Shot
              src={shot.thumb}
              lqip={shot.lqip}
              alt={shot.caption ?? project.title}
              ratio={1}
              className="rounded-sm"
            />
            <p className="t-meta mt-2 text-bone/50">{project.title}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
