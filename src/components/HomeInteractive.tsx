"use client";

// Small interactive pieces for the home page. Each one still reads well with JavaScript off
// and with reduced motion (globals.css stops the animations).

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Fades and lifts its children into view the first time they scroll on screen. */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition duration-700 ease-out motion-reduce:transition-none ${
        shown ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/** Cycles through words in the hero headline. The first word is what crawlers and screen readers get. */
export function RotatingWord({ words, colors }: { words: string[]; colors: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, [words.length]);
  return (
    <span className="relative inline-block">
      <span key={i} className="ds-word-in inline-block italic" style={{ color: colors[i % colors.length] }} aria-hidden="true">
        {words[i]}
      </span>
      <span className="sr-only">{words[0]}</span>
    </span>
  );
}

export type ExplorerItem = {
  slug: string;
  title: string;
  short: string;
  includes: string[];
  image: string;
  alt: string;
  color: string;
};

/** Services list on one side, a large photo on the other that changes as you hover or tap a service. */
export function ServiceExplorer({ items }: { items: ExplorerItem[] }) {
  const [active, setActive] = useState(0);
  const current = items[active];
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
      <ol className="border-t border-white/15">
        {items.map((s, i) => {
          const on = i === active;
          return (
            <li key={s.slug} className="border-b border-white/15">
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-expanded={on}
                className="group flex w-full items-baseline gap-5 py-5 text-left"
              >
                <span className="w-6 shrink-0 text-[0.7rem] font-semibold tracking-[0.15em] text-white/45">0{i + 1}</span>
                <span
                  className="font-[family-name:var(--font-serif)] text-[clamp(1.5rem,2.6vw,2.2rem)] leading-tight transition-all duration-300"
                  style={{ color: on ? s.color : "rgb(255 255 255 / 0.85)", transform: on ? "translateX(8px)" : "none" }}
                >
                  {s.title}
                </span>
              </button>
              <div
                className={`grid transition-all duration-500 ${on ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"}`}
              >
                <div className="overflow-hidden pl-11">
                  <p className="text-white/70">{s.short}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {s.includes.map((inc) => (
                      <li key={inc} className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/80">
                        {inc}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/services/${s.slug}/`}
                    className="mt-5 inline-block border-b pb-1 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white"
                    style={{ borderColor: s.color }}
                    tabIndex={on ? 0 : -1}
                  >
                    Find out more
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="relative hidden aspect-[4/5] overflow-hidden lg:block">
        {items.map((s, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={s.slug}
            src={s.image}
            alt={i === active ? s.alt : ""}
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
              i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
            }`}
          />
        ))}
        <div
          className="absolute bottom-0 left-0 px-5 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-black transition-colors duration-500"
          style={{ background: current.color }}
        >
          0{active + 1} · {current.title}
        </div>
      </div>
    </div>
  );
}
