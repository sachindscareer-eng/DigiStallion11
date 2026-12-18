/* eslint-disable @next/next/no-img-element -- static export: plain <img> with explicit sizes */
import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { AuditExplorer } from "@/components/interactive";
import {
  Counter,
  ExpandingVideo,
  HorizontalScroll,
  LineReveal,
  ParallaxField,
  Reveal,
  RotatingWord,
  ScrollWords,
  Spotlight,
  Tilt,
} from "@/components/motion";
import { Aurora, CircleBadge, depth, display, Kicker, PButton, serif } from "@/components/premium";
import { Container } from "@/components/ui";
import { mediaFor, pop } from "@/content/media";
import { models } from "@/content/models";
import { liveServices } from "@/content/services";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "DigiStallion | Your Ecommerce Growth Partner",
  description:
    "UK ecommerce growth and digital marketing agency for Shopify, WooCommerce and Amazon-led brands: performance marketing, websites, SEO, creative, retention and operations.",
  path: "/",
});

export default function HomePage() {
  return (
    <div className="bg-ink-black text-white">
      <Hero />
      <Ribbon />
      <ExpandingVideo src="/media/palette.mp4" poster="/media/palette-poster.webp" label="One team for your whole store">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-white/75">Marketing · Creative · Tech · Operations</p>
        <p className={`${serif} mx-auto mt-6 max-w-4xl text-[clamp(2.4rem,6vw,5.6rem)] leading-[1] text-white`}>
          One team for your store, your ads <span className="italic text-pop-pink">and</span> your customers.
        </p>
      </ExpandingVideo>
      <Statement />
      <Numbers />
      <ServicesRail />
      <Paths />
      <FirstMonth />
      <Platforms />
      <WaysToWork />
      <Audit />
      <TradeStallion />
      <FinalCta />
    </div>
  );
}

/* ---------- 1. Hero ---------- */

function Hero() {
  return (
    <ParallaxField aria-labelledby="hero-title" className="ds-grain relative isolate overflow-hidden">
      <Aurora />
      <Container className="relative grid min-h-[calc(100svh-72px)] grid-cols-1 items-center gap-14 py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:py-10">
        <div>
          <Reveal variant="fade">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] py-1.5 pr-4 pl-2 text-[0.8rem] text-white/80 backdrop-blur-md">
              <span className="relative grid h-5 w-5 place-items-center">
                <span className="absolute h-full w-full animate-ping rounded-full bg-pop-mint/60 motion-reduce:hidden" />
                <span className="h-2 w-2 rounded-full bg-pop-mint" />
              </span>
              UK-based · Ecommerce only
            </span>
          </Reveal>
          <LineReveal
            as="h1"
            id="hero-title"
            delay={150}
            className={`${serif} mt-8 text-[clamp(2.9rem,6vw,5.4rem)] leading-[0.98] tracking-[-0.035em] !text-white`}
            lines={[
              "Helping ecommerce",
              <>
                brands{" "}
                <RotatingWord words={["grow", "launch", "scale", "sell more"]} colors={[pop.pink, pop.sun, pop.mint, pop.lilac]} />
              </>,
              <span key="o" className="ds-gradient-text italic">
                online.
              </span>,
            ]}
          />
          <Reveal delay={600}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/70">
              Performance marketing, Shopify and WooCommerce websites, SEO, creative, email and day-to-day ecommerce
              support, from one UK-based team.
            </p>
          </Reveal>
          <Reveal delay={750}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <PButton href="/book-a-consultation/" variant="light">
                Book a consultation
              </PButton>
              <PButton href="/free-audit/" variant="glass">
                Get a free audit
              </PButton>
            </div>
          </Reveal>
        </div>

        <HeroCollage />
      </Container>

      <div className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex" aria-hidden="true">
        <span className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/45">Scroll</span>
        <span className="relative h-12 w-px overflow-hidden bg-white/15">
          <span className="ds-scroll-cue absolute inset-x-0 top-0 h-1/2 bg-white" />
        </span>
      </div>
    </ParallaxField>
  );
}

