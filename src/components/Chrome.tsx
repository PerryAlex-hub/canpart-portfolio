"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useScrollReset } from "@/lib/scroll";
import { lerp } from "@/lib/hooks";

/* ── Custom cursor ───────────────────────────────────────────── */

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setEnabled(true);

    const target = { x: innerWidth / 2, y: innerHeight / 2 };
    const soft = { x: target.x, y: target.y };
    let scale = 1;
    let scaleTarget = 1;
    let raf = 0;

    const move = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;

      const el = (e.target as HTMLElement)?.closest?.("[data-cursor]") as HTMLElement | null;
      const next = el?.dataset.cursor ?? null;
      setLabel(next && next !== "true" ? next : null);
      scaleTarget = el ? 2.6 : 1;
    };

    const down = () => (scaleTarget *= 0.8);
    const up = () => (scaleTarget = Math.abs(scaleTarget) / 0.8);

    const tick = () => {
      soft.x = lerp(soft.x, target.x, 0.16);
      soft.y = lerp(soft.y, target.y, 0.16);
      scale = lerp(scale, scaleTarget, 0.14);
      if (dot.current) dot.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%,-50%)`;
      if (ring.current)
        ring.current.style.transform = `translate3d(${soft.x}px, ${soft.y}px, 0) translate(-50%,-50%) scale(${scale.toFixed(3)})`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9998] hidden md:block">
      <div
        ref={ring}
        className="absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full border border-bone/35 mix-blend-difference"
      >
        {label && <span className="t-label scale-[.38] whitespace-nowrap text-bone">{label}</span>}
      </div>
      <div
        ref={dot}
        className="absolute left-0 top-0 h-1 w-1 rounded-full bg-bone mix-blend-difference"
      />
    </div>
  );
}

/* ── Boot / page transition veil ─────────────────────────────── */

export function Veil({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [booting, setBooting] = useState(true);
  useScrollReset(pathname);

  useEffect(() => {
    const t = setTimeout(() => setBooting(false), 620);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[9997] bg-ink transition-[clip-path,opacity] duration-900 ease-[cubic-bezier(.83,0,.17,1)]"
        style={{
          clipPath: booting ? "inset(0 0 0 0)" : "inset(0 0 100% 0)",
          opacity: booting ? 1 : 0,
        }}
      >
        <div className="flex h-full items-center justify-center">
          <span
            className="t-display text-[clamp(2rem,8vw,5rem)] transition-opacity duration-500"
            style={{ opacity: booting ? 1 : 0 }}
          >
            CANPART
          </span>
        </div>
      </div>
      <div
        key={pathname}
        className="motion-safe:animate-[pageIn_.8s_cubic-bezier(.16,1,.3,1)_both]"
        style={{ animationDelay: "60ms" }}
      >
        {children}
      </div>
      <style jsx global>{`
        @keyframes pageIn {
          from {
            opacity: 0;
            transform: translate3d(0, 1.25rem, 0);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </>
  );
}

/* ── Scroll progress rail ────────────────────────────────────── */

export function ProgressRail() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? scrollY / max : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-px bg-transparent">
      <div
        ref={bar}
        className="h-full origin-left"
        style={{ background: "linear-gradient(90deg, var(--color-teal), var(--color-cyan), var(--color-vermillion))" }}
      />
    </div>
  );
}
