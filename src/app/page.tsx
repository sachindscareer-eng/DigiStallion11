/* eslint-disable @next/next/no-img-element -- static export: plain <img> with explicit sizes */
import type { Metadata } from "next";
import Link from "next/link";
import { Icon, type IconName } from "@/components/Icon";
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
} from "@/components/motion";
import { Aurora, CircleBadge, depth, display, Kicker, PButton, serif } from "@/components/premium";
import { Container } from "@/components/ui";
import { mediaFor, pop } from "@/content/media";
import { models } from "@/content/models";
import { liveServices } from "@/content/services";
import { pageMeta } from "@/lib/seo";

/** Home page spelling: "e-commerce" with a hyphen (owner's choice). Service names come from shared content, so they are changed only where shown here. */
const hy = (text: string) => text.replace(/\b([Ee])commerce/g, "$1-commerce");

export const metadata: Metadata = pageMeta({
  title: "E-commerce Agency UK | Marketing, Websites & SEO | DigiStallion",
  description:
    "UK e-commerce agency helping online brands grow: PPC, Shopify and WooCommerce websites, SEO, email marketing, creative and e-commerce operations.",
  path: "/",
});

// Follows the homepage journey in the brief (section 8):
// hero, trust, problems, services, ecosystem, how we work, why us, case studies, final call to action.
export default function HomePage() {
  return (
    <div className="bg-ink-black text-white">
      <Hero />
      <Ribbon />
      <Statement />
      <Trust />
      <Problems />
      <ExpandingVideo src="/media/palette.mp4" poster="/media/palette-poster.webp" label="One connected team">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-white/75">Marketing · Technology · Creative · Operations</p>
        <p className={`${serif} mx-auto mt-6 max-w-4xl text-[clamp(2.4rem,6vw,5.6rem)] leading-[1] text-white`}>
          One team for your store, your ads <span className="italic text-pop-pink">and</span> your customers.
        </p>
      </ExpandingVideo>
      <ServicesRail />
      <Ecosystem />
      <WaysToWork />
      <WhyUs />
      <CaseStudies />
      <Audit />
      <FinalCta />
    </div>
  );
}

/* ---------- 1. Hero: who we are, who we help, what we achieve ---------- */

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
              Marketing · Websites · SEO · Operations
            </span>
          </Reveal>
          <LineReveal
            as="h1"
            id="hero-title"
            delay={150}
            className={`${serif} mt-8 text-[clamp(2.8rem,5.2vw,4.8rem)] leading-[1] tracking-[-0.035em] !text-white`}
            lines={[
              <>
                UK <span className="whitespace-nowrap">e-commerce</span> agency,
              </>,
              <span key="g" className="ds-gradient-text italic">
                your growth partner.
              </span>,
            ]}
          />
          <Reveal delay={500}>
            <p className={`${serif} mt-8 text-[clamp(1.4rem,2.2vw,1.9rem)] leading-snug text-white`}>
              Helping ambitious brands{" "}
              <RotatingWord words={["build", "manage", "grow"]} colors={[pop.mint, pop.sun, pop.pink]} /> their online business.
            </p>
          </Reveal>
          <Reveal delay={620}>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/65">
              Performance marketing, technology, creative services and specialist e-commerce support for Shopify,
              WooCommerce and Amazon-led brands that are already trading.
            </p>
          </Reveal>
          <Reveal delay={760}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <PButton href="/book-a-consultation/" variant="light">
                Book a free consultation
              </PButton>
              <PButton href="/services/" variant="glass">
                Explore our services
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

/* ---------- Ribbon: the six service verticals ---------- */

function Ribbon() {
  const words = liveServices.map((s) => hy(s.title));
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
    <section aria-label="Our six services" className="overflow-hidden border-y border-white/10 py-6">
      <div className="ds-marquee flex w-max text-white/85">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}

/* ---------- Who we are (brief, section 2) ---------- */

