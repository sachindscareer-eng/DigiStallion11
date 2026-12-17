/* eslint-disable @next/next/no-img-element -- static export: plain <img> with explicit sizes */
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal, RotatingWord, ServiceExplorer, type ExplorerItem } from "@/components/HomeInteractive";
import { Icon } from "@/components/Icon";
import { Container } from "@/components/ui";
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

// Photos and clips are free Pixabay media (see public/media/CREDITS.md). They show generic products, not clients.
const pop = {
  pink: "#ff4f8b",
  sun: "#ffd23f",
  mint: "#7fe0c8",
  lilac: "#b9a7ff",
  peach: "#ffb38a",
  blush: "#ffd6e3",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Ribbon />
      <Intro />
      <WhoWeHelp />
      <Paths />
      <Services />
      <Platforms />
      <WaysToWork />
      <FirstMonth />
      <Audit />
      <TradeStallion />
      <FinalCta />
    </>
  );
}

/* ---------- Building blocks used only on this page ---------- */

const serif = "font-[family-name:var(--font-serif)] font-normal tracking-[-0.015em]";
const h2 = `${serif} text-[clamp(2.1rem,3.8vw,3.2rem)] leading-[1.08]`;

function Kicker({ children, light = false, center = false }: { children: ReactNode; light?: boolean; center?: boolean }) {
  return (
    <p
      className={`flex items-center gap-4 text-[0.7rem] font-semibold uppercase tracking-[0.22em] ${center ? "justify-center" : ""} ${
        light ? "text-white/75" : "text-black/65"
      }`}
    >
      <span className={`h-px w-10 ${light ? "bg-white/50" : "bg-black/40"}`} aria-hidden="true" />
      {children}
    </p>
  );
}

type BtnVariant = "pink" | "outline-light" | "solid-dark" | "outline-dark" | "solid-light";

function LineButton({
  href,
  children,
  variant = "outline-light",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: BtnVariant;
  external?: boolean;
}) {
  const styles: Record<BtnVariant, string> = {
    pink: "border-pop-pink bg-pop-pink text-black hover:border-white hover:bg-white",
    "solid-light": "border-white bg-white text-black hover:border-pop-pink hover:bg-pop-pink",
    "outline-light": "border-white/70 text-white hover:border-white hover:bg-white hover:text-black",
    "solid-dark": "border-black bg-black text-white hover:bg-transparent hover:text-black",
    "outline-dark": "border-black/70 text-black hover:border-black hover:bg-black hover:text-white",
  };
  const cls = `group inline-flex min-h-12 items-center justify-center gap-2.5 border px-7 text-[0.72rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-200 ${styles[variant]}`;
  const arrow = <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener" className={cls}>
        {children}
        <Icon name="external" className="h-3.5 w-3.5" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
      {arrow}
    </Link>
  );
}

function MoreLink({ href, children = "Find out more" }: { href: string; children?: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-block border-b-2 border-black pb-1 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-black transition-colors hover:border-pop-pink"
    >
      {children}
    </Link>
  );
}

/* ---------- 1. Hero: full-bleed video ---------- */

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink-black text-white">
      <video
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        src="/media/palette.mp4"
        poster="/media/palette-poster.webp"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(11_11_12/0.92)_0%,rgb(11_11_12/0.75)_45%,rgb(11_11_12/0.15)_100%)]"
      />
      <Container className="grid min-h-[calc(100svh-72px)] grid-cols-1 items-center gap-12 py-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:py-24">
        <div>
          <Kicker light>Your ecommerce growth partner</Kicker>
          <h1 className={`${serif} mt-8 text-[clamp(2.8rem,6vw,5.4rem)] leading-[1.02] !text-white`}>
            Helping ecommerce brands{" "}
            <RotatingWord words={["launch", "grow", "scale", "sell more"]} colors={[pop.pink, pop.sun, pop.mint, pop.lilac]} />{" "}
            online.
          </h1>
          <p className="mt-7 max-w-xl text-lg text-white/80">
            Performance marketing, Shopify and WooCommerce websites, SEO, creative, email and day-to-day ecommerce
            support, from one UK-based team.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <LineButton href="/book-a-consultation/" variant="pink">
              Book a consultation
            </LineButton>
            <LineButton href="/free-audit/">Get a free audit</LineButton>
          </div>
          <p className="mt-8 text-sm text-white/60">For Shopify, WooCommerce and Amazon-led brands.</p>
        </div>

        {/* Two floating product shots: decoration only. */}
        <div className="relative hidden h-[460px] lg:block" aria-hidden="true">
          <img
            src="/media/skincare-pink.webp"
            alt=""
            width={1280}
            height={1280}
            className="absolute top-0 right-0 w-[62%] rotate-3 border-[6px] border-white object-cover shadow-[0_30px_60px_rgb(0_0_0/0.45)] transition-transform duration-500 hover:rotate-0"
          />
          <img
            src="/media/hoodies.webp"
            alt=""
            width={1280}
            height={848}
            className="absolute bottom-0 left-0 w-[58%] -rotate-3 border-[6px] border-white object-cover shadow-[0_30px_60px_rgb(0_0_0/0.45)] transition-transform duration-500 hover:rotate-0"
          />
          <span className="absolute top-[46%] left-[38%] grid h-20 w-20 place-items-center rounded-full bg-pop-sun text-center text-[0.6rem] font-bold uppercase leading-tight tracking-[0.12em] text-black shadow-lg">
            UK
            <br />
            based
          </span>
        </div>
      </Container>
    </section>
  );
}

