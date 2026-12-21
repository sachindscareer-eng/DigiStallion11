"use client";

// Motion and interaction pieces for the premium pages (home and services).
// Rules every piece follows:
// - Content is in the HTML from the start, so crawlers and screen readers get it.
// - With "reduce motion" switched on, everything shows in its final state and nothing follows the pointer.
// - Scroll and pointer work writes CSS variables or styles directly (no React re-render per frame).

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ElementType,
  type ReactNode,
  type RefObject,
} from "react";

/* ---------- Hooks ---------- */

export function useMedia(query: string, serverValue = false) {
  const subscribe = useCallback(
    (cb: () => void) => {
      const m = window.matchMedia(query);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    [query],
  );
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => serverValue);
}

export function useReducedMotion() {
  return useMedia("(prefers-reduced-motion: reduce)");
}

export function useInView<T extends Element>(once = true, rootMargin = "0px 0px -12% 0px") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, rootMargin]);
  return [ref, inView] as const;
}

/**
 * Writes the element's scroll progress (0 to 1) to its `--p` CSS variable.
 * "through": 0 when its top enters the bottom of the screen, 1 when its bottom leaves the top.
 * "pin": 0 when its top reaches the top of the screen, 1 when its bottom reaches the bottom (for sticky sections).
 */
function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  mode: "through" | "pin",
  enabled: boolean,
  onProgress?: (p: number) => void,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = mode === "pin" ? -r.top / Math.max(1, r.height - vh) : (vh - r.top) / (vh + r.height);
      const p = Math.min(1, Math.max(0, raw));
      el.style.setProperty("--p", p.toFixed(4));
      onProgress?.(p);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref, mode, enabled, onProgress]);
}

/* ---------- Reveal on scroll ---------- */

type RevealVariant = "up" | "fade" | "scale" | "left" | "right";

