"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { corridorShots } from "@/data/projects";
import { useMedia, useReducedMotion, clamp } from "@/lib/hooks";
import { Shot } from "./primitives";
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
      title: project.title,
      index: project.index,
      discipline: project.discipline,
      accent: project.accent,
      href: `/work/${project.slug}/`,
    }));
  }, [isNarrow]);

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    let last = 0;

    const update = () => {
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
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
      aria-label="The hall — three-dimensional archive"
      className="relative"
      style={{ height: `${Math.max(items.length * 40, 600)}vh` }}
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <div className="absolute inset-0">
          {mounted && (
            <CorridorCanvas
              items={items}
              drive={drive}
              onActivate={(i) => router.push(items[i].href)}
              onHover={setHovered}
            />
          )}
        </div>

        {/* edge darkening only — the scene carries itself */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(135% 100% at 50% 45%, transparent 48%, rgba(10,7,5,.5) 82%, rgba(10,7,5,.9) 100%)",
          }}
        />

        {/* keeps the caption readable when a sheet sweeps past behind it */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3"
          style={{ background: "linear-gradient(to top, rgba(10,7,5,.92), rgba(10,7,5,.55) 45%, transparent)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-32"
          style={{ background: "linear-gradient(to bottom, rgba(10,7,5,.8), transparent)" }}
        />

        {/* HUD — index, title, position. Nothing else. */}
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-gutter pb-8 pt-20 md:pb-gutter md:pt-gutter">
          <div className="flex items-start justify-between gap-4">
            <span className="t-label text-bone/35">The Hall</span>
            <span
              className="t-display text-[clamp(1.5rem,4vw,2.75rem)] leading-none tabular-nums"
              style={{ color: "var(--color-gold)" }}
            >
              {String(Math.round(progress * 100)).padStart(2, "0")}
            </span>
          </div>

          <div>
            <span className="t-label block text-gold/70">
              {current?.index} · {current?.discipline}
            </span>
            <h3 className="t-display-tight mt-2 max-w-[14ch] text-[clamp(1.75rem,6vw,4rem)]">
              {current?.title}
            </h3>
            <div className="mt-4 flex items-center gap-3">
              <span className="t-meta text-bone/30">
                {String((hovered ?? active) + 1).padStart(2, "0")}/{items.length}
              </span>
              <span className="relative block h-px w-24 bg-bone/15 md:w-40">
                <span
                  className="absolute inset-y-0 left-0 bg-gold transition-[width] duration-150"
                  style={{ width: `${progress * 100}%` }}
                />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CorridorFallback() {
  return (
    <section className="px-gutter py-20">
      <p className="t-label mb-8 text-bone/35">The Hall</p>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
        {corridorShots.slice(0, 12).map(({ shot, project }) => (
          <Link key={shot.src} href={`/work/${project.slug}/`} className="group block">
            <Shot src={shot.thumb} lqip={shot.lqip} alt={project.title} ratio={1} />
            <p className="t-meta mt-2 text-bone/45">{project.title}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
