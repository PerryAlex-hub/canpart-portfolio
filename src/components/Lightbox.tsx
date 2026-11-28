"use client";

import { useCallback, useEffect, useState } from "react";
import type { Shot as ShotType } from "@/data/projects";
import { Shot } from "./primitives";
import { useSmoothScroll } from "@/lib/scroll";

export function Lightbox({
  images,
  index,
  onClose,
  onIndex,
  accent,
}: {
  images: ShotType[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
  accent: string;
}) {
  const open = index !== null;
  const { stop, start } = useSmoothScroll();
  const [entered, setEntered] = useState(false);

  const next = useCallback(() => {
    if (index === null) return;
    onIndex((index + 1) % images.length);
  }, [index, images.length, onIndex]);

  const prev = useCallback(() => {
    if (index === null) return;
    onIndex((index - 1 + images.length) % images.length);
  }, [index, images.length, onIndex]);

  useEffect(() => {
    if (!open) {
      setEntered(false);
      return;
    }
    const t = requestAnimationFrame(() => setEntered(true));
    stop();
    document.documentElement.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(t);
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      start();
    };
  }, [open, onClose, next, prev, stop, start]);

  if (!open || index === null) return null;
  const img = images[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={img.caption ?? "Artwork"}
      className="fixed inset-0 z-[9990] flex flex-col bg-ink/96 backdrop-blur-2xl transition-opacity duration-400"
      style={{ opacity: entered ? 1 : 0 }}
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-gutter py-5">
        <span className="t-label" style={{ color: accent }}>
          {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="t-label flex items-center gap-2 text-bone/60 transition-colors hover:text-bone"
        >
          Close
          <span aria-hidden className="relative block h-3 w-3 rotate-45">
            <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
            <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
          </span>
        </button>
      </div>

      <div
        className="relative flex flex-1 items-center justify-center px-gutter pb-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={prev}
          aria-label="Previous"
          className="absolute left-2 z-10 flex h-14 w-10 items-center justify-center text-bone/40 transition-colors hover:text-bone md:left-6"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
            <path d="M15 4L7 12l8 8" stroke="currentColor" strokeWidth="1.4" fill="none" />
          </svg>
        </button>

        <div
          className="max-h-full transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
          style={{ transform: entered ? "none" : "scale(.96)" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={img.src}
            src={img.src}
            alt={img.caption ?? ""}
            className="max-h-[72svh] w-auto max-w-full object-contain"
            style={{ boxShadow: `0 40px 120px -30px ${accent}66` }}
          />
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Next"
          className="absolute right-2 z-10 flex h-14 w-10 items-center justify-center text-bone/40 transition-colors hover:text-bone md:right-6"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
            <path d="M9 4l8 8-8 8" stroke="currentColor" strokeWidth="1.4" fill="none" />
          </svg>
        </button>
      </div>

      <div className="px-gutter pb-5" onClick={(e) => e.stopPropagation()}>
        <p className="t-meta mb-3 text-center text-bone/50">{img.caption}</p>
        <div className="edge-fade-x overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="mx-auto flex w-max gap-2">
            {images.map((im, i) => (
              <button
                key={im.src}
                type="button"
                onClick={() => onIndex(i)}
                aria-label={`View ${i + 1}`}
                className="h-14 w-14 shrink-0 overflow-hidden rounded-sm transition-all duration-400"
                style={{ opacity: i === index ? 1 : 0.35, outline: i === index ? `1px solid ${accent}` : "none" }}
              >
                <Shot src={im.thumb} lqip={im.lqip} alt="" ratio={1} className="h-full w-full" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
