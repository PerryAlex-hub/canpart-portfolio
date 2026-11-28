"use client";

import Link from "next/link";
import { useState } from "react";
import { education, experience, interests, languages, site, softSkills, tools } from "@/data/site";
import { allShots, projects } from "@/data/projects";
import { ArrowLabel, Kinetic, Magnetic, Marquee, Reveal, SectionLabel, Shot } from "./primitives";

export function About() {
  const [openOrg, setOpenOrg] = useState(0);

  return (
    <>
      {/* ── Masthead ───────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden px-gutter pb-16 pt-32 md:pb-24 md:pt-40">
        <div aria-hidden className="absolute inset-0 -z-10 mesh-glow opacity-60" />
        <SectionLabel index="Studio">About</SectionLabel>

        <Kinetic
          as="h1"
          text="Pharmacist by degree."
          className="t-display mt-6 block text-[clamp(2.25rem,8.4vw,6.5rem)] leading-[0.86]"
        />
        <Kinetic
          as="p"
          text="Designer by practice."
          delay={220}
          className="t-display block text-[clamp(2.25rem,8.4vw,6.5rem)] leading-[0.86]"
          style={{ color: "var(--color-cyan)" }}
        />

        <div className="mt-12 grid gap-10 border-t border-bone/[.1] pt-10 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <p className="max-w-[56ch] text-[1.0625rem] leading-relaxed text-bone/75 md:text-[1.15rem]">
              {site.summary}
            </p>
            <p className="mt-6 max-w-[56ch] text-bone/55">
              I work independently as {site.brand} and alongside organisations as a design lead — the kind of role
              where you set the direction once and then defend it across every poster, post and print file the team
              ships afterwards.
            </p>
          </Reveal>

          <Reveal delay={140} className="md:col-span-4 md:col-start-9">
            <dl className="space-y-5">
              <Fact label="Based in" value={site.locationLong} />
              <Fact label="Practising since" value="2020" />
              <Fact label="Languages" value={languages.map((l) => `${l.name} (${l.level})`).join(", ")} />
              <Fact label="Status" value={site.availability} accent />
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ── Work-sample band ───────────────────────────────────── */}
      <section aria-hidden className="border-y border-bone/[.08] py-6">
        <div className="edge-fade-x overflow-hidden">
          <div className="marquee-track" style={{ ["--marquee-duration" as string]: "70s" }}>
            {[...allShots.slice(0, 18), ...allShots.slice(0, 18)].map((s, i) => (
              <span key={i} className="mx-2 block w-[112px] shrink-0 md:w-[150px]">
                <Shot src={s.thumb} lqip={s.lqip} alt="" ratio={1} className="rounded-sm opacity-60" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Experience ─────────────────────────────────────────── */}
      <section className="px-gutter py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-3">
            <SectionLabel index="I">Experience</SectionLabel>
            <Reveal delay={100}>
              <p className="t-meta mt-6 max-w-[24ch] text-bone/40">
                Five organisations. Two of them I built the visual direction for from nothing.
              </p>
            </Reveal>
          </div>

          <ul className="md:col-span-9">
            {experience.map((e, i) => {
              const isOpen = openOrg === i;
              return (
                <li key={e.org} className="border-t border-bone/[.1] last:border-b">
                  <button
                    type="button"
                    onClick={() => setOpenOrg(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="group grid w-full grid-cols-12 items-baseline gap-3 py-6 text-left md:py-8"
                  >
                    <span className="t-label col-span-3 text-bone/30 md:col-span-2">{e.years}</span>
                    <span
                      className="t-display-tight col-span-9 text-[clamp(1.25rem,3.4vw,2.25rem)] leading-tight transition-colors duration-500 md:col-span-6"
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
                      <div className="grid grid-cols-12 gap-3 pb-8">
                        <p className="t-meta col-span-3 text-bone/30 md:col-span-2">{e.period}</p>
                        <ul className="col-span-9 space-y-3 md:col-span-8">
                          {e.bullets.map((b) => (
                            <li key={b} className="flex gap-3 text-bone/65">
                              <span className="mt-[0.6em] h-px w-4 shrink-0" style={{ background: e.accent }} />
                              <span className="leading-relaxed">{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── Toolkit + skills ───────────────────────────────────── */}
      <section className="border-t border-bone/[.08] px-gutter py-20 md:py-28">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-6">
            <SectionLabel index="II">Toolkit</SectionLabel>
            <ul className="mt-8 border-t border-bone/[.1]">
              {tools.map((t, i) => (
                <Reveal
                  key={t.name}
                  as="li"
                  delay={i * 60}
                  className="group flex items-baseline justify-between gap-4 border-b border-bone/[.1] py-4 transition-colors"
                >
                  <span className="t-display-tight text-[clamp(1.1rem,2.6vw,1.75rem)] transition-colors duration-400 group-hover:text-cyan">
                    {t.name}
                  </span>
                  <span className="t-meta text-right text-bone/35">{t.note}</span>
                </Reveal>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <SectionLabel index="III">Strengths</SectionLabel>
            <Reveal delay={100}>
              <ul className="mt-8 flex flex-wrap gap-2">
                {softSkills.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-bone/15 px-4 py-2 text-sm text-bone/65 transition-colors hover:border-cyan/50 hover:text-bone"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={180} className="mt-12">
              <SectionLabel index="IV">Education</SectionLabel>
              <ul className="mt-8 space-y-6">
                {education.map((ed) => (
                  <li key={ed.school} className="border-l pl-5" style={{ borderColor: "var(--color-cyan)" }}>
                    <p className="t-meta text-bone/35">{ed.period}</p>
                    <p className="mt-1 font-medium text-bone">{ed.school}</p>
                    <p className="text-sm text-bone/55">{ed.detail}</p>
                    <p className="t-meta mt-1 text-bone/30">{ed.place}</p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={240} className="mt-12">
              <SectionLabel index="V">Outside the work</SectionLabel>
              <p className="mt-6 text-bone/55">{interests.join(" · ")}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Method ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-t border-bone/[.08] py-20 md:py-28">
        <div aria-hidden className="absolute inset-0 mesh-glow opacity-40" />
        <div className="relative px-gutter">
          <SectionLabel index="VI">Method</SectionLabel>
          <div className="mt-10 grid gap-px bg-bone/[.08] md:grid-cols-4">
            {[
              { n: "01", t: "Listen", d: "Understand the message before touching a canvas. What must the viewer feel, and in what order?" },
              { n: "02", t: "Constrain", d: "Find the real limit — the crop, the print stock, the three seconds of attention — and design to it." },
              { n: "03", t: "Systemise", d: "Build the grid, the palette and the type rules once, so every later piece is a decision already made." },
              { n: "04", t: "Finish", d: "Bleed, fold, export, hand off. The work isn't done until it survives production." },
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 80} className="bg-ink p-7 md:p-8">
                <span className="t-label" style={{ color: "var(--color-cyan)" }}>
                  {s.n}
                </span>
                <h3 className="t-display-tight mt-4 text-[1.5rem]">{s.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-bone/55">{s.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────── */}
      <section className="border-t border-bone/[.08] py-6">
        <Marquee
          items={projects.map((p) => p.title)}
          duration={52}
          separator="·"
          className="t-display text-[clamp(1.5rem,4.5vw,3rem)] text-bone/[.12]"
        />
      </section>

      <section className="px-gutter py-20 text-center md:py-28">
        <Magnetic strength={0.16}>
          <Link href="/work/" className="group inline-block">
            <span className="t-label text-bone/40">See it applied</span>
            <span className="t-display mt-4 block text-[clamp(2.25rem,9vw,6.5rem)] leading-[0.86] transition-colors duration-500 group-hover:text-cyan">
              The work
            </span>
            <span className="t-label mt-5 inline-flex text-bone/50">
              <ArrowLabel>Eight case studies</ArrowLabel>
            </span>
          </Link>
        </Magnetic>
      </section>
    </>
  );
}

function Fact({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="border-b border-bone/[.08] pb-4">
      <dt className="t-label mb-2 text-bone/30">{label}</dt>
      <dd className="text-sm leading-snug" style={{ color: accent ? "var(--color-emerald)" : "rgba(242,239,231,.8)" }}>
        {value}
      </dd>
    </div>
  );
}
