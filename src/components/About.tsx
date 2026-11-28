"use client";

import Link from "next/link";
import { useState } from "react";
import { education, experience, languages, site, softSkills, tools } from "@/data/site";
import { allShots } from "@/data/projects";
import { Kinetic, Magnetic, Reveal, Shot } from "./primitives";

export function About() {
  const [open, setOpen] = useState(0);

  return (
    <>
      <section className="relative isolate overflow-hidden px-gutter pb-14 pt-28 md:pb-20 md:pt-36">
        <div aria-hidden className="absolute inset-0 -z-10 warm-glow opacity-70" />

        <Kinetic
          as="h1"
          text="Pharmacist by degree."
          className="t-display block text-[clamp(2rem,8.6vw,6.5rem)] leading-[0.86]"
        />
        <Kinetic
          as="p"
          text="Designer by practice."
          delay={200}
          className="t-display block text-[clamp(2rem,8.6vw,6.5rem)] leading-[0.86] text-gold"
        />

        <div className="mt-10 grid gap-8 border-t border-bone/10 pt-8 md:grid-cols-12">
          <p className="max-w-[44ch] text-[1.0625rem] leading-relaxed text-bone/70 md:col-span-6">{site.summary}</p>
          <dl className="grid grid-cols-2 gap-5 md:col-span-5 md:col-start-8">
            <Fact label="Based in" value={site.location} />
            <Fact label="Since" value="2020" />
            <Fact label="Languages" value={languages.map((l) => l.name).join(", ")} />
            <Fact label="Status" value="Open to work" accent />
          </dl>
        </div>
      </section>

      <section aria-hidden className="border-y border-bone/10 py-5">
        <div className="edge-fade-x overflow-hidden">
          <div className="marquee-track" style={{ ["--marquee-duration" as string]: "70s" }}>
            {[...allShots.slice(0, 18), ...allShots.slice(0, 18)].map((s, i) => (
              <span key={i} className="mx-2 block w-[104px] shrink-0 md:w-[140px]">
                <Shot src={s.thumb} lqip={s.lqip} alt="" ratio={1} className="opacity-55" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="px-gutter py-16 md:py-24">
        <p className="t-label mb-8 text-bone/35">Experience</p>
        <ul>
          {experience.map((e, i) => {
            const isOpen = open === i;
            return (
              <li key={e.org} className="border-t border-bone/10 last:border-b">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="grid w-full grid-cols-12 items-baseline gap-3 py-5 text-left md:py-7"
                >
                  <span className="t-label col-span-3 text-bone/30 md:col-span-2">{e.years}</span>
                  <span
                    className="t-display-tight col-span-9 text-[clamp(1.15rem,3.4vw,2.1rem)] transition-colors duration-500 md:col-span-6"
                    style={{ color: isOpen ? e.accent : undefined }}
                  >
                    {e.org}
                  </span>
                  <span className="col-span-9 col-start-4 text-sm text-bone/45 md:col-span-4 md:col-start-auto md:text-right">
                    {e.role}
                  </span>
                </button>

                <div
                  className="grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(.16,1,.3,1)]"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <ul className="space-y-2.5 pb-7 md:ml-[16.6667%] md:pl-3">
                      {e.bullets.map((b) => (
                        <li key={b} className="flex gap-3 text-sm leading-relaxed text-bone/60">
                          <span className="mt-[0.65em] h-px w-3 shrink-0" style={{ background: e.accent }} />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Toolkit / strengths / education */}
      <section className="border-t border-bone/10 px-gutter py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="t-label mb-5 text-bone/35">Toolkit</p>
            <ul className="flex flex-wrap gap-2">
              {tools.map((t) => (
                <li key={t.name} className="shrink-0 whitespace-nowrap rounded-full border border-bone/15 px-3.5 py-1.5 text-sm text-bone/65">
                  {t.name}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="t-label mb-5 text-bone/35">Strengths</p>
            <ul className="flex flex-wrap gap-2">
              {softSkills.map((s) => (
                <li key={s} className="shrink-0 whitespace-nowrap rounded-full border border-bone/15 px-3.5 py-1.5 text-sm text-bone/65">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="t-label mb-5 text-bone/35">Education</p>
            <ul className="space-y-5">
              {education.map((ed) => (
                <li key={ed.school} className="border-l border-gold pl-4">
                  <p className="t-meta text-bone/35">{ed.period}</p>
                  <p className="mt-1 text-sm font-medium text-bone">{ed.school}</p>
                  <p className="text-sm text-bone/55">{ed.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-bone/10 px-gutter py-16 text-center md:py-24">
        <Magnetic strength={0.16}>
          <Link href="/work/" className="group inline-block">
            <span className="t-display block text-[clamp(2rem,9vw,6rem)] leading-[0.86] transition-colors duration-500 group-hover:text-gold">
              The work
            </span>
          </Link>
        </Magnetic>
      </section>
    </>
  );
}

function Fact({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="border-b border-bone/10 pb-3">
      <dt className="t-label mb-1.5 text-bone/30">{label}</dt>
      <dd className="text-sm" style={{ color: accent ? "var(--color-gold)" : "rgba(244,239,228,.8)" }}>
        {value}
      </dd>
    </div>
  );
}
