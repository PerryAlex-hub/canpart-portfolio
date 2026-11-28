"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";
import { useInView } from "@/lib/hooks";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Any = any;

/* ── Reveal ───────────────────────────────────────────────────── */

export function Reveal({
  children,
  as: Tag = "div",
  variant = "rise",
  delay = 0,
  className = "",
  style,
}: {
  children: ReactNode;
  as?: ElementType;
  variant?: "rise" | "clip" | "scale";
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const attr = variant === "rise" ? "" : variant;
  const El = Tag as Any;
  return (
    <El
      ref={ref}
      data-reveal={attr || ""}
      data-inview={inView ? "true" : "false"}
      className={className}
      style={{ ["--reveal-delay" as string]: `${delay}ms`, ...style }}
    >
      {children}
    </El>
  );
}

/* ── Kinetic word-by-word text ───────────────────────────────── */

export function Kinetic({
  text,
  as: Tag = "span",
  className = "",
  stagger = 42,
  delay = 0,
  style,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  stagger?: number;
  delay?: number;
  style?: CSSProperties;
}) {
  const { ref, inView } = useInView<HTMLSpanElement>({ amount: 0.2 });
  const words = text.split(" ");
  const El = Tag as Any;
  return (
    <El ref={ref} data-inview={inView ? "true" : "false"} className={className} style={style}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="kinetic-word">
          <span style={{ ["--w-delay" as string]: `${delay + i * stagger}ms` }}>
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </El>
  );
}

/* ── Magnetic hover ──────────────────────────────────────────── */

export function Magnetic({
  children,
  strength = 0.34,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let raf = 0;
    const cur = { x: 0, y: 0 };
    const tgt = { x: 0, y: 0 };

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tgt.x = (e.clientX - (r.left + r.width / 2)) * strength;
      tgt.y = (e.clientY - (r.top + r.height / 2)) * strength;
    };
    const leave = () => {
      tgt.x = 0;
      tgt.y = 0;
    };
    const tick = () => {
      cur.x += (tgt.x - cur.x) * 0.14;
      cur.y += (tgt.y - cur.y) * 0.14;
      el.style.transform = `translate3d(${cur.x.toFixed(2)}px, ${cur.y.toFixed(2)}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [strength]);

  return (
    <span ref={ref} className={`inline-block will-change-transform ${className}`}>
      {children}
    </span>
  );
}

/* ── Smart image with LQIP ───────────────────────────────────── */

export function Shot({
  src,
  lqip,
  alt,
  className = "",
  imgClassName = "",
  ratio,
  sizes,
  priority = false,
  style,
}: {
  src: string;
  lqip?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  ratio?: number;
  sizes?: string;
  priority?: boolean;
  style?: CSSProperties;
}) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (imgRef.current?.complete) setLoaded(true);
  }, []);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio: ratio ? `${ratio}` : undefined, ...style }}
    >
      {lqip && (
        <div
          aria-hidden
          className="absolute inset-0 scale-110 bg-cover bg-center blur-xl transition-opacity duration-700"
          style={{ backgroundImage: `url(${lqip})`, opacity: loaded ? 0 : 1 }}
        />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        onLoad={() => setLoaded(true)}
        className={`relative h-full w-full object-cover transition-opacity duration-700 ${
          loaded ? "opacity-100" : "opacity-0"
        } ${imgClassName}`}
      />
    </div>
  );
}

/* ── Section heading ─────────────────────────────────────────── */

export function SectionLabel({
  children,
  index,
  className = "",
}: {
  children: ReactNode;
  index?: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <span className="h-px w-10 shrink-0" style={{ background: "var(--accent)" }} />
      {index && <span className="t-label text-bone/40">{index}</span>}
      <span className="t-label text-bone/70">{children}</span>
    </div>
  );
}

/* ── Section ─────────────────────────────────────────────────────
   One rhythm for the whole page: a hairline, a number, a name, then
   room to breathe. Progression you can feel without shouting labels. */

export function Section({
  index,
  label,
  tone = "ink",
  children,
  className = "",
  id,
}: {
  index: string;
  label: string;
  tone?: "ink" | "raised";
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`relative ${tone === "raised" ? "bg-ink-2" : "bg-ink"} py-20 md:py-32 ${className}`}
    >
      <div className="px-gutter">
        <div className="mb-10 flex items-baseline gap-4 border-t border-bone/10 pt-5 md:mb-14">
          <span className="t-label text-gold">{index}</span>
          <span className="t-label text-bone/40">{label}</span>
        </div>
        {children}
      </div>
    </section>
  );
}

/* ── Marquee ─────────────────────────────────────────────────── */

export function Marquee({
  items,
  duration = 40,
  reverse = false,
  separator = "✦",
  className = "",
  itemClassName = "",
}: {
  items: readonly string[];
  duration?: number;
  reverse?: boolean;
  separator?: string;
  className?: string;
  itemClassName?: string;
}) {
  const run = [...items, ...items];
  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className="marquee-track"
        data-dir={reverse ? "reverse" : undefined}
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        {run.map((item, i) => (
          <span key={i} className={`flex shrink-0 items-center ${itemClassName}`}>
            <span>{item}</span>
            <span aria-hidden className="mx-6 opacity-40 md:mx-10">
              {separator}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Arrow link ──────────────────────────────────────────────── */

export function ArrowLabel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`group/al inline-flex items-center gap-2 ${className}`}>
      <span>{children}</span>
      <svg
        viewBox="0 0 16 16"
        aria-hidden
        className="h-3 w-3 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover/al:translate-x-1 group-hover/al:-translate-y-1"
      >
        <path d="M4 12L12 4M12 4H5.5M12 4V10.5" stroke="currentColor" strokeWidth="1.6" fill="none" />
      </svg>
    </span>
  );
}