/** Layered photos and UI cards that drift with the mouse. Decoration only. */
function HeroCollage() {
  return (
    <Reveal variant="scale" delay={300} className="relative hidden h-[560px] lg:block">
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[64%]" style={depth(-26)}>
          <img
            src="/media/skincare-pink.webp"
            alt=""
            width={1280}
            height={1280}
            className="aspect-[4/5] w-full rounded-[28px] object-cover shadow-[0_40px_80px_rgb(0_0_0/0.55)]"
          />
        </div>
        <div className="absolute bottom-0 left-0 w-[52%]" style={depth(34)}>
          <img
            src="/media/hoodies.webp"
            alt=""
            width={1280}
            height={848}
            className="aspect-[4/3] w-full rounded-[24px] object-cover shadow-[0_40px_80px_rgb(0_0_0/0.55)] ring-1 ring-white/10"
          />
        </div>

        {/* A plain report card: shapes only, no made-up numbers. */}
        <div className="absolute top-[38%] left-[2%] w-56" style={depth(52)}>
          <div className="ds-float rounded-2xl border border-white/15 bg-white/[0.08] p-4 shadow-2xl backdrop-blur-xl">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-white/60">Monthly report</p>
            <div className="mt-3 flex h-16 items-end gap-1.5">
              {[0.5, 0.8, 0.6, 0.95, 0.7, 1, 0.85].map((h, i) => (
                <span
                  key={i}
                  className="ds-bar w-full rounded-sm bg-gradient-to-t from-pop-pink to-pop-lilac"
                  style={{ height: `${h * 100}%`, animationDelay: `${i * -0.4}s` }}
                />
              ))}
            </div>
            <p className="mt-3 text-[0.75rem] text-white/75">In plain English, every month</p>
          </div>
        </div>

        <div className="absolute top-[8%] left-[18%]" style={depth(70)}>
          <span className="ds-float flex items-center gap-2 rounded-full bg-pop-sun px-4 py-2 text-[0.75rem] font-semibold text-black shadow-xl [animation-delay:-2s]">
            <Icon name="mail" className="h-4 w-4" /> Basket recovery: on
          </span>
        </div>
        <div className="absolute right-[4%] bottom-[18%]" style={depth(60)}>
          <span className="ds-float flex items-center gap-2 rounded-full bg-pop-mint px-4 py-2 text-[0.75rem] font-semibold text-black shadow-xl [animation-delay:-4s]">
            <Icon name="shield" className="h-4 w-4" /> Tracking checked
          </span>
        </div>
      </div>
    </Reveal>
  );
}

/* ---------- 2. Ribbon ---------- */

function Ribbon() {
  const words = ["Performance marketing", "Shopify & WooCommerce", "Organic growth & SEO", "Creative & content", "Email & retention", "Ecommerce operations"];
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {words.map((w) => (
        <span key={w} className={`${serif} flex items-center gap-10 px-10 text-[1.8rem] whitespace-nowrap sm:text-[2.4rem]`}>
          {w}
          <span className="ds-spin inline-block text-xl text-pop-pink">✦</span>
        </span>
      ))}
    </div>
  );
  return (
    <section aria-label="What we do" className="overflow-hidden border-y border-white/10 py-6">
      <div className="ds-marquee flex w-max text-white/85">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}

/* ---------- 3. Statement that lights up as you scroll ---------- */

function Statement() {
  return (
    <section aria-label="About DigiStallion" className="relative py-28 sm:py-40">
      <Container className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <Kicker light>Who we are</Kicker>
          <ScrollWords
            className={`${serif} mt-8 text-[clamp(1.9rem,3.6vw,3.3rem)] leading-[1.18] text-white`}
            accent={["without", "full", "in-house", "team"]}
            text="DigiStallion is a UK-based ecommerce growth agency. We give online brands the marketing, creative, technical and operations specialists they need, without the cost of a full in-house team."
          />
        </div>
        <div className="flex justify-center">
          <CircleBadge href="/free-audit/" text="Free ecommerce audit · Let's talk · " label="Request a free ecommerce audit" />
        </div>
      </Container>
    </section>
  );
}

/* ---------- 4. Honest numbers (facts about how we work, not results) ---------- */