/** Fades its children into view the first time they scroll on screen. */
export function Reveal({
  children,
  delay = 0,
  className = "",
  variant = "up",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  variant?: RevealVariant;
  as?: ElementType;
}) {
  const [ref, shown] = useInView<HTMLDivElement>();
  const hidden: Record<RevealVariant, string> = {
    up: "translate-y-10 opacity-0",
    fade: "opacity-0",
    scale: "scale-[0.94] opacity-0",
    left: "-translate-x-10 opacity-0",
    right: "translate-x-10 opacity-0",
  };
  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition duration-[900ms] ease-[cubic-bezier(.2,.7,.1,1)] motion-reduce:transition-none ${
        shown ? "translate-x-0 translate-y-0 scale-100 opacity-100" : `${hidden[variant]} motion-reduce:transform-none motion-reduce:opacity-100`
      } ${className}`}
    >
      {children}
    </Tag>
  );
}

/** A heading whose lines slide up from behind a mask, one after another. */
export function LineReveal({
  lines,
  as: Tag = "h2",
  className = "",
  id,
  delay = 0,
}: {
  lines: ReactNode[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  id?: string;
  delay?: number;
}) {
  const [ref, shown] = useInView<HTMLDivElement>();
  return (
    <div ref={ref}>
      <Tag id={id} className={className}>
        {lines.map((line, i) => (
          <span key={i} className="-mb-[0.12em] block overflow-hidden pr-[0.12em] pb-[0.12em]">
            <span
              className={`block transition-transform duration-[1100ms] ease-[cubic-bezier(.2,.7,.1,1)] motion-reduce:transition-none ${
                shown ? "translate-y-0" : "translate-y-[110%] motion-reduce:translate-y-0"
              }`}
              style={{ transitionDelay: `${delay + i * 110}ms` }}
            >
              {line}
            </span>
            {/* A real space, so the heading's text reads "pay their" and not "paytheir" to search engines and screen readers. */}
            {i < lines.length - 1 && " "}
          </span>
        ))}
      </Tag>
    </div>
  );
}

/** Cycles through words. The first word is what crawlers and screen readers get. */
export function RotatingWord({ words, colors, className = "" }: { words: string[]; colors: string[]; className?: string }) {
  const [i, setI] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, [words.length, reduced]);
  const n = reduced ? 0 : i;
  return (
    <span className={`relative inline-block ${className}`}>
      <span key={n} className="ds-word-in inline-block italic" style={{ color: colors[n % colors.length] }} aria-hidden="true">
        {words[n]}
      </span>
      <span className="sr-only">{words[0]}</span>
    </span>
  );
}

/** A paragraph whose words light up one by one as it scrolls through the screen. */
export function ScrollWords({ text, className = "", accent = [] }: { text: string; className?: string; accent?: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  useScrollProgress(ref, "through", !reduced);
  const words = text.split(" ");
  const n = words.length;
  return (
    <p ref={ref} className={className} style={reduced ? ({ "--p": 1 } as CSSProperties) : undefined}>
      {words.map((w, i) => {
        const clean = w.replace(/[^\w']/g, "").toLowerCase();
        return (
          <span
            key={i}
            className={accent.includes(clean) ? "italic text-pop-pink" : undefined}
            style={{ opacity: `calc(0.14 + 0.86 * clamp(0, (var(--p, 0) - 0.12) / 0.42 * ${n} - ${i}, 1))` }}
          >
            {w}{" "}
          </span>
        );
      })}
    </p>
  );
}

/** Counts up to a number the first time it is seen. */
export function Counter({ to, duration = 1600, className = "" }: { to: number; duration?: number; className?: string }) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const reduced = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView || reduced) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / duration);
      setN(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, to, duration]);
  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">{reduced ? to : n}</span>
      <span className="sr-only">{to}</span>
    </span>
  );
}

/* ---------- Pointer effects ---------- */

/** Sets --mx and --my (-1 to 1) from the pointer position, for layers that drift with the mouse. */
export function ParallaxField({ children, className = "", as: Tag = "section", ...rest }: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  "aria-labelledby"?: string;
  "aria-label"?: string;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const fine = useMedia("(pointer: fine)");
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || !fine) return;
    let raf = 0;
    let tx = 0, ty = 0, x = 0, y = 0;
    const loop = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.setProperty("--mx", x.toFixed(4));
      el.style.setProperty("--my", y.toFixed(4));
      raf = Math.abs(tx - x) > 0.001 || Math.abs(ty - y) > 0.001 ? requestAnimationFrame(loop) : 0;
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      ty = ((e.clientY - r.top) / r.height) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    el.addEventListener("pointermove", onMove);
    return () => {
      el.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduced, fine]);
  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}

/** A soft glow that follows the pointer across a card. */
export function Spotlight({
  children,
  className = "",
  color = "255 255 255",
  strength = 0.14,
}: {
  children: ReactNode;
  className?: string;
  color?: string;
  strength?: number;
}) {
  return (
    <div
      className={`group/spot relative overflow-hidden ${className}`}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--sx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--sy", `${e.clientY - r.top}px`);
      }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          background: `radial-gradient(460px circle at var(--sx, 50%) var(--sy, 50%), rgb(${color} / ${strength}), transparent 45%)`,
        }}
      />
      {children}
    </div>
  );
}

/** Tilts in 3D towards the pointer. */
export function Tilt({ children, className = "", max = 7 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  return (
    <div
      ref={ref}
      className={`transition-transform duration-300 ease-out will-change-transform ${className}`}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        ref.current.style.transform = `perspective(1000px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg)`;
      }}
      onPointerLeave={() => {
        if (ref.current) ref.current.style.transform = "";
      }}
    >
      {children}
    </div>
  );
}

/** Pulls its child gently towards the pointer. */
export function Magnetic({ children, strength = 0.35, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  return (
    <span
      ref={ref}
      className={`inline-block transition-transform duration-300 ease-out ${className}`}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * strength;
        const y = (e.clientY - r.top - r.height / 2) * strength;
        ref.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      }}
      onPointerLeave={() => {
        if (ref.current) ref.current.style.transform = "";
      }}
    >
      {children}
    </span>
  );
}

/** A ring and dot that follow the mouse; links grow it, and `data-cursor="View"` shows a label. */
export function Cursor() {
  const fine = useMedia("(pointer: fine)");
  const reduced = useReducedMotion();
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const on = fine && !reduced;

  useEffect(() => {
    if (!on) return;
    const r = ring.current!;
    const d = dot.current!;
    const l = label.current!;
    let x = -100, y = -100, rx = x, ry = y, raf = 0;
    const loop = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      d.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      r.classList.remove("ds-cursor-hidden");
      d.classList.remove("ds-cursor-hidden");
      const target = (e.target as Element | null)?.closest?.("a, button, summary, label, [data-cursor]");
      const text = target?.getAttribute("data-cursor") ?? "";
      r.classList.toggle("is-hover", !!target && !text);
      r.classList.toggle("has-label", !!text);
      d.classList.toggle("ds-cursor-hidden", !!target);
      l.textContent = text;
    };
    const hide = () => {
      r.classList.add("ds-cursor-hidden");
      d.classList.add("ds-cursor-hidden");
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, [on]);

  if (!on) return null;
  return (
    <>
      <div ref={ring} aria-hidden="true" className="ds-cursor-ring ds-cursor-hidden">
        <span ref={label} />
      </div>
      <div ref={dot} aria-hidden="true" className="ds-cursor-dot ds-cursor-hidden" />
    </>
  );
}

/** A thin rainbow bar at the very top showing how far down the page you are. */
export function ScrollProgressBar() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-[linear-gradient(90deg,#ff4f8b,#b9a7ff,#7fe0c8,#ffd23f)]"
    />
  );
}

/* ---------- Scroll-driven sections ---------- */

/** A video that starts as a small rounded frame and grows to fill the screen as you scroll. */
export function ExpandingVideo({
  src,
  poster,
  children,
  label,
}: {
  src: string;
  poster: string;
  children?: ReactNode;
  label: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useScrollProgress(ref, "pin", !reduced);
  const e = "min(1, calc(var(--p, 0) * 1.6))";
  return (
    <section
      ref={ref}
      aria-label={label}
      className={`relative bg-ink-black ${reduced ? "" : "h-[230vh]"}`}
      style={reduced ? ({ "--p": 1 } as CSSProperties) : undefined}
    >
      <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            clipPath: `inset(calc((1 - ${e}) * 22%) calc((1 - ${e}) * 30%) round calc((1 - ${e}) * 40px + 0px))`,
          }}
        >
          <video
            className="h-full w-full object-cover"
            style={{ transform: `scale(calc(1.25 - ${e} * 0.25))` }}
            src={src}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/45" />
        </div>
        <div className="relative z-10 px-5 text-center" style={{ opacity: `clamp(0, (var(--p, 0) - 0.42) * 4, 1)` }}>
          {children}
        </div>
      </div>
    </section>
  );
}

/**
 * On large screens the section pins and its row of cards slides sideways as you scroll down.
 * On phones and tablets (and with reduced motion) it is a normal swipeable row.
 */
export function HorizontalScroll({ children, label, id }: { children: ReactNode; label: string; id?: string }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const wide = useMedia("(min-width: 1024px)");
  const reduced = useReducedMotion();
  const pin = wide && !reduced;

  const move = useCallback((p: number) => {
    const t = track.current;
    if (!t) return;
    const distance = Math.max(0, t.scrollWidth - window.innerWidth);
    t.style.transform = `translate3d(${(-p * distance).toFixed(1)}px, 0, 0)`;
  }, []);

  useEffect(() => {
    const s = section.current;
    const t = track.current;
    if (!s || !t) return;
    if (!pin) {
      s.style.height = "";
      t.style.transform = "";
      return;
    }
    const measure = () => {
      s.style.height = `${t.scrollWidth - window.innerWidth + window.innerHeight}px`;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pin]);

  useScrollProgress(section, "pin", pin, move);

  return (
    <section ref={section} id={id} aria-label={label} className="relative scroll-mt-20">
      <div className={pin ? "sticky top-0 flex h-svh items-center overflow-hidden" : ""}>
        <div
          ref={track}
          className={`flex gap-5 px-5 sm:px-8 ${pin ? "w-max will-change-transform lg:px-[max(2rem,calc((100vw-1200px)/2+2rem))]" : "snap-x snap-mandatory overflow-x-auto pb-6"}`}
        >
          {children}
        </div>
      </div>
    </section>
  );
}