function Statement() {
  return (
    <section aria-label="About DigiStallion" className="relative py-28 sm:py-36">
      <Container className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <Kicker light>Who we are</Kicker>
          <ScrollWords
            className={`${serif} mt-8 text-[clamp(1.9rem,3.4vw,3.1rem)] leading-[1.2] text-white`}
            accent={["without", "entire", "in-house", "team"]}
            text="DigiStallion is a UK-based e-commerce growth and digital marketing agency. We give online brands flexible access to specialist marketing, creative, technical and e-commerce resources, without the cost and complexity of building an entire in-house team."
          />
        </div>
        <div className="flex justify-center">
          <CircleBadge href="/free-audit/" text="Free e-commerce audit · Let's talk · " label="Request a free e-commerce audit" />
        </div>
      </Container>
    </section>
  );
}

/* ---------- 2. Trust and credibility (genuine facts only; platform names as text, no partner badges) ---------- */

function Trust() {
  const facts: { value: number | string; suffix?: string; label: string; color: string }[] = [
    { value: 6, label: "Core service verticals, from websites to operations", color: pop.pink },
    { value: 3, label: "Flexible ways to work: projects, managed or dedicated", color: pop.sun },
    { value: 8, label: "Platforms we work with, from Shopify to Google Analytics 4", color: pop.mint },
    { value: "UK", label: "Based in the UK, working with UK and international brands", color: pop.lilac },
  ];
  const platforms = ["Shopify", "WooCommerce", "Google Ads", "Meta", "Amazon", "eBay", "Merchant Center", "Google Analytics 4"];
  const audience = [
    "Established e-commerce brands",
    "Shopify and WooCommerce store owners",
    "Amazon brands going direct-to-consumer",
    "Multichannel retailers",
    "Manufacturers and wholesalers",
    "Businesses outsourcing e-commerce",
  ];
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
    <section aria-labelledby="trust-title" className="overflow-hidden border-t border-white/10 pt-24 pb-24 sm:pt-32">
      <Container className="grid gap-10 lg:grid-cols-2 lg:items-end">
        <div>
          <Kicker light>Who we help</Kicker>
          <LineReveal id="trust-title" className={`${display} mt-6 !text-white`} lines={["Built for brands", <span key="a" className="italic text-pop-mint">already trading.</span>]} />
        </div>
        <Reveal>
          <p className="max-w-lg text-white/65">
            Our clients have validated products and customers who come back. They need specialist help to grow, but not
            necessarily a full in-house marketing team.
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

      <Container>
        <ul className="mt-16 grid grid-cols-2 border-y border-white/10 lg:grid-cols-4">
          {facts.map((f, i) => (
            <li key={f.label} className={`border-white/10 px-2 py-10 sm:px-8 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
              <Reveal delay={i * 100}>
                <span className={`${serif} block text-[clamp(3.2rem,6vw,5.4rem)] leading-none`}>
                  {typeof f.value === "number" ? <Counter to={f.value} /> : f.value}
                  {f.suffix}
                </span>
                <span aria-hidden="true" className="mt-4 block h-1 w-10 rounded-full" style={{ background: f.color }} />
                <p className="mt-4 max-w-[15rem] text-sm text-white/65">{f.label}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>

      <p className="sr-only">Platforms we work with: {platforms.join(", ")}.</p>
      <p className="mt-16 text-center text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-white/45" aria-hidden="true">
        Platforms we work with
      </p>
      <div className="mt-8 space-y-4" aria-hidden="true">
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

/* ---------- 3. Customer problems, each with the fix ---------- */

function Problems() {
  const problems: { problem: string; fix: string; href: string; link: string; color: string }[] = [
    {
      problem: "Rising customer acquisition costs",
      fix: "Campaigns built around your profitable products, with tracking you can trust.",
      href: "/services/performance-marketing/",
      link: "Performance Marketing",
      color: pop.pink,
    },
    {
      problem: "Poor website conversion rates",
      fix: "Faster pages, clearer product pages and a simpler path to checkout.",
      href: "/services/ecommerce-websites/",
      link: "E-commerce Websites",
      color: pop.mint,
    },
    {
      problem: "Limited internal marketing resources",
      fix: "Specialists when you need them: by project, monthly or as part of your team.",
      href: "/how-we-work/",
      link: "How we work",
      color: pop.sun,
    },
    {
      problem: "Inconsistent marketing performance",
      fix: "A written plan, a change log and a monthly report in plain English.",
      href: "/how-we-work/managed-services/",
      link: "Managed services",
      color: pop.lilac,
    },
    {
      problem: "Disconnected marketing activities",
      fix: "Ads, SEO, email, creative and your store planned together by one team.",
      href: "/services/",
      link: "All services",
      color: pop.peach,
    },
    {
      problem: "Too many sales channels to manage",
      fix: "Your store, product feeds and Merchant Center kept in sync, with reporting across every channel.",
      href: "/services/ecommerce-operations/",
      link: "E-commerce Operations",
      color: pop.blush,
    },
    {
      problem: "No technical expertise in-house",
      fix: "Shopify and WooCommerce development, tracking, feeds and Merchant Center handled for you.",
      href: "/services/ecommerce-websites/",
      link: "E-commerce Websites",
      color: pop.mint,
    },
  ];
  return (
    <section aria-labelledby="problems-title" className="border-t border-white/10 py-24 sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Kicker light color={pop.sun}>
              Sound familiar?
            </Kicker>
            <LineReveal id="problems-title" className={`${display} mt-6 !text-white`} lines={["What's holding", <span key="b" className="italic text-pop-sun">your store back?</span>]} />
          </div>
          <p className="max-w-sm text-white/55">The challenges we hear most from e-commerce brands, and how we deal with each one.</p>
        </div>
        <ol className="mt-14 border-t border-white/15">
          {problems.map((p, i) => (
            <li key={p.problem} className="border-b border-white/15">
              <Reveal variant="fade" delay={i * 60}>
                <Link
                  href={p.href}
                  className="group relative grid gap-3 overflow-hidden py-7 sm:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,1fr)] sm:items-center sm:gap-8 lg:py-9"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(.2,.7,.1,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100"
                    style={{ background: p.color }}
                  />
                  <span className="relative text-[0.72rem] font-semibold tracking-[0.18em] text-white/40 transition-colors group-hover:text-black/60 sm:pl-3">
                    0{i + 1}
                  </span>
                  <span className={`${serif} relative text-[clamp(1.6rem,3.2vw,2.7rem)] leading-[1.08] text-white transition-colors duration-300 group-hover:text-black`}>
                    {p.problem}
                  </span>
                  <span className="relative flex items-center justify-between gap-4 text-white/60 transition-all duration-500 group-hover:text-black/80 group-hover:translate-x-1 sm:pr-3">
                    <span>
                      {p.fix}
                      <span className="mt-2 block text-[0.68rem] font-semibold uppercase tracking-[0.2em]">{p.link}</span>
                    </span>
                    <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-white transition-colors group-hover:bg-black">
                      <Icon name="arrow" className="h-4 w-4" />
                    </span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* ---------- 4. Services: a row that slides sideways as you scroll ---------- */

function ServicesRail() {
  return (
    <div className="py-24 lg:py-0">
      <HorizontalScroll id="services" label="Our services">
        <div className="flex w-[min(86vw,440px)] shrink-0 snap-start flex-col justify-center pr-6">
          <Kicker light>Six core services</Kicker>
          <h2 className={`${serif} mt-6 text-[clamp(3rem,6vw,5.4rem)] leading-[0.98] !text-white`}>
            <span className="mb-3 block text-[0.42em] leading-tight text-white/70">E-commerce services to</span>
            build, grow <span className="italic text-pop-pink">&amp;</span> run.
          </h2>
          <p className="mt-6 max-w-sm text-white/65">
            Everything an online store needs to grow, from one UK-based team. Keep scrolling to see each service.
          </p>
          <div className="mt-8">
            <PButton href="/services/" variant="glass">
              Explore our services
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
                <div className="relative h-[46%] overflow-hidden rounded-t-[28px]">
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
                  <h3 className={`${serif} text-[1.8rem] leading-tight !text-white`}>{hy(s.title)}</h3>
                  <p className="mt-2 text-[0.95rem] text-white/65">{hy(s.short)}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {s.includes.slice(0, 3).map((x) => (
                      <li key={x.title} className="rounded-full border border-white/15 px-2.5 py-1 text-[0.72rem] text-white/70">
                        {hy(x.title)}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex items-center justify-between pt-5">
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

/* ---------- 5. E-commerce growth ecosystem: one stage per card, stacking as you scroll ---------- */

function Ecosystem() {
  const stages: { title: string; text: string; icon: IconName; color: string; services: string[]; extra?: { label: string; href: string } }[] = [
    {
      title: "Build the store",
      text: "A fast, clear Shopify or WooCommerce store with payments, tracking and email capture set up properly.",
      icon: "store",
      color: pop.mint,
      services: ["ecommerce-websites"],
    },
    {
      title: "Manage the products",
      text: "Product uploads, catalogue data, feeds and Google Merchant Center kept complete and accurate.",
      icon: "boxes",
      color: pop.sun,
      services: ["ecommerce-operations", "creative-content"],
    },
    {
      title: "Acquire customers",
      text: "Google, Shopping and Meta campaigns plus search visibility for the products you sell.",
      icon: "target",
      color: pop.pink,
      services: ["performance-marketing", "organic-growth-seo"],
    },
    {
      title: "Improve conversions",
      text: "Better product pages, stronger creative, faster load times and fewer obstacles at checkout.",
      icon: "chart",
      color: pop.peach,
      services: ["ecommerce-websites", "creative-content"],
    },
    {
      title: "Retain customers",
      text: "Welcome, basket recovery, post-purchase and win-back emails that bring customers back.",
      icon: "repeat",
      color: pop.lilac,
      services: ["retention-automation"],
    },
    {
      title: "Scale operations",
      text: "Reporting, dashboards and dedicated specialists who add capacity as your business grows.",
      icon: "layers",
      color: pop.blush,
      services: ["ecommerce-operations"],
      extra: { label: "Dedicated resources", href: "/how-we-work/dedicated-resources/" },
    },
  ];
  const title = (slug: string) => liveServices.find((s) => s.slug === slug)?.title ?? slug;
  return (
    <section aria-labelledby="eco-title" className="rounded-[40px] bg-cream py-24 text-black sm:py-32">
      <Container className="grid gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Kicker>E-commerce growth ecosystem</Kicker>
          <LineReveal id="eco-title" className={`${display} mt-6 !text-black`} lines={["Every stage of", <span key="m" className="italic">your store, connected.</span>]} />
          <p className="mt-6 max-w-sm text-black/65">
            Our services work together across the whole customer journey, from building the store to scaling the
            business. Use one stage, or all of them.
          </p>
          <ol className="mt-8 hidden space-y-2 lg:block" aria-hidden="true">
            {stages.map((s, i) => (
              <li key={s.title} className="flex items-center gap-3 text-sm text-black/55">
                <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                0{i + 1} {s.title}
              </li>
            ))}
          </ol>
        </div>
        <ol className="relative">
          {stages.map((s, i) => (
            <li key={s.title} className="sticky mb-8 last:mb-0" style={{ top: `${110 + i * 22}px` }}>
              <div className="flex min-h-[320px] flex-col rounded-[32px] p-8 shadow-[0_-12px_40px_rgb(0_0_0/0.08)] sm:p-10" style={{ background: s.color }}>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-black px-3.5 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white">Stage 0{i + 1}</span>
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-black/10">
                    <Icon name={s.icon} className="h-7 w-7" />
                  </span>
                </div>
                <div className="mt-auto pt-10">
                  <h3 className={`${serif} text-[2.3rem] leading-tight !text-black`}>{s.title}</h3>
                  <p className="mt-3 max-w-md text-black/75">{s.text}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.services.map((slug) => (
                      <li key={slug}>
                        <Link
                          href={`/services/${slug}/`}
                          className="inline-flex items-center gap-1.5 rounded-full bg-black px-4 py-2 text-[0.8rem] font-semibold text-white transition-colors hover:bg-white hover:text-black"
                        >
                          {hy(title(slug))}
                          <Icon name="arrow" className="h-3.5 w-3.5" />
                        </Link>
                      </li>
                    ))}
                    {s.extra && (
                      <li>
                        <Link
                          href={s.extra.href}
                          className="inline-flex items-center gap-1.5 rounded-full border border-black/40 px-4 py-2 text-[0.8rem] font-semibold text-black transition-colors hover:bg-black hover:text-white"
                        >
                          {s.extra.label}
                          <Icon name="arrow" className="h-3.5 w-3.5" />
                        </Link>
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* ---------- 6. How we work: the three engagement models (no pricing until approved) ---------- */

function WaysToWork() {
  const colors = [pop.pink, pop.sun, pop.mint];
  const rgb = ["255 79 139", "255 210 63", "127 224 200"];
  return (
    <section aria-labelledby="ways-title" className="py-24 sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Kicker light>How we work</Kicker>
            <LineReveal id="ways-title" className={`${display} mt-6 !text-white`} lines={["Three flexible", <span key="w" className="italic">ways to work.</span>]} />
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
                    <div className="flex items-center justify-between">
                      <span className="grid h-14 w-14 place-items-center rounded-2xl text-black" style={{ background: colors[i] }}>
                        <Icon name={m.icon} className="h-7 w-7" />
                      </span>
                      <span className={`${serif} text-5xl leading-none text-white/15`}>0{i + 1}</span>
                    </div>
                    <h3 className={`${serif} mt-8 text-[2.2rem] !text-white`}>{m.title}</h3>
                    <p className="mt-3 text-white/70">{hy(m.summary)}</p>
                    <p className="mt-4 text-sm text-white/50">
                      <span className="font-semibold text-white/80">Suits: </span>
                      {hy(m.suits)}
                    </p>
                    <ul className="mt-6 space-y-2 border-t border-white/10 pt-6">
                      {m.examples.slice(0, 4).map((ex) => (
                        <li key={ex} className="flex items-center gap-2.5 text-[0.9rem] text-white/80">
                          <Icon name="check" className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                          {hy(ex)}
                        </li>
                      ))}
                    </ul>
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

/* ---------- 7. Why DigiStallion ---------- */

function WhyUs() {
  const reasons: { title: string; text: string; icon: IconName; color: string }[] = [
    {
      title: "E-commerce-focused expertise",
      text: "We work only with online retail, so we talk about margins, feeds and checkouts, not just clicks.",
      icon: "store",
      color: pop.pink,
    },
    {
      title: "UK-based commercial support",
      text: "A UK team that works in your hours, speaks plainly and knows how UK shoppers buy.",
      icon: "pin",
      color: pop.sun,
    },
    {
      title: "Specialist delivery resources",
      text: "Designers, developers, marketers and e-commerce assistants, without hiring each one yourself.",
      icon: "users",
      color: pop.mint,
    },
    {
      title: "Flexible engagement models",
      text: "Start with one project, move to monthly management or add dedicated people as you grow.",
      icon: "layers",
      color: pop.lilac,
    },
    {
      title: "Marketing and e-commerce, together",
      text: "Ads, SEO, email, creative and store operations planned as one, so they pull in the same direction.",
      icon: "cycle",
      color: pop.peach,
    },
    {
      title: "Clear, honest reporting",
      text: "A monthly report in plain English: what we did, what changed and what comes next.",
      icon: "chart",
      color: pop.blush,
    },
  ];
  const rgb = (hex: string) => {
    const n = parseInt(hex.slice(1), 16);
    return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
  };
  return (
    <section aria-labelledby="why-title" className="border-t border-white/10 py-24 sm:py-32">
      <Container>
        <div className="max-w-3xl">
          <Kicker light color={pop.lilac}>
            Why DigiStallion
          </Kicker>
          <LineReveal id="why-title" className={`${display} mt-6 !text-white`} lines={["A growth partner,", <span key="p" className="italic text-pop-lilac">not just a supplier.</span>]} />
          <Reveal>
            <p className="mt-6 max-w-xl text-white/65">
              A practical alternative to building an entire in-house team, with people who understand the whole
              e-commerce ecosystem.
            </p>
          </Reveal>
        </div>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <li key={r.title}>
              <Reveal delay={(i % 3) * 100} className="h-full">
                <Spotlight color={rgb(r.color)} strength={0.2} className="h-full rounded-[28px] border border-white/10 bg-ink-900 transition-colors duration-500 hover:border-white/25">
                  <div className="relative z-10 flex h-full flex-col p-8">
                    <span className="grid h-12 w-12 place-items-center rounded-full text-black" style={{ background: r.color }}>
                      <Icon name={r.icon} className="h-6 w-6" />
                    </span>
                    <h3 className={`${serif} mt-8 text-[1.6rem] leading-tight !text-white`}>{r.title}</h3>
                    <p className="mt-3 text-white/65">{r.text}</p>
                  </div>
                </Spotlight>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- 8. Case studies: only genuine, approved work is published ---------- */

function CaseStudies() {
  return (
    <section aria-labelledby="cases-title" className="px-5 pb-24 sm:px-8 sm:pb-32">
      <Reveal variant="scale">
        <div className="ds-grain relative mx-auto grid max-w-[1200px] items-center gap-10 overflow-hidden rounded-[36px] border border-white/10 bg-ink-900 p-10 sm:p-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <span aria-hidden="true" className="ds-blob ds-blob-a -bottom-32 -left-24 h-80 w-80 bg-pop-pink opacity-30" />
          <div className="relative">
            <Kicker light>Case studies</Kicker>
            <h2 id="cases-title" className={`${display} mt-6 !text-white`}>
              Real work, <span className="italic text-pop-pink">real numbers.</span>
            </h2>
          </div>
          <div className="relative">
            <p className="text-lg text-white/70">
              We only publish case studies our clients have approved, with genuine figures: the challenge, what we did
              and what changed. Our first write-ups are on the way.
            </p>
            <p className="mt-4 text-white/55">Want to see work relevant to your store now? Ask us on a free consultation.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <PButton href="/book-a-consultation/" variant="light">
                Book a free consultation
              </PButton>
              <PButton href="/case-studies/" variant="glass">
                Case studies
              </PButton>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- Free audit ---------- */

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
            Free e-commerce audit
          </Kicker>
          <LineReveal id="audit-title" className={`${display} mt-6 !text-white`} lines={["See where your", <span key="l" className="ds-gradient-text italic">sales are leaking.</span>]} />
          <Reveal>
            <p className="mt-6 max-w-md text-white/65">
              A written review of your store and marketing from an e-commerce specialist, with the changes we would make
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

/* ---------- 10. Final call to action ---------- */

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
          className={`${serif} mx-auto mt-8 text-[clamp(3.2rem,9vw,8.4rem)] leading-[0.92] tracking-[-0.04em] !text-white`}
          lines={["Let's talk about", <span key="h" className="ds-gradient-text italic">your growth.</span>]}
        />
        <Reveal delay={300}>
          <p className="mx-auto mt-8 max-w-xl text-lg text-white/65">
            Tell us about your e-commerce challenges. We&apos;ll give you a straight answer on what to fix first, on a free
            consultation or in a written audit.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <PButton href="/book-a-consultation/" variant="light">
              Book a free consultation
            </PButton>
            <PButton href="/free-audit/" variant="glass">
              Request a free audit
            </PButton>
          </div>
        </Reveal>
      </Container>
    </ParallaxField>
  );
}
