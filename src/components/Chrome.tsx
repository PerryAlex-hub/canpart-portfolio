"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useScrollReset } from "@/lib/scroll";

/* ── Boot / page transition veil ─────────────────────────────── */

export function Veil({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [booting, setBooting] = useState(true);
  useScrollReset(pathname);

  useEffect(() => {
    const t = setTimeout(() => setBooting(false), 520);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[9997] bg-ink transition-[clip-path,opacity] duration-700 ease-[cubic-bezier(.83,0,.17,1)]"
        style={{
          clipPath: booting ? "inset(0 0 0 0)" : "inset(0 0 100% 0)",
          opacity: booting ? 1 : 0,
        }}
      />
      <div
        key={pathname}
        className="motion-safe:animate-[pageIn_.7s_cubic-bezier(.16,1,.3,1)_both]"
      >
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
