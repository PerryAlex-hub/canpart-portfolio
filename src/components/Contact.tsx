"use client";

import { useEffect, useRef, useState } from "react";
import { disciplines, site, socials } from "@/data/site";
import { ArrowLabel, Kinetic, Magnetic, Reveal, SectionLabel } from "./primitives";
import { lerp } from "@/lib/hooks";

export function Contact() {
  const [copied, setCopied] = useState<string | null>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const [time, setTime] = useState("--:--");

  /* local time in Nigeria (WAT, UTC+1) */
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const wat = new Date(now.getTime() + (now.getTimezoneOffset() + 60) * 60000);
      setTime(
        `${String(wat.getHours()).padStart(2, "0")}:${String(wat.getMinutes()).padStart(2, "0")}:${String(
          wat.getSeconds(),
        ).padStart(2, "0")}`,
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const copy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      setCopied(null);
    }
  };

  return (
    <>
      <section className="relative isolate flex min-h-[86svh] flex-col justify-between overflow-hidden px-gutter pb-12 pt-32 md:pt-40">
        <div aria-hidden className="absolute inset-0 -z-10 mesh-glow" />
        <Orbit />

        <div>
          <SectionLabel index="Contact">Say hello</SectionLabel>
          <Kinetic
            as="h1"
            text="Tell me what"
            className="t-display mt-6 block text-[clamp(2.5rem,11vw,8.5rem)] leading-[0.84]"
          />
          <Kinetic
            as="p"
            text="you're building."
            delay={200}
            className="t-display block text-[clamp(2.5rem,11vw,8.5rem)] leading-[0.84]"
            style={{ color: "var(--color-cyan)" }}
          />
        </div>

        <div className="mt-14 grid gap-10 border-t border-bone/[.1] pt-10 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="max-w-[42ch] text-[1.05rem] leading-relaxed text-bone/70">
              Brand identity, event campaigns, social systems, publication and print. Send a brief, a half-formed
              idea or a deadline — whichever you have.
            </p>
            <p className="t-meta mt-6 inline-flex items-center gap-2 text-emerald">
              <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald" />
              {site.availability}
            </p>
          </Reveal>

          <ul className="md:col-span-7">
            {socials.map((s, i) => (
              <Reveal key={s.label} as="li" delay={i * 90} className="border-t border-bone/[.1] last:border-b">
                <div className="flex flex-wrap items-center justify-between gap-4 py-5">
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    data-cursor="Open"
                    className="group min-w-0 flex-1"
                  >
                    <span className="t-label block text-bone/30">{s.label}</span>
                    <span className="t-display-tight mt-2 block break-all text-[clamp(1.05rem,2.8vw,1.85rem)] leading-tight transition-colors duration-400 group-hover:text-cyan">
                      {s.handle}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copy(s.handle, s.label)}
                    className="t-label shrink-0 rounded-full border border-bone/15 px-4 py-2 text-bone/50 transition-colors hover:border-bone/50 hover:text-bone"
                  >
                    {copied === s.label ? "Copied ✓" : "Copy"}
                  </button>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Service strip ──────────────────────────────────────── */}
      <section className="border-t border-bone/[.08] px-gutter py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel index="I">What to brief me on</SectionLabel>
          </div>
          <ul className="grid gap-px bg-bone/[.08] md:col-span-8 md:grid-cols-2">
            {disciplines.map((d, i) => (
              <Reveal key={d} as="li" delay={i * 50} className="bg-ink px-5 py-5">
                <span className="t-label mr-3 text-bone/25">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-bone/75">{d}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Footer strip ───────────────────────────────────────── */}
      <section className="border-t border-bone/[.08] px-gutter py-12">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="t-label mb-2 text-bone/30">Local time — {site.location}</p>
            <span ref={clock} className="t-display text-[clamp(2.25rem,7vw,4.5rem)] tabular-nums leading-none">
              {time}
            </span>
          </div>
          <Magnetic strength={0.28}>
            <a
              href={`mailto:${site.email}?subject=Project%20enquiry`}
              data-cursor="Email"
              className="inline-flex items-center gap-3 rounded-full bg-bone px-8 py-5 text-ink transition-colors duration-500 hover:bg-cyan"
            >
              <span className="t-label">Start the conversation</span>
              <ArrowLabel>
                <span className="sr-only">Email</span>
              </ArrowLabel>
            </a>
          </Magnetic>
        </div>
      </section>
    </>
  );
}

/* Decorative orbiting rings — CSS only, cheap, and nothing blinks. */
function Orbit() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(pointer: coarse)").matches) return;
    const cur = { x: 0, y: 0 };
    const tgt = { x: 0, y: 0 };
    let raf = 0;
    const move = (e: PointerEvent) => {
      tgt.x = (e.clientX / innerWidth - 0.5) * 60;
      tgt.y = (e.clientY / innerHeight - 0.5) * 60;
    };
    const tick = () => {
      cur.x = lerp(cur.x, tgt.x, 0.06);
      cur.y = lerp(cur.y, tgt.y, 0.06);
      el.style.transform = `translate3d(${cur.x.toFixed(1)}px, ${cur.y.toFixed(1)}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute right-[-18vw] top-[8vh] -z-10 hidden aspect-square w-[62vw] md:block"
    >
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="absolute inset-0 rounded-full border"
          style={{
            inset: `${i * 7}%`,
            borderColor: i % 2 ? "rgba(63,184,232,.13)" : "rgba(242,101,34,.10)",
            animation: `orbit ${26 + i * 9}s linear infinite${i % 2 ? " reverse" : ""}`,
            transform: `rotate(${i * 18}deg)`,
          }}
        />
      ))}
      <style jsx>{`
        @keyframes orbit {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
