"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/site";
import { Magnetic } from "./primitives";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 420 && y > last && !open);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, "")));

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)]"
        style={{ transform: hidden ? "translateY(-110%)" : "none" }}
      >
        <div
          className={`transition-all duration-500 ${
            scrolled ? "border-b border-bone/[.07] bg-ink/70 backdrop-blur-xl" : "border-b border-transparent"
          }`}
        >
          <div className="flex items-center justify-between px-gutter py-4 md:py-5">
            <Link href="/" className="group flex items-baseline gap-3" aria-label={`${site.name}, home`}>
              <span className="t-display text-[1.05rem] tracking-[-0.03em] md:text-[1.2rem]">
                {site.brand}
              </span>
              <span className="t-label hidden text-bone/40 transition-colors group-hover:text-bone/70 sm:inline">
                {site.shortName}
              </span>
            </Link>

            <nav className="hidden items-center gap-1 md:flex">
              {navLinks.map((l) => (
                <Magnetic key={l.href} strength={0.22}>
                  <Link
                    href={l.href}
                    className="relative px-4 py-2 t-label transition-colors duration-300"
                    style={{ color: isActive(l.href) ? "var(--accent)" : undefined }}
                  >
                    {isActive(l.href) && (
                      <span
                        aria-hidden
                        className="absolute left-1/2 top-1 h-1 w-1 -translate-x-1/2 rounded-full"
                        style={{ background: "var(--accent)" }}
                      />
                    )}
                    <span className={isActive(l.href) ? "" : "text-bone/55 hover:text-bone"}>{l.label}</span>
                  </Link>
                </Magnetic>
              ))}
              <Magnetic strength={0.28}>
                <Link
                  href="/contact/"
                  className="ml-3 inline-flex items-center gap-2 rounded-full border border-bone/20 px-5 py-2.5 t-label transition-all duration-500 hover:border-transparent hover:bg-bone hover:text-ink"
                >
                  <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald" />
                  Available
                </Link>
              </Magnetic>
            </nav>

            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative z-50 flex h-10 w-10 items-center justify-center md:hidden"
            >
              <span className="relative block h-3 w-6">
                <span
                  className="absolute left-0 block h-px w-full bg-bone transition-all duration-400 ease-[cubic-bezier(.16,1,.3,1)]"
                  style={{ top: open ? "50%" : 0, transform: open ? "rotate(45deg)" : "none" }}
                />
                <span
                  className="absolute left-0 block h-px w-full bg-bone transition-all duration-400 ease-[cubic-bezier(.16,1,.3,1)]"
                  style={{ bottom: open ? "50%" : 0, transform: open ? "rotate(-45deg)" : "none" }}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* mobile sheet */}
      <div
        className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-gutter pb-10 pt-28 transition-[clip-path] duration-800 ease-[cubic-bezier(.83,0,.17,1)] md:hidden"
        style={{ clipPath: open ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)", pointerEvents: open ? "auto" : "none" }}
        aria-hidden={!open}
      >
        <nav className="flex flex-col gap-1">
          {navLinks.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className="t-display border-b border-bone/[.08] py-5 text-[clamp(2.25rem,13vw,4rem)] transition-opacity duration-700"
              style={{
                opacity: open ? 1 : 0,
                transform: open ? "none" : "translateY(1rem)",
                transition: `opacity .6s ${80 + i * 70}ms, transform .7s cubic-bezier(.16,1,.3,1) ${80 + i * 70}ms`,
                color: isActive(l.href) ? "var(--color-gold)" : undefined,
              }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="t-meta space-y-1 text-bone/50">
          <a href={`mailto:${site.email}`} className="block link-underline">
            {site.email}
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className="block link-underline">
            {site.linkedinLabel}
          </a>
          <p className="pt-2 text-bone/30">{site.location}</p>
        </div>
      </div>
    </>
  );
}
