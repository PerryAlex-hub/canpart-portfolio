"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useScrollReset } from "@/lib/scroll";
import { site } from "@/data/site";

/**
 * Boot loader.
 *
 * Shown once per page load, never on client navigation. It waits for fonts
 * to be ready so the wordmark never swaps underneath you, but it is capped
 * hard at 900ms so a slow font fetch can't hold the site hostage.
 */
export function Veil({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);
  useScrollReset(pathname);

  useEffect(() => {
    let alive = true;
    const start = performance.now();
    const MIN = 420;
    const MAX = 900;

    // a progress bar that eases toward 90% and only completes on finish
    let raf = 0;
    const tick = () => {
      if (!alive) return;
      const t = (performance.now() - start) / MAX;
      setProgress(Math.min(0.9, 1 - Math.pow(1 - Math.min(t, 1), 3)));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const finish = () => {
      if (!alive) return;
      const waited = performance.now() - start;
      const hold = Math.max(0, MIN - waited);
      setTimeout(() => {
        if (!alive) return;
        setProgress(1);
        setDone(true);
      }, hold);
    };

    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    const ready = fonts?.ready ?? Promise.resolve();
    ready.then(finish).catch(finish);
    const cap = setTimeout(finish, MAX);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      clearTimeout(cap);
    };
  }, []);

  return (
    <>
      <div
        aria-hidden={done}
        role="status"
        aria-live="polite"
        aria-label="Loading"
        className="pointer-events-none fixed inset-0 z-[9997] flex flex-col items-center justify-center bg-ink transition-[clip-path,opacity] duration-[700ms] ease-[cubic-bezier(.83,0,.17,1)]"
        style={{
          clipPath: done ? "inset(0 0 100% 0)" : "inset(0 0 0 0)",
          opacity: done ? 0 : 1,
        }}
      >
        <span
          className="t-display text-[clamp(2rem,9vw,4.5rem)] leading-none transition-opacity duration-300"
          style={{ opacity: done ? 0 : 1 }}
        >
          {site.brand}
        </span>
        <span className="relative mt-5 block h-px w-28 overflow-hidden bg-bone/15 md:w-40">
          <span
            className="absolute inset-y-0 left-0 origin-left bg-gold transition-[width] duration-200 ease-out"
            style={{ width: `${progress * 100}%` }}
          />
        </span>
      </div>

      <div key={pathname} className="motion-safe:animate-[pageIn_.7s_cubic-bezier(.16,1,.3,1)_both]">
        {children}
      </div>

      <style jsx global>{`
        @keyframes pageIn {
          from {
            opacity: 0;
            transform: translate3d(0, 1rem, 0);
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
        style={{ background: "linear-gradient(90deg, var(--color-ember), var(--color-vermillion), var(--color-gold))" }}
      />
    </div>
  );
}
