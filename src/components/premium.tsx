// Shared building blocks for the premium pages (home and services). Server components.

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Icon } from "./Icon";
import { Magnetic } from "./motion";

/** Style for a layer inside <ParallaxField>: depth in pixels (negative moves against the mouse). */
export function depth(px: number): CSSProperties {
  return { transform: `translate3d(calc(var(--mx, 0) * ${px}px), calc(var(--my, 0) * ${px}px), 0)` };
}

export const serif ="font-[family-name:var(--font-serif)] font-normal tracking-[-0.02em]";
export const display = `${serif} text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.02]`;

export function Kicker({ children, light = false, center = false, color }: { children: ReactNode; light?: boolean; center?: boolean; color?: string }) {
  return (
    <p
      className={`flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.24em] ${center ? "justify-center" : ""} ${
        light ? "text-white/70" : "text-black/60"
      }`}
    >
      <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: color ?? "#ff4f8b" }} />
      {children}
    </p>
  );
}

type Variant = "light" | "dark" | "glass" | "pink" | "outline-dark";

/** Pill button with an arrow disc that turns on hover; magnetic on desktop. */
export function PButton({
  href,
  children,
  variant = "light",
  external = false,
  cursor,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  cursor?: string;
}) {
  const styles: Record<Variant, { btn: string; disc: string; fill: string }> = {
    light: { btn: "bg-white text-black", disc: "bg-black text-white", fill: "bg-pop-pink" },
    dark: { btn: "bg-black text-white", disc: "bg-white text-black", fill: "bg-[#2a2a2e]" },
    glass: { btn: "border border-white/25 bg-white/[0.06] text-white backdrop-blur-md", disc: "bg-white text-black", fill: "bg-white/10" },
    pink: { btn: "bg-pop-pink text-black", disc: "bg-black text-white", fill: "bg-white" },
    "outline-dark": { btn: "border border-black/25 text-black", disc: "bg-black text-white", fill: "bg-black/[0.06]" },
  };
  const s = styles[variant];
  const inner = (
    <>
      <span aria-hidden="true" className={`absolute inset-0 origin-left scale-x-0 rounded-full transition-transform duration-500 ease-[cubic-bezier(.2,.7,.1,1)] group-hover:scale-x-100 ${s.fill}`} />
      <span className="relative">{children}</span>
      <span className={`relative grid h-10 w-10 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-0 ${external ? "" : "-rotate-45"} ${s.disc}`}>
        <Icon name={external ? "external" : "arrow"} className="h-4 w-4" />
      </span>
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </>
  );
  const cls = `group relative inline-flex min-h-14 items-center gap-4 overflow-hidden rounded-full py-2 pr-2 pl-7 text-[0.95rem] font-semibold ${s.btn}`;
  return (
    <Magnetic strength={0.25}>
      {external ? (
        <a href={href} target="_blank" rel="noopener" className={cls} data-cursor={cursor}>
          {inner}
        </a>
      ) : (
        <Link href={href} className={cls} data-cursor={cursor}>
          {inner}
        </Link>
      )}
    </Magnetic>
  );
}

/** Drifting colour blobs for dark backgrounds. Put inside a relative, overflow-hidden parent. */
export function Aurora({ className = "", soft = false }: { className?: string; soft?: boolean }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}>
      <div className="absolute inset-0" style={{ transform: "translate3d(calc(var(--mx, 0) * -40px), calc(var(--my, 0) * -40px), 0)" }}>
        <span className={`ds-blob ds-blob-a top-[-10%] left-[-5%] h-[45vw] w-[45vw] bg-pop-pink ${soft ? "opacity-25" : ""}`} />
        <span className={`ds-blob ds-blob-b right-[-10%] bottom-[-20%] h-[40vw] w-[40vw] bg-pop-lilac ${soft ? "opacity-25" : ""}`} />
        <span className={`ds-blob ds-blob-a top-[30%] right-[20%] h-[22vw] w-[22vw] bg-pop-sun opacity-30 [animation-delay:-8s] ${soft ? "!opacity-15" : ""}`} />
      </div>
      <div className="ds-gridlines absolute inset-0" />
    </div>
  );
}

/** Rotating round badge with text along its edge. */
export function CircleBadge({ href, text, label }: { href: string; text: string; label: string }) {
  return (
    <Link href={href} data-cursor="Go" className="group relative grid h-36 w-36 place-items-center rounded-full bg-white/[0.04] backdrop-blur-sm transition-transform duration-500 hover:scale-110">
      <svg viewBox="0 0 120 120" className="ds-spin absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text fill="white" fontSize="9.2" letterSpacing="2.6" style={{ textTransform: "uppercase" }}>
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <span className="grid h-14 w-14 place-items-center rounded-full bg-pop-pink text-black transition-transform duration-500 group-hover:rotate-45">
        <Icon name="arrow" className="h-5 w-5 -rotate-45" />
      </span>
      <span className="sr-only">{label}</span>
    </Link>
  );
}

/** Question-and-answer list using native <details>, so it works without JavaScript. */
export function FaqList({ items, dark = false }: { items: { q: string; a: string }[]; dark?: boolean }) {
  return (
    <div className={`border-t ${dark ? "border-white/15" : "border-black/15"}`}>
      {items.map((f) => (
        <details key={f.q} className={`ds-faq group border-b ${dark ? "border-white/15" : "border-black/15"}`}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6">
            <span className={`${serif} text-[1.35rem] leading-snug sm:text-[1.6rem] ${dark ? "text-white" : "text-black"}`}>{f.q}</span>
            <span
              aria-hidden="true"
              className={`relative grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-all duration-500 group-open:rotate-[135deg] group-open:border-transparent group-open:bg-pop-pink ${
                dark ? "border-white/25 text-white group-open:text-black" : "border-black/20 text-black"
              }`}
            >
              <span className="absolute h-px w-4 bg-current" />
              <span className="absolute h-4 w-px bg-current" />
            </span>
          </summary>
          <p className={`max-w-2xl pb-7 ${dark ? "text-white/65" : "text-black/65"}`}>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
