"use client";

/* eslint-disable @next/next/no-img-element -- static export: plain <img> with explicit sizes */

// Interactive widgets for the premium pages. Each one works by keyboard and touch,
// and still makes sense with reduced motion.

import Link from "next/link";
import { useState } from "react";
import { Icon } from "./Icon";

const serif = "font-[family-name:var(--font-serif)] font-normal tracking-[-0.015em]";

/* ---------- "Not sure where to start?" problem picker ---------- */

export type PickerService = { slug: string; title: string; color: string; problems: string[] };

export function ProblemPicker({ services }: { services: PickerService[] }) {
  // Mix the problems from every service, round-robin, so the list does not read as grouped answers.
  const longest = Math.max(...services.map((s) => s.problems.length));
  const chips: { key: string; slug: string; text: string }[] = [];
  for (let i = 0; i < longest; i++) {
    for (const s of services) {
      if (s.problems[i]) chips.push({ key: `${s.slug}-${i}`, slug: s.slug, text: s.problems[i] });
    }
  }
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (k: string) => setPicked((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));

  const scores = services
    .map((s) => ({ ...s, score: picked.filter((k) => chips.find((c) => c.key === k)?.slug === s.slug).length }))
    .sort((a, b) => b.score - a.score);
  const top = scores[0];
  const max = Math.max(1, ...scores.map((s) => s.score));

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-14">
      <div>
        <p className="text-[0.95rem] font-medium text-black/75" id="picker-help">
          Tap everything that sounds like your store. Pick as many as you like.
        </p>
        <ul className="mt-5 grid gap-2.5 sm:grid-cols-2" aria-describedby="picker-help">
          {chips.map((c) => {
            const on = picked.includes(c.key);
            const color = services.find((s) => s.slug === c.slug)?.color;
            return (
              <li key={c.key}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(c.key)}
                  className={`group flex h-full w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-[0.95rem] font-medium leading-snug transition-all duration-300 ${
                    on ? "border-black text-black shadow-[0_8px_24px_rgb(0_0_0/0.12)]" : "border-black/15 bg-white text-black/90 hover:border-black/50"
                  }`}
                  style={on ? { background: color } : undefined}
                >
                  <span
                    aria-hidden="true"
                    className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border transition-all ${
                      on ? "border-black bg-black text-white" : "border-black/30"
                    }`}
                  >
                    {on && <Icon name="check" className="h-3 w-3" strokeWidth={3} />}
                  </span>
                  {c.text}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-3xl bg-ink-black p-7 text-white sm:p-9">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-white/55">Where we would start</p>
          <div aria-live="polite" className="mt-4 min-h-[5.5rem]">
            {top.score === 0 ? (
              <p className={`${serif} text-[1.7rem] leading-tight text-white/50`}>Pick a problem and we&apos;ll point you to the right team.</p>
            ) : (
              <p key={top.slug} className={`${serif} ds-word-in text-[2rem] leading-tight`}>
                <span style={{ color: top.color }}>{top.title}</span>
              </p>
            )}
          </div>
          <ul className="mt-6 space-y-3">
            {scores.map((s) => (
              <li key={s.slug}>
                <div className="flex justify-between text-[0.8rem] text-white/70">
                  <span>{s.title}</span>
                  <span>{s.score}</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full origin-left rounded-full transition-transform duration-700 ease-[cubic-bezier(.2,.7,.1,1)]"
                    style={{ background: s.color, transform: `scaleX(${s.score / max})` }}
                  />
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            {top.score > 0 && (
              <Link
                href={`/services/${top.slug}/`}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-black transition-colors hover:bg-pop-pink"
              >
                See {top.title}
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
            )}
            {picked.length > 0 && (
              <button
                type="button"
                onClick={() => setPicked([])}
                className="min-h-12 rounded-full border border-white/25 px-5 text-sm text-white/80 hover:border-white"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Projects or managed: a two-way switch ---------- */

export function ModelSwitch({
  projects,
  managed,
  color = "#ff4f8b",
  dark = false,
}: {
  projects: string[];
  managed: string[];
  color?: string;
  dark?: boolean;
}) {
  const [mode, setMode] = useState<"projects" | "managed">("projects");
  const list = mode === "projects" ? projects : managed;
  const copy = {
    projects: "A defined piece of work with an agreed scope, timeline and cost.",
    managed: "Ongoing support each month, with a plan, a change log and a plain-English report.",
  };
  return (
    <div>
      <div
        role="tablist"
        aria-label="Ways to work"
        className={`relative inline-grid grid-cols-2 rounded-full p-1.5 ${dark ? "bg-white/10" : "bg-black/[0.06]"}`}
      >
        <span
          aria-hidden="true"
          className="absolute top-1.5 bottom-1.5 left-1.5 w-[calc(50%-0.375rem)] rounded-full transition-transform duration-500 ease-[cubic-bezier(.2,.7,.1,1)]"
          style={{ background: color, transform: mode === "managed" ? "translateX(100%)" : "none" }}
        />
        {(["projects", "managed"] as const).map((m) => (
          <button
            key={m}
            role="tab"
            type="button"
            aria-selected={mode === m}
            aria-controls="model-panel"
            onClick={() => setMode(m)}
            className={`relative z-10 min-h-11 rounded-full px-6 text-sm font-semibold transition-colors ${
              mode === m ? "text-black" : dark ? "text-white/70" : "text-black/60"
            }`}
          >
            {m === "projects" ? "One-off project" : "Monthly managed"}
          </button>
        ))}
      </div>
      <div id="model-panel" role="tabpanel" aria-live="polite" className="mt-8">
        <p className={`max-w-md ${dark ? "text-white/70" : "text-black/65"}`}>{copy[mode]}</p>
        <ul key={mode} className="mt-6 grid gap-3 sm:grid-cols-2">
          {list.map((item, i) => (
            <li
              key={item}
              className={`ds-word-in flex items-center gap-3 rounded-2xl border p-4 ${
                dark ? "border-white/15 bg-white/[0.04] text-white" : "border-black/10 bg-white text-black"
              }`}
              style={{ animationDelay: `${i * 60}ms`, animationFillMode: "both" }}
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-black" style={{ background: color }}>
                <Icon name="check" className="h-4 w-4" strokeWidth={2.5} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Service pills that swap which service's projects and managed options are shown. */
export function ModelsExplorer({
  services,
}: {
  services: { slug: string; title: string; color: string; projects: string[]; managed: string[] }[];
}) {
  const [i, setI] = useState(0);
  const s = services[i];
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
      <ul className="flex flex-wrap gap-2 lg:flex-col lg:items-start" aria-label="Choose a service">
        {services.map((sv, n) => (
          <li key={sv.slug}>
            <button
              type="button"
              aria-pressed={n === i}
              onClick={() => setI(n)}
              className={`${serif} text-left text-[1.3rem] transition-all duration-300 lg:text-[1.7rem] ${
                n === i ? "text-white lg:translate-x-3" : "text-white/40 hover:text-white/75"
              }`}
            >
              <span
                aria-hidden="true"
                className="mr-3 inline-block h-2.5 w-2.5 rounded-full align-middle transition-transform"
                style={{ background: sv.color, transform: n === i ? "scale(1)" : "scale(0)" }}
              />
              {sv.title}
            </button>
          </li>
        ))}
      </ul>
      <div key={s.slug} className="ds-word-in rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-10">
        <ModelSwitch projects={s.projects} managed={s.managed} color={s.color} dark />
      </div>
    </div>
  );
}

/* ---------- "Sound familiar?" tick-list on a service page ---------- */

export function FamiliarList({ problems, color, cta }: { problems: string[]; color: string; cta: string }) {
  const [ticked, setTicked] = useState<number[]>([]);
  const toggle = (i: number) => setTicked((t) => (t.includes(i) ? t.filter((x) => x !== i) : [...t, i]));
  return (
    <div>
      <ul className="grid gap-4 sm:grid-cols-2">
        {problems.map((p, i) => {
          const on = ticked.includes(i);
          return (
            <li key={p}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => toggle(i)}
                className={`group flex h-full w-full items-start gap-4 rounded-3xl border p-6 text-left transition-all duration-300 ${
                  on ? "-translate-y-1 border-black text-black shadow-[0_18px_40px_rgb(0_0_0/0.12)]" : "border-black/12 bg-white text-black/90 hover:border-black/40"
                }`}
                style={on ? { background: color } : undefined}
              >
                <span
                  aria-hidden="true"
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 transition-all duration-300 ${
                    on ? "rotate-0 border-black bg-black text-white" : "-rotate-90 border-black/25"
                  }`}
                >
                  <Icon name="check" className={`h-4 w-4 transition-opacity ${on ? "opacity-100" : "opacity-0"}`} strokeWidth={3} />
                </span>
                <span className="text-[1.05rem] leading-snug">{p}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div aria-live="polite" className="mt-8 flex min-h-14 flex-wrap items-center gap-5">
        {ticked.length > 0 ? (
          <>
            <p className={`${serif} ds-word-in text-[1.5rem] text-black`}>
              {ticked.length === problems.length ? "All of them? " : `${ticked.length} of ${problems.length}. `}
              <span className="italic">That&apos;s what we fix.</span>
            </p>
            <Link
              href="/book-a-consultation/"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-black px-6 text-sm font-semibold text-white transition-colors hover:bg-pop-pink hover:text-black"
            >
              {cta}
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </>
        ) : (
          <p className="font-medium text-black/75">Tap the ones that sound like your store.</p>
        )}
      </div>
    </div>
  );
}

/* ---------- Free audit checklist with a progress ring ---------- */

export function AuditExplorer({ items }: { items: [string, string][] }) {
  const [seen, setSeen] = useState<number[]>([0]);
  const [open, setOpen] = useState(0);
  const pick = (i: number) => {
    setOpen(i);
    setSeen((s) => (s.includes(i) ? s : [...s, i]));
  };
  const pct = seen.length / items.length;
  const C = 2 * Math.PI * 52;
  return (
    <div className="grid gap-10 sm:grid-cols-[auto_1fr] sm:items-start">
      <div className="relative mx-auto grid h-40 w-40 place-items-center sm:sticky sm:top-28">
        <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="60" cy="60" r="52" fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="6" />
          <circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            stroke="url(#audit-grad)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - pct)}
            className="transition-[stroke-dashoffset] duration-700 ease-[cubic-bezier(.2,.7,.1,1)]"
          />
          <defs>
            <linearGradient id="audit-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ff4f8b" />
              <stop offset="0.5" stopColor="#b9a7ff" />
              <stop offset="1" stopColor="#7fe0c8" />
            </linearGradient>
          </defs>
        </svg>
        <p className="text-center">
          <span className={`${serif} block text-5xl text-white`}>
            {seen.length}/{items.length}
          </span>
          <span className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-white/55">checks seen</span>
        </p>
      </div>
      <ol className="border-t border-white/15">
        {items.map(([title, text], i) => {
          const on = open === i;
          return (
            <li key={title} className="border-b border-white/15">
              <button
                type="button"
                aria-expanded={on}
                onClick={() => pick(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && pick(i)}
                className="flex w-full items-center gap-5 py-5 text-left"
              >
                <span
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border text-[0.7rem] transition-all duration-300 ${
                    seen.includes(i) ? "border-pop-mint bg-pop-mint text-black" : "border-white/30 text-white/50"
                  }`}
                >
                  {seen.includes(i) ? <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} /> : i + 1}
                </span>
                <span className={`${serif} text-[1.5rem] transition-colors ${on ? "text-white" : "text-white/60"}`}>{title}</span>
              </button>
              <div className={`grid transition-all duration-500 ${on ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <p className="overflow-hidden pl-12 text-white/65">{text}</p>
              </div>
            </li>
          );
        })}
      </ol>
      {seen.length === items.length && (
        <p aria-live="polite" className="ds-word-in text-white/80 sm:col-span-2">
          That&apos;s the whole audit.{" "}
          <Link href="/free-audit/" className="font-semibold text-pop-pink underline underline-offset-4">
            Request yours, free
          </Link>
          .
        </p>
      )}
    </div>
  );
}

/* ---------- "Inside each service": pick a service, see everything it includes ---------- */

export type ExplorerService = {
  slug: string;
  title: string;
  short: string;
  headline: string;
  intro: string;
  includes: { title: string; text: string }[];
  outcomes: string[];
  image: string;
  alt: string;
  color: string;
};

export function ServiceExplorer({ services }: { services: ExplorerService[] }) {
  const [i, setI] = useState(0);
  const s = services[i];
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,0.5fr)_minmax(0,1fr)] lg:gap-14">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <ul
          role="tablist"
          aria-label="Choose a service"
          className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-white/12 lg:px-0 lg:pb-0"
        >
          {services.map((sv, n) => {
            const on = n === i;
            return (
              <li key={sv.slug} className="shrink-0 lg:border-b lg:border-white/12">
                <button
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="service-panel"
                  onClick={() => setI(n)}
                  className={`group relative flex w-full items-center gap-4 rounded-full border px-4 py-2.5 text-left transition-all duration-300 lg:rounded-none lg:border-0 lg:px-0 lg:py-5 ${
                    on ? "border-transparent text-black lg:text-white" : "border-white/15 text-white/55 hover:text-white"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 -z-0 rounded-full lg:hidden ${on ? "opacity-100" : "opacity-0"}`}
                    style={{ background: sv.color }}
                  />
                  <span className="relative hidden w-7 text-[0.7rem] font-semibold tracking-[0.16em] lg:block" style={{ color: on ? sv.color : undefined }}>
                    0{n + 1}
                  </span>
                  <span className={`${serif} relative min-w-0 flex-1 text-left text-[1.05rem] leading-tight whitespace-nowrap transition-transform duration-300 lg:text-[1.35rem] lg:whitespace-normal ${on ? "lg:translate-x-2" : ""}`}>
                    {sv.title}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`relative ml-auto hidden h-9 w-9 shrink-0 place-items-center rounded-full text-black transition-all duration-300 lg:grid ${on ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
                    style={{ background: sv.color }}
                  >
                    <Icon name="arrow" className="h-4 w-4" />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div id="service-panel" role="tabpanel" aria-live="polite" key={s.slug} className="ds-word-in">
        <div className="relative aspect-[16/8] overflow-hidden rounded-[28px]">
          <img src={s.image} alt={s.alt} loading="lazy" className="h-full w-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
          <div className="absolute right-6 bottom-6 left-6 sm:right-9 sm:bottom-8 sm:left-9">
            <span className="rounded-full px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-black" style={{ background: s.color }}>
              {s.includes.length} services inside
            </span>
            <p className={`${serif} mt-4 max-w-xl text-[clamp(1.7rem,3vw,2.6rem)] leading-[1.05] text-white`}>{s.headline}</p>
          </div>
        </div>
        <p className="mt-8 max-w-2xl text-lg text-white/70">{s.intro}</p>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {s.includes.map((x, n) => (
            <li
              key={x.title}
              className="ds-word-in group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.06]"
              style={{ animationDelay: `${n * 50}ms`, animationFillMode: "both" }}
            >
              <div className="flex items-start gap-4">
                <span className="mt-0.5 text-[0.7rem] font-semibold tracking-[0.14em]" style={{ color: s.color }}>
                  {String(n + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-semibold text-white">{x.title}</p>
                  <p className="mt-1.5 text-[0.92rem] leading-relaxed text-white/60">{x.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8 rounded-2xl p-6 text-black sm:p-7" style={{ background: s.color }}>
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-black/60">What you get</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {s.outcomes.map((o) => (
              <li key={o} className="flex gap-2.5 text-[0.95rem] leading-snug">
                <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.75} />
                {o}
              </li>
            ))}
          </ul>
        </div>

        <Link
          href={`/services/${s.slug}/`}
          className="group mt-8 inline-flex min-h-14 items-center gap-4 rounded-full bg-white py-2 pr-2 pl-7 font-semibold text-black transition-colors hover:bg-pop-pink"
        >
          Explore {s.title}
          <span className="grid h-10 w-10 -rotate-45 place-items-center rounded-full bg-black text-white transition-transform duration-500 group-hover:rotate-0">
            <Icon name="arrow" className="h-4 w-4" />
          </span>
        </Link>
      </div>
    </div>
  );
}
