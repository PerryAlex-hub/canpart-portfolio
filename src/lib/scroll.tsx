"use client";

import Lenis from "lenis";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type ScrollState = {
  lenis: Lenis | null;
  /** px/frame, signed */
  velocity: number;
  /** absolute scroll offset in px */
  scroll: number;
};

const ScrollCtx = createContext<{ get: () => ScrollState; stop: () => void; start: () => void }>({
  get: () => ({ lenis: null, velocity: 0, scroll: 0 }),
  stop: () => {},
  start: () => {},
});

export function useSmoothScroll() {
  return useContext(ScrollCtx);
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const state = useRef<ScrollState>({ lenis: null, velocity: 0, scroll: 0 });
  const [, force] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.6,
      syncTouch: false,
      lerp: 0.085,
    });

    state.current.lenis = lenis;
    force((n) => n + 1);

    const onScroll = (e: { velocity: number; scroll: number }) => {
      state.current.velocity = e.velocity;
      state.current.scroll = e.scroll;
    };
    lenis.on("scroll", onScroll);

    let raf = 0;
    const tick = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      state.current.lenis = null;
    };
  }, []);

  const api = useRef({
    get: () => state.current,
    stop: () => state.current.lenis?.stop(),
    start: () => state.current.lenis?.start(),
  });

  return <ScrollCtx.Provider value={api.current}>{children}</ScrollCtx.Provider>;
}

/** Scroll to top on route change, without a smooth animation. */
export function useScrollReset(key: string) {
  const { get } = useSmoothScroll();
  useEffect(() => {
    const l = get().lenis;
    if (l) l.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [key, get]);
}