function Numbers() {
  const items: [number, string, string][] = [
    [6, "Specialist services", pop.pink],
    [3, "Ways to work with us", pop.sun],
    [1, "UK-based team", pop.mint],
    [2, "Companies: your store and your marketplaces", pop.lilac],
  ];
  return (
    <section aria-label="DigiStallion in numbers" className="border-y border-white/10">
      <Container>
        <ul className="grid grid-cols-2 lg:grid-cols-4">
          {items.map(([n, label, color], i) => (
            <li key={label} className={`border-white/10 px-2 py-12 sm:px-8 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
              <Reveal delay={i * 100}>
                <Counter to={n} className={`${serif} block text-[clamp(3.5rem,7vw,6rem)] leading-none`} />
                <span aria-hidden="true" className="mt-4 block h-1 w-10 rounded-full" style={{ background: color }} />
                <p className="mt-4 max-w-[14rem] text-sm text-white/65">{label}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- 5. Services: a row that slides sideways as you scroll ---------- */

function ServicesRail() {
  return (
    <div className="py-24 lg:py-0">
      <HorizontalScroll id="services" label="Our services">
        <div className="flex w-[min(86vw,440px)] shrink-0 snap-start flex-col justify-center pr-6">
          <Kicker light>Our services</Kicker>
          <h2 className={`${serif} mt-6 text-[clamp(3rem,6vw,5.4rem)] leading-[0.98] !text-white`}>
            Build, grow <span className="italic text-pop-pink">&amp;</span> run.
          </h2>
          <p className="mt-6 max-w-sm text-white/65">
            Six specialist areas for online stores. Keep scrolling to see each one, or jump straight in.
          </p>
          <div className="mt-8">
            <PButton href="/services/" variant="glass">
              All services
            </PButton>
          </div>
        </div>
        {liveServices.map((s, i) => {
          const m = mediaFor(s.slug);
          return (
            <Link
              key={s.slug}
              href={`/services/${s.slug}/`}
              data-cursor="Explore"
              className="group block w-[min(82vw,400px)] shrink-0 snap-start"
            >
              <Spotlight color="255 255 255" className="flex h-[min(72svh,620px)] flex-col rounded-[28px] border border-white/10 bg-ink-900">
                <div className="relative h-[52%] overflow-hidden rounded-t-[28px]">
                  <img
                    src={m.image}
                    alt={m.alt}
                    width={m.width}
                    height={m.height}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.7,.1,1)] group-hover:scale-110"
                  />
                  <span className="absolute top-5 left-5 rounded-full px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-black" style={{ background: m.color }}>
                    0{i + 1}
                  </span>
                </div>
                <div className="relative z-10 flex flex-1 flex-col p-7">
                  <h3 className={`${serif} text-[1.9rem] leading-tight !text-white`}>{s.title}</h3>
                  <p className="mt-3 text-[0.95rem] text-white/65">{s.short}</p>
                  <div className="mt-auto flex items-center justify-between pt-6">
                    <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/75">Explore</span>
                    <span
                      aria-hidden="true"
                      className="grid h-12 w-12 -rotate-45 place-items-center rounded-full text-black transition-transform duration-500 group-hover:rotate-0"
                      style={{ background: m.color }}
                    >
                      <Icon name="arrow" className="h-5 w-5" />
                    </span>
                  </div>
                </div>
              </Spotlight>
            </Link>
          );
        })}
        <div className="flex w-[min(70vw,320px)] shrink-0 snap-start items-center justify-center">
          <Link
            href="/services/"
            className="group grid aspect-square w-56 place-items-center rounded-full border border-white/20 text-center transition-all duration-500 hover:scale-105 hover:border-transparent hover:bg-pop-pink hover:text-black"
          >
            <span>
              <span className={`${serif} block text-3xl`}>All services</span>
              <Icon name="arrow" className="mx-auto mt-3 h-6 w-6 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </HorizontalScroll>
    </div>
  );
}

/* ---------- 6. Where to start ---------- */

function Paths() {
  const paths = [
    {
      kicker: "Launch",
      title: "Launch your online store",
      text: "A fast Shopify or WooCommerce store, with tracking, payments and email set up properly from day one.",
      href: "/solutions/launch-your-online-store/",
      img: "/media/vases-teal.webp",
      alt: "Teal and white ceramic vases on a shelf",
      color: pop.mint,
    },
    {
      kicker: "Grow",
      title: "Grow your ecommerce sales",
      text: "Paid media, SEO, conversion and retention planned together, so more visitors turn into profitable orders.",
      href: "/solutions/grow-ecommerce-sales/",
      img: "/media/hoodies.webp",
      alt: "A rail of hoodies in rainbow colours",
      color: pop.sun,
    },
    {
      kicker: "Go direct",
      title: "Expand beyond Amazon",
      text: "Build your own store and customer list, while our sister company keeps your marketplaces strong.",
      href: "/solutions/expand-beyond-amazon/",
      img: "/media/skincare-set.webp",
      alt: "A pink skincare product range laid out on a table",
      color: pop.pink,
    },
  ];
  return (
    <section aria-labelledby="paths-title" className="rounded-t-[40px] bg-cream py-24 text-black sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Kicker>Where to start</Kicker>
            <LineReveal id="paths-title" className={`${display} mt-6 !text-black`} lines={["Wherever your", <span key="s" className="italic">store is today.</span>]} />
          </div>
          <Reveal>
            <PButton href="/solutions/" variant="outline-dark">
              All solutions
            </PButton>
          </Reveal>
        </div>
        <ul className="mt-16 grid gap-10 md:grid-cols-3 md:gap-6">
          {paths.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 140}>
                <Tilt>
                  <Link href={p.href} data-cursor="View" className="group block">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[28px]">
                      <img
                        src={p.img}
                        alt={p.alt}
                        width={1280}
                        height={854}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.7,.1,1)] group-hover:scale-110"
                      />
                      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <span className="absolute top-5 left-5 rounded-full px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-black" style={{ background: p.color }}>
                        {p.kicker}
                      </span>
                      <h3 className={`${serif} absolute right-6 bottom-6 left-6 text-[1.9rem] leading-tight !text-white`}>{p.title}</h3>
                    </div>
                    <p className="mt-5 text-black/65">{p.text}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-black">
                      See how we help
                      <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                    </span>
                  </Link>
                </Tilt>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- 7. First month: cards that stack as you scroll (a typical start, not a promise) ---------- */

function FirstMonth() {
  const steps = [
    { when: "Week 1", title: "Listen and audit", text: "We learn your goals and margins, and check tracking, store and ad accounts.", color: pop.pink, icon: "search" as const },
    { when: "Week 2", title: "Agree the plan", text: "A short written plan: what changes first, who does it and how we measure it.", color: pop.sun, icon: "flag" as const },
    { when: "Weeks 3–4", title: "First changes live", text: "The quickest, highest-impact fixes go live, from tracking to product pages.", color: pop.mint, icon: "bolt" as const },
    { when: "Every month", title: "Report and adjust", text: "A plain-English report of what we did and what changed, and what comes next.", color: pop.lilac, icon: "chart" as const },
  ];
  return (
    <section aria-labelledby="month-title" className="rounded-b-[40px] bg-cream pb-24 text-black sm:pb-32">
      <Container className="grid gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Kicker>How it starts</Kicker>
          <LineReveal id="month-title" className={`${display} mt-6 !text-black`} lines={["Your first", <span key="m" className="italic">month with us.</span>]} />
          <p className="mt-6 max-w-sm text-black/65">No long onboarding. A clear plan in week two, and changes live before the month is out.</p>
          <div className="mt-8">
            <PButton href="/how-we-work/" variant="dark">
              How we work
            </PButton>
          </div>
        </div>
        <ol className="relative">
          {steps.map((s, i) => (
            <li key={s.title} className="sticky mb-8 last:mb-0" style={{ top: `${110 + i * 26}px` }}>
              <div
                className="flex min-h-[300px] flex-col rounded-[32px] p-8 shadow-[0_-12px_40px_rgb(0_0_0/0.08)] sm:p-10"
                style={{ background: s.color }}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-black px-3.5 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white">{s.when}</span>
                  <span className={`${serif} text-6xl leading-none text-black/25`}>0{i + 1}</span>
                </div>
                <div className="mt-auto pt-12">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-black/10">
                    <Icon name={s.icon} className="h-7 w-7" />
                  </span>
                  <h3 className={`${serif} mt-6 text-[2.2rem] leading-tight !text-black`}>{s.title}</h3>
                  <p className="mt-3 max-w-md text-black/75">{s.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* ---------- 8. Who we help and the platforms we use (names as text: no badges unless held) ---------- */

function Platforms() {
  const platforms = ["Shopify", "WooCommerce", "Google Ads", "Merchant Center", "Meta", "Google Analytics 4", "Amazon", "eBay"];
  const audience = ["Established ecommerce brands", "Shopify store owners", "WooCommerce retailers", "Amazon brands going direct", "Multichannel retailers", "Manufacturers and wholesalers"];
  const row = (items: string[], hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((p) => (
        <span key={p} className={`${serif} ds-outline flex items-center gap-12 px-12 text-[clamp(3rem,7vw,6.5rem)] leading-none whitespace-nowrap`}>
          {p}
          <span aria-hidden="true" className="h-3 w-3 rounded-full bg-pop-pink" />
        </span>
      ))}
    </div>
  );
  return (
    <section aria-labelledby="platforms-title" className="overflow-hidden py-24 sm:py-32">
      <Container className="grid gap-10 lg:grid-cols-2 lg:items-end">
        <div>
          <Kicker light>Who we help</Kicker>
          <LineReveal id="platforms-title" className={`${display} mt-6 !text-white`} lines={["Built for brands", <span key="a" className="italic text-pop-mint">already trading.</span>]} />
        </div>
        <Reveal>
          <p className="max-w-lg text-white/65">
            Our clients have products that sell and customers who come back. We build, connect and run the platforms they
            rely on, and make sure they all report the same numbers.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {audience.map((a) => (
              <li key={a} className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/80 transition-colors hover:border-pop-mint hover:bg-pop-mint hover:text-black">
                {a}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
      <p className="sr-only">Platforms we work with: {platforms.join(", ")}.</p>
      <div className="mt-20 space-y-4" aria-hidden="true">
        <div className="ds-marquee flex w-max">
          {row(platforms, false)}
          {row(platforms, true)}
        </div>
        <div className="ds-marquee-rev flex w-max">
          {row([...platforms].reverse(), false)}
          {row([...platforms].reverse(), true)}
        </div>
      </div>
    </section>
  );
}

/* ---------- 9. Ways to work ---------- */

function WaysToWork() {
  const colors = [pop.pink, pop.sun, pop.mint];
  const rgb = ["255 79 139", "255 210 63", "127 224 200"];
  return (
    <section aria-labelledby="ways-title" className="py-24 sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Kicker light>How we work</Kicker>
            <LineReveal id="ways-title" className={`${display} mt-6 !text-white`} lines={["Work with us", <span key="w" className="italic">your way.</span>]} />
          </div>
          <Reveal>
            <PButton href="/how-we-work/" variant="glass">
              How we work
            </PButton>
          </Reveal>
        </div>
        <ol className="mt-16 grid gap-5 md:grid-cols-3">
          {models.map((m, i) => (
            <li key={m.slug}>
              <Reveal delay={i * 120} className="h-full">
                <Spotlight color={rgb[i]} strength={0.22} className="h-full rounded-[28px] border border-white/10 bg-ink-900 transition-colors duration-500 hover:border-white/25">
                  <Link href={`/how-we-work/${m.slug}/`} className="relative z-10 flex h-full flex-col p-8 sm:p-9">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl text-black" style={{ background: colors[i] }}>
                      <Icon name={m.icon} className="h-7 w-7" />
                    </span>
                    <h3 className={`${serif} mt-8 text-[2.2rem] !text-white`}>{m.title}</h3>
                    <p className="mt-3 text-white/70">{m.summary}</p>
                    <p className="mt-4 text-sm text-white/50">
                      <span className="font-semibold text-white/80">Suits: </span>
                      {m.suits}
                    </p>
                    <span className="mt-auto flex items-center gap-2 pt-10 text-[0.7rem] font-semibold uppercase tracking-[0.2em]" style={{ color: colors[i] }}>
                      Find out more <Icon name="arrow" className="h-4 w-4" />
                    </span>
                  </Link>
                </Spotlight>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-sm text-white/50">
          Pricing depends on scope.{" "}
          <Link href="/contact/" className="text-white underline underline-offset-4">
            Ask us about pricing
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}

/* ---------- 10. Free audit ---------- */

function Audit() {
  const items: [string, string][] = [
    ["Tracking", "Are GA4, Google Ads and Meta recording sales correctly?"],
    ["Site speed", "How quickly do key pages load on mobile?"],
    ["Product pages", "Do images, copy and reviews answer buyer questions?"],
    ["Checkout", "Where do shoppers drop out before paying?"],
    ["Paid media", "Where is ad spend going, and what is it returning?"],
    ["Email flows", "Are basket, welcome and post-purchase emails in place?"],
  ];
  return (
    <section aria-labelledby="audit-title" className="ds-grain relative overflow-hidden border-t border-white/10 py-24 sm:py-32">
      <Container className="grid gap-16 lg:grid-cols-2">
        <div>
          <Kicker light color={pop.mint}>
            Free ecommerce audit
          </Kicker>
          <LineReveal id="audit-title" className={`${display} mt-6 !text-white`} lines={["See where your", <span key="l" className="ds-gradient-text italic">sales are leaking.</span>]} />
          <Reveal>
            <p className="mt-6 max-w-md text-white/65">
              A written review of your store and marketing from an ecommerce specialist, with the changes we would make
              first. No obligation.
            </p>
            <div className="relative mt-10 aspect-video overflow-hidden rounded-[28px]">
              <video
                className="h-full w-full object-cover"
                src="/media/blush.mp4"
                poster="/media/blush-poster.webp"
                autoPlay
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
              />
            </div>
            <div className="mt-10">
              <PButton href="/free-audit/" variant="pink">
                Request a free audit
              </PButton>
            </div>
          </Reveal>
        </div>
        <Reveal delay={150}>
          <p className="mb-8 text-sm text-white/55">What we check. Tap each one.</p>
          <AuditExplorer items={items} />
        </Reveal>
      </Container>
    </section>
  );
}

/* ---------- 11. Sister company ---------- */

function TradeStallion() {
  return (
    <section aria-labelledby="ts-title" className="bg-ink-black px-5 pb-24 sm:px-8 sm:pb-32">
      <Reveal variant="scale">
        <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[36px] bg-cream p-10 text-black sm:p-16">
          <span aria-hidden="true" className="ds-blob ds-blob-b -top-24 -right-24 h-80 w-80 bg-pop-sun opacity-60" />
          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div>
              <Kicker color={pop.sun}>Our sister company</Kicker>
              <h2 id="ts-title" className={`${display} mt-6 !text-black`}>
                Selling on Amazon <span className="italic">or eBay too?</span>
              </h2>
            </div>
            <div>
              <p className="text-lg text-black/70">
                TradeStallion manages marketplace accounts: listings, advertising, stock and account health. Together we
                cover your own store and the marketplaces, so your brand grows in both places without the two clashing.
              </p>
              <div className="mt-8">
                <PButton href={site.tradeStallionUrl} variant="dark" external>
                  Visit TradeStallion
                </PButton>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- 12. Final call to action ---------- */

function FinalCta() {
  return (
    <ParallaxField aria-labelledby="cta-title" className="ds-grain relative isolate overflow-hidden border-t border-white/10 py-32 text-center sm:py-44">
      <Aurora soft />
      <Container>
        <Kicker light center>
          Let&apos;s work together
        </Kicker>
        <LineReveal
          id="cta-title"
          className={`${serif} mx-auto mt-8 text-[clamp(3.4rem,10vw,9rem)] leading-[0.92] tracking-[-0.04em] !text-white`}
          lines={["Let's find what's", <span key="h" className="ds-gradient-text italic">holding you back.</span>]}
        />
        <Reveal delay={300}>
          <p className="mx-auto mt-8 max-w-xl text-lg text-white/65">
            Tell us about your store and we&apos;ll send a clear, practical review of where the quickest gains are.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <PButton href="/free-audit/" variant="light">
              Request a free audit
            </PButton>
            <PButton href="/book-a-consultation/" variant="glass">
              Book a consultation
            </PButton>
          </div>
        </Reveal>
      </Container>
    </ParallaxField>
  );
}