/* ---------- 2. Scrolling ribbon of what we do ---------- */

function Ribbon() {
  const words = [
    "Performance marketing",
    "Shopify & WooCommerce",
    "Organic growth & SEO",
    "Creative & content",
    "Email & retention",
    "Ecommerce operations",
  ];
  const row = (
    <div className="flex shrink-0 items-center">
      {words.map((w) => (
        <span key={w} className={`${serif} flex items-center gap-8 px-8 text-[1.6rem] whitespace-nowrap text-black sm:text-[2rem]`}>
          {w}
          <span className="text-xl text-black/70">✦</span>
        </span>
      ))}
    </div>
  );
  return (
    <section aria-label="What we do" className="overflow-hidden border-y border-black bg-pop-sun py-5">
      <div className="ds-marquee flex w-max">
        {row}
        <div aria-hidden="true" className="flex">
          {row}
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. Intro statement with a turning badge ---------- */

function Intro() {
  return (
    <section id="intro" aria-label="About DigiStallion" className="scroll-mt-20 bg-pop-blush py-24 sm:py-32">
      <Container className="relative">
        <Reveal>
          <p className={`${serif} mx-auto max-w-3xl text-center text-[clamp(1.6rem,2.8vw,2.4rem)] leading-[1.35] text-black`}>
            DigiStallion is a UK-based ecommerce growth agency. We give online brands the marketing, creative, technical
            and operations specialists they need,{" "}
            <em className="text-[#c2185b]">without the cost of a full in-house team.</em>
          </p>
        </Reveal>
        <div className="mt-12 flex justify-center lg:absolute lg:top-1/2 lg:right-0 lg:mt-0 lg:-translate-y-1/2">
          <AuditBadge />
        </div>
      </Container>
    </section>
  );
}

function AuditBadge() {
  return (
    <Link
      href="/free-audit/"
      className="group relative grid h-32 w-32 place-items-center rounded-full bg-black transition-transform hover:scale-105"
    >
      <svg viewBox="0 0 120 120" className="ds-spin absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text fill="white" fontSize="9.2" letterSpacing="2.6" style={{ textTransform: "uppercase" }}>
          <textPath href="#badge-circle">Free ecommerce audit · Let&apos;s talk · </textPath>
        </text>
      </svg>
      <span className="grid h-12 w-12 place-items-center rounded-full bg-pop-pink text-black">
        <Icon name="arrow" className="h-5 w-5 -rotate-45 transition-transform group-hover:rotate-0" />
      </span>
      <span className="sr-only">Request a free ecommerce audit</span>
    </Link>
  );
}

/* ---------- 4. Who we help (in place of a client logo wall: we show no logos we have not earned) ---------- */

function WhoWeHelp() {
  const audience: [string, string][] = [
    ["Established ecommerce brands", pop.pink],
    ["Shopify store owners", pop.mint],
    ["WooCommerce retailers", pop.sun],
    ["Amazon brands going direct", pop.lilac],
    ["Multichannel retailers", pop.peach],
    ["Manufacturers and wholesalers", pop.blush],
  ];
  return (
    <section aria-labelledby="help-title" className="bg-ink-black py-24 text-white sm:py-32">
      <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <ul className="grid grid-cols-2 border-t border-l border-white/15 sm:grid-cols-3">
            {audience.map(([a, c]) => (
              <li
                key={a}
                className="group relative flex min-h-36 items-center justify-center overflow-hidden border-r border-b border-white/15 p-5 text-center"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 translate-y-full transition-transform duration-300 group-hover:translate-y-0"
                  style={{ background: c }}
                />
                <span className="relative text-[0.95rem] font-medium text-white/85 transition-colors group-hover:text-black">{a}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={120}>
          <Kicker light>Who we help</Kicker>
          <h2 id="help-title" className={`${h2} mt-6 !text-white`}>
            Built for brands that are already trading
          </h2>
          <p className="mt-6 max-w-lg text-white/70">
            Our clients have products that sell and customers who come back. What they need is specialist help to grow
            further, without building a full marketing department.
          </p>
          <p className="mt-4 max-w-lg text-white/70">
            We work only with online retail, from our base in the UK, for brands in the UK and beyond.
          </p>
          <div className="mt-9">
            <LineButton href="/about/">About us</LineButton>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* ---------- 5. Where to start: photo cards ---------- */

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
    <section aria-labelledby="paths-title" className="bg-white py-24 sm:py-32">
      <Container>
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Kicker>Where to start</Kicker>
            <h2 id="paths-title" className={`${h2} mt-6 !text-black`}>
              Wherever your store is today
            </h2>
          </div>
          <LineButton href="/solutions/" variant="outline-dark">
            All solutions
          </LineButton>
        </Reveal>
        <ul className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
          {paths.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 120}>
                <Link href={p.href} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={p.img}
                      alt={p.alt}
                      width={1280}
                      height={850}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <span
                      className="absolute top-4 left-4 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-black"
                      style={{ background: p.color }}
                    >
                      {p.kicker}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute right-4 bottom-4 grid h-14 w-14 translate-y-4 place-items-center rounded-full text-black opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                      style={{ background: p.color }}
                    >
                      <Icon name="arrow" className="h-5 w-5" />
                    </span>
                  </div>
                  <h3 className={`${serif} mt-6 text-[1.75rem] leading-tight !text-black`}>{p.title}</h3>
                  <p className="mt-3 text-black/65">{p.text}</p>
                  <span className="mt-5 inline-block border-b-2 pb-1 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-black" style={{ borderColor: p.color }}>
                    See how we help
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- 6. Services: interactive list with changing photo ---------- */

function Services() {
  const media: Record<string, [string, string, string]> = {
    "performance-marketing": ["/media/phone-shopping.webp", "Shopping online on a tablet with a coffee", pop.pink],
    "ecommerce-websites": ["/media/boutique.webp", "A colourful clothing boutique", pop.mint],
    "organic-growth-seo": ["/media/vases-yellow.webp", "Ceramic vases on a yellow background", pop.sun],
    "creative-content": ["/media/packaging.webp", "Product packaging laid out for a photoshoot", pop.peach],
    "retention-automation": ["/media/lipsticks.webp", "Rows of red lipsticks", pop.lilac],
    "ecommerce-operations": ["/media/jars.webp", "Skincare jars on a towel", pop.blush],
  };
  const items: ExplorerItem[] = liveServices.map((s) => {
    const [image, alt, color] = media[s.slug] ?? ["/media/skincare-set.webp", "", pop.pink];
    return { slug: s.slug, title: s.title, short: s.short, includes: s.includes.slice(0, 3).map((x) => x.title), image, alt, color };
  });
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-20 bg-ink-black py-24 text-white sm:py-32">
      <Container>
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Kicker light>Our services</Kicker>
            <h2 id="services-title" className={`${serif} mt-6 text-[clamp(2.6rem,5vw,4.2rem)] leading-[1.02] !text-white`}>
              Build, grow <span className="italic text-pop-pink">&amp;</span> run
            </h2>
            <p className="mt-6 text-white/70">
              Six specialist areas for online stores. Hover or tap a service to see what it covers.
            </p>
          </div>
          <LineButton href="/services/">All services</LineButton>
        </Reveal>
        <div className="mt-16">
          <ServiceExplorer items={items} />
        </div>
      </Container>
    </section>
  );
}

/* ---------- 7. Platforms (names as text: no partner badges unless held and approved) ---------- */

function Platforms() {
  const platforms: [string, string][] = [
    ["Shopify", pop.mint],
    ["WooCommerce", pop.lilac],
    ["Google Ads", pop.sun],
    ["Merchant Center", pop.peach],
    ["Meta", pop.pink],
    ["Google Analytics 4", pop.sun],
    ["Amazon", pop.peach],
    ["eBay", pop.mint],
  ];
  return (
    <section aria-labelledby="platforms-title" className="bg-[#efeaff] py-24 sm:py-32">
      <Container className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <Reveal>
          <Kicker>Platforms we work with</Kicker>
          <h2 id="platforms-title" className={`${h2} mt-6 !text-black`}>
            The technology behind your store
          </h2>
          <p className="mt-6 max-w-md text-black/65">
            We build, connect and run the platforms ecommerce brands rely on, and make sure they all report the same
            numbers.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <ul className="grid grid-cols-2 border-t border-l border-black/15 bg-white sm:grid-cols-4">
            {platforms.map(([p, c]) => (
              <li
                key={p}
                className="group relative flex min-h-28 items-center justify-center overflow-hidden border-r border-b border-black/15 p-4 text-center"
              >
                <span aria-hidden="true" className="absolute inset-0 scale-0 rounded-full transition-transform duration-500 group-hover:scale-150" style={{ background: c }} />
                <span className="relative font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-black/80">{p}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

/* ---------- 8. Ways to work ---------- */

function WaysToWork() {
  const colors = [pop.pink, pop.sun, pop.mint];
  return (
    <section aria-labelledby="ways-title" className="bg-white py-24 sm:py-32">
      <Container>
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Kicker>How we work</Kicker>
            <h2 id="ways-title" className={`${h2} mt-6 !text-black`}>
              Work with us the way that suits you
            </h2>
          </div>
          <LineButton href="/how-we-work/" variant="outline-dark">
            How we work
          </LineButton>
        </Reveal>
        <ol className="mt-14 grid gap-5 md:grid-cols-3">
          {models.map((m, i) => (
            <li key={m.slug}>
              <Reveal delay={i * 120} className="h-full">
                <div className="group relative flex h-full flex-col overflow-hidden border border-black/15 p-8 transition-colors duration-300 hover:border-black">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1.5 transition-all duration-300 group-hover:h-full group-hover:opacity-25"
                    style={{ background: colors[i] }}
                  />
                  <span className={`${serif} relative text-6xl leading-none`} style={{ color: colors[i] }}>
                    0{i + 1}
                  </span>
                  <h3 className={`${serif} relative mt-6 text-[2rem] !text-black`}>{m.title}</h3>
                  <p className="relative mt-3 text-black/70">{m.summary}</p>
                  <p className="relative mt-4 text-sm text-black/60">
                    <span className="font-semibold text-black/85">Suits: </span>
                    {m.suits}
                  </p>
                  <div className="relative mt-auto pt-8">
                    <MoreLink href={`/how-we-work/${m.slug}/`} />
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-sm text-black/55">
          Pricing depends on scope.{" "}
          <Link href="/contact/" className="text-black underline underline-offset-4">
            Ask us about pricing
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}

/* ---------- 9. First month (a typical start, not a promise of results) ---------- */

function FirstMonth() {
  const steps = [
    { when: "Week 1", title: "Listen and audit", text: "We learn your goals and margins, and check tracking, store and ad accounts.", color: pop.pink },
    { when: "Week 2", title: "Agree the plan", text: "A short written plan: what changes first, who does it and how we measure it.", color: pop.sun },
    { when: "Weeks 3–4", title: "First changes live", text: "The quickest, highest-impact fixes go live, from tracking to product pages.", color: pop.mint },
    { when: "Every month", title: "Report and adjust", text: "A plain-English report of what we did and what changed, and what comes next.", color: pop.lilac },
  ];
  return (
    <section aria-labelledby="month-title" className="bg-ink-black py-24 text-white sm:py-32">
      <Container>
        <Reveal>
          <Kicker light>How it starts</Kicker>
          <h2 id="month-title" className={`${h2} mt-6 max-w-2xl !text-white`}>
            Your first month with us
          </h2>
        </Reveal>
        <ol className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <span aria-hidden="true" className="absolute top-[11px] right-0 left-0 hidden h-px bg-white/20 lg:block" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative">
              <Reveal delay={i * 150}>
                <span className="relative block h-6 w-6 rounded-full ring-4 ring-ink-black" style={{ background: s.color }} />
                <p className="mt-6 text-[0.68rem] font-semibold uppercase tracking-[0.2em]" style={{ color: s.color }}>
                  {s.when}
                </p>
                <h3 className={`${serif} mt-3 text-[1.6rem] !text-white`}>{s.title}</h3>
                <p className="mt-3 text-[0.95rem] text-white/65">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* ---------- 10. Free audit, with a short product clip ---------- */

function Audit() {
  const items = [
    ["Tracking", "Are GA4, Google Ads and Meta recording sales correctly?"],
    ["Site speed", "How quickly do key pages load on mobile?"],
    ["Product pages", "Do images, copy and reviews answer buyer questions?"],
    ["Checkout", "Where do shoppers drop out before paying?"],
    ["Paid media", "Where is ad spend going, and what is it returning?"],
    ["Email flows", "Are basket, welcome and post-purchase emails in place?"],
  ];
  return (
    <section aria-labelledby="audit-title" className="bg-[#fff1e8] py-24 sm:py-32">
      <Container className="grid grid-cols-1 items-start gap-14 lg:grid-cols-2">
        <Reveal>
          <Kicker>Free ecommerce audit</Kicker>
          <h2 id="audit-title" className={`${h2} mt-6 !text-black`}>
            See where your sales are leaking
          </h2>
          <p className="mt-6 max-w-md text-black/65">
            A written review of your store and marketing from an ecommerce specialist, with the changes we would make
            first. No obligation.
          </p>
          <div className="relative mt-10 aspect-video overflow-hidden">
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
        </Reveal>
        <Reveal delay={120}>
          <ol className="border-t-2 border-black">
            {items.map(([t, d], i) => (
              <li
                key={t}
                className="group grid grid-cols-[3rem_1fr] gap-x-4 gap-y-1 border-b border-black/15 py-5 transition-colors hover:bg-white sm:grid-cols-[3rem_11rem_1fr] sm:px-3"
              >
                <span className="text-[0.75rem] font-semibold tracking-[0.15em] text-[#e2551b]">0{i + 1}</span>
                <span className={`${serif} text-[1.35rem] text-black`}>{t}</span>
                <span className="col-start-2 text-black/65 sm:col-start-3">{d}</span>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <LineButton href="/free-audit/" variant="solid-dark">
              Request a free audit
            </LineButton>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* ---------- 11. Sister company ---------- */

function TradeStallion() {
  return (
    <section aria-labelledby="ts-title" className="bg-white py-24 sm:py-28">
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <Kicker>Our sister company</Kicker>
          <h2 id="ts-title" className={`${h2} mt-6 !text-black`}>
            Selling on Amazon or eBay too?
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="text-black/70">
            TradeStallion manages marketplace accounts: listings, advertising, stock and account health. Together we cover
            your own store and the marketplaces, so your brand grows in both places without the two clashing.
          </p>
          <div className="mt-8">
            <LineButton href={site.tradeStallionUrl} variant="outline-dark" external>
              Visit TradeStallion
            </LineButton>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* ---------- 12. Final call to action ---------- */

function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-pop-pink py-28 text-center sm:py-36">
      <img
        src="/media/lipsticks.webp"
        alt=""
        width={853}
        height={1280}
        loading="lazy"
        aria-hidden="true"
        className="absolute top-1/2 -left-16 hidden w-64 -translate-y-1/2 -rotate-6 border-[6px] border-white shadow-2xl lg:block"
      />
      <img
        src="/media/vases-yellow.webp"
        alt=""
        width={853}
        height={1280}
        loading="lazy"
        aria-hidden="true"
        className="absolute top-1/2 -right-16 hidden w-64 -translate-y-1/2 rotate-6 border-[6px] border-white shadow-2xl lg:block"
      />
      <Container className="relative">
        <Reveal>
          <Kicker center>Let&apos;s work together</Kicker>
          <h2 id="cta-title" className={`${serif} mx-auto mt-8 max-w-3xl text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[1.03] !text-black`}>
            Let&apos;s find what&apos;s holding your sales back.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-black/75">
            Tell us about your store and we&apos;ll send a clear, practical review of where the quickest gains are.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <LineButton href="/free-audit/" variant="solid-dark">
              Request a free audit
            </LineButton>
            <LineButton href="/book-a-consultation/" variant="outline-dark">
              Book a consultation
            </LineButton>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
