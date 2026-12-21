/* eslint-disable @next/next/no-img-element -- static export: plain <img> with explicit sizes */
import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ModelsExplorer, ProblemPicker, ServiceExplorer } from "@/components/interactive";
import { LineReveal, ParallaxField, Reveal, Spotlight } from "@/components/motion";
import { Aurora, depth, display, FaqList, Kicker, PButton, serif } from "@/components/premium";
import { Container } from "@/components/ui";
import { mediaFor, pop } from "@/content/media";
import { liveServices, type Service } from "@/content/services";
import { site } from "@/content/site";
import { breadcrumbSchema, JsonLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Ecommerce Services UK | PPC, SEO & Websites | DigiStallion",
  description:
    "Ecommerce services from one UK team: PPC, Shopify and WooCommerce websites, ecommerce SEO, creative, email marketing and day-to-day store operations.",
  path: "/services/",
});

/** "#ff4f8b" -> "255 79 139", for rgb() with an alpha. */
function rgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

export default function ServicesPage() {
  const faqs = [
    {
      q: "Can we use just one service?",
      a: "Yes. Many clients start with one area, such as a paid advertising audit or a batch of product uploads, and add more once they have seen how we work.",
    },
    {
      q: "Do we keep ownership of our accounts and data?",
      a: "Yes. We work inside your own store, ad, analytics and email accounts with the access you give us, so everything stays yours.",
    },
    {
      q: "How do you price your services?",
      a: "Pricing depends on scope. Projects have an agreed cost before work starts; managed services are a monthly fee. We will give you a clear figure after a short consultation.",
    },
    ...liveServices.slice(0, 3).flatMap((s) => s.faqs.slice(0, 1)),
  ];

  return (
    <div className="bg-ink-black text-white">
      <Hero />
      <Bento />
      <Inside />
      <Picker />
      <Models />
      <section aria-labelledby="faq-title" className="py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Kicker light>Questions</Kicker>
            <LineReveal id="faq-title" className={`${display} mt-6 !text-white`} lines={["Ecommerce services", <span key="k" className="italic">FAQs.</span>]} />
            <Reveal>
              <div className="mt-10 rounded-[28px] border border-white/10 bg-ink-900 p-7">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-pop-pink text-black">
                  <Icon name="chat" className="h-6 w-6" />
                </span>
                <p className={`${serif} mt-6 text-[1.6rem] leading-tight text-white`}>Still have a question?</p>
                <p className="mt-2 text-white/60">Ask us on a short call. No obligation, and a straight answer.</p>
                <div className="mt-6">
                  <PButton href="/book-a-consultation/" variant="light">
                    Book a free consultation
                  </PButton>
                </div>
              </div>
            </Reveal>
          </div>
          <Reveal>
            <FaqList items={faqs} dark />
          </Reveal>
        </Container>
      </section>
      <Cta />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services/" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: liveServices.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: s.title,
            url: new URL(`/services/${s.slug}/`, site.url).toString(),
          })),
        }}
      />
    </div>
  );
}

/* ---------- Hero: headline on the left, a mosaic of the six services on the right ---------- */

function Hero() {
  const cols = [liveServices.slice(0, 2), liveServices.slice(2, 4), liveServices.slice(4, 6)];
  const offsets = ["lg:mt-16", "", "lg:mt-28"];
  const depths = [-18, 26, -34];
  return (
    <ParallaxField aria-labelledby="services-title" className="ds-grain relative isolate overflow-hidden">
      <Aurora soft />
      <Container className="relative grid min-h-[calc(100svh-72px)] items-center gap-14 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
        <div>
          <Reveal variant="fade">
            <nav aria-label="Breadcrumb" className="text-sm text-white/55">
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-white">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-white">
                  Services
                </li>
              </ol>
            </nav>
          </Reveal>
          <LineReveal
            as="h1"
            id="services-title"
            delay={120}
            className={`${serif} mt-10 text-[clamp(2.9rem,6vw,5.6rem)] leading-[0.98] tracking-[-0.035em] !text-white`}
            lines={["Ecommerce services", <>to grow your <span className="ds-gradient-text italic">online store.</span></>]}
          />
          <Reveal delay={450}>
            <p className="mt-8 max-w-xl text-lg text-white/70">
              Marketing, websites, search, creative, retention and operations: the specialists an online store needs,
              from one UK-based team, without hiring each role in-house.
            </p>
          </Reveal>
          <Reveal delay={600}>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Jump to a service">
              {liveServices.map((s) => {
                const m = mediaFor(s.slug);
                return (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}/`}
                      className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm text-white/80 backdrop-blur-md transition-colors hover:border-transparent hover:bg-[var(--c)] hover:text-black"
                      style={{ ["--c" as string]: m.color }}
                    >
                      <span aria-hidden="true" className="h-2 w-2 rounded-full group-hover:bg-black" style={{ background: m.color }} />
                      {m.short}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Reveal>
          <Reveal delay={720}>
            <div className="mt-10 flex flex-wrap gap-4">
              <PButton href="/book-a-consultation/" variant="light">
                Book a free consultation
              </PButton>
              <PButton href="#picker" variant="glass">
                Help me choose
              </PButton>
            </div>
          </Reveal>
        </div>

        <Reveal variant="scale" delay={250} className="relative hidden lg:block">
          <div aria-hidden="true" className="grid h-[600px] grid-cols-3 gap-4 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]">
            {cols.map((col, c) => (
              <div key={c} className={`space-y-4 ${offsets[c]}`} style={depth(depths[c])}>
                {col.map((s) => {
                  const m = mediaFor(s.slug);
                  return (
                    <div key={s.slug} className="relative overflow-hidden rounded-[22px]">
                      <img src={m.image} alt="" width={m.width} height={m.height} className="aspect-[3/4] w-full object-cover" />
                      <span
                        className="absolute bottom-3 left-3 rounded-full px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-black"
                        style={{ background: m.color }}
                      >
                        {m.short}
                      </span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </ParallaxField>
  );
}

/* ---------- The six services as a bento grid of photo cards ---------- */

function Bento() {
  // Card widths on large screens: wide, normal | normal, wide | normal, normal, plus a help card.
  const wide = [true, false, false, true, false, false];
  return (
    <section aria-labelledby="index-title" className="py-20 sm:py-28">
      <Container>
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Kicker light>Our services</Kicker>
            <LineReveal id="index-title" className={`${display} mt-6 !text-white`} lines={["Six ecommerce services.", <>Build, grow <span className="italic text-pop-pink">&amp;</span> run.</>]} />
          </div>
          <p className="max-w-sm text-white/55">Six specialist areas. Use one, or combine them into a single plan for your store.</p>
        </div>
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {liveServices.map((s, i) => (
            <li key={s.slug} className={wide[i] ? "lg:col-span-2" : ""}>
              <Reveal delay={(i % 3) * 90} className="h-full">
                <BentoCard s={s} i={i} wide={wide[i]} />
              </Reveal>
            </li>
          ))}
          <li>
            <Reveal delay={180} className="h-full">
              <Link
                href="#picker"
                className="group flex h-full min-h-[340px] flex-col justify-between rounded-[28px] bg-pop-sun p-8 text-black transition-transform duration-500 hover:-translate-y-1"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-black text-white">
                  <Icon name="search" className="h-6 w-6" />
                </span>
                <span>
                  <span className={`${serif} block text-[2rem] leading-tight`}>Not sure which you need?</span>
                  <span className="mt-3 block text-black/70">Tick what&apos;s going wrong and we&apos;ll point you to the right team.</span>
                  <span className="mt-6 inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.2em]">
                    Help me choose <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            </Reveal>
          </li>
        </ul>
      </Container>
    </section>
  );
}

function BentoCard({ s, i, wide }: { s: Service; i: number; wide: boolean }) {
  const m = mediaFor(s.slug);
  return (
    <Link href={`/services/${s.slug}/`} data-cursor="Explore" className="group block h-full">
      <Spotlight
        color={rgb(m.color)}
        strength={0.18}
        className={`flex h-full flex-col rounded-[28px] border border-white/10 bg-ink-900 transition-colors duration-500 hover:border-white/25 ${
          wide ? "lg:flex-row" : ""
        }`}
      >
        <div className={`relative shrink-0 overflow-hidden ${wide ? "aspect-[16/10] rounded-t-[28px] lg:aspect-auto lg:w-[42%] lg:rounded-l-[28px] lg:rounded-tr-none" : "aspect-[16/10] rounded-t-[28px]"}`}>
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
        <div className="relative z-10 flex flex-1 flex-col p-7 sm:p-8">
          <span className="grid h-11 w-11 place-items-center rounded-full text-black" style={{ background: m.color }}>
            <Icon name={s.icon} className="h-5 w-5" />
          </span>
          <h3 className={`${serif} mt-6 text-[1.9rem] leading-tight !text-white`}>{s.title}</h3>
          <p className="mt-3 text-white/65">{s.short}</p>
          {wide ? (
            <ul className="mt-7 grid gap-x-6 gap-y-3 border-t border-white/10 pt-6 sm:grid-cols-2">
              {s.includes.map((x) => (
                <li key={x.title} className="flex items-start gap-2.5 text-[0.88rem] leading-snug text-white/80">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-black" style={{ background: m.color }}>
                    <Icon name="check" className="h-3 w-3" />
                  </span>
                  {x.title}
                </li>
              ))}
            </ul>
          ) : (
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {s.includes.slice(0, 2).map((x) => (
                <li key={x.title} className="rounded-full border border-white/15 px-3 py-1 text-[0.75rem] text-white/75">
                  {x.title}
                </li>
              ))}
              {s.includes.length > 2 && (
                <li className="rounded-full px-3 py-1 text-[0.75rem] text-white/50">+{s.includes.length - 2} more</li>
              )}
            </ul>
          )}
          <div className="mt-auto flex items-center justify-between pt-8">
            <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/75">Explore service</span>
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
}

/* ---------- Inside each service: everything it includes ---------- */

function Inside() {
  const services = liveServices.map((s) => {
    const m = mediaFor(s.slug);
    return {
      slug: s.slug,
      title: s.title,
      short: m.short,
      headline: s.headline,
      intro: s.intro,
      includes: s.includes,
      outcomes: s.outcomes,
      image: m.image,
      alt: m.alt,
      color: m.color,
    };
  });
  return (
    <section aria-labelledby="inside-title" className="border-t border-white/10 py-24 sm:py-32">
      <Container>
        <div className="mb-14 max-w-3xl">
          <Kicker light color={pop.lilac}>
            Inside each service
          </Kicker>
          <LineReveal id="inside-title" className={`${display} mt-6 !text-white`} lines={["Everything we do,", <span key="l" className="italic text-pop-lilac">in plain English.</span>]} />
        </div>
        <ServiceExplorer services={services} />
      </Container>
    </section>
  );
}

/* ---------- Problem picker ---------- */

function Picker() {
  // Two problems per service keeps the list short enough to scan.
  const services = liveServices.map((s) => ({ slug: s.slug, title: s.title, color: mediaFor(s.slug).color, problems: s.problems.slice(0, 2) }));
  return (
    <section id="picker" aria-labelledby="picker-title" className="scroll-mt-20 rounded-[40px] bg-cream py-24 text-black sm:py-32">
      <Container>
        <div className="max-w-3xl">
          <Kicker color={pop.sun}>Not sure where to start?</Kicker>
          <LineReveal id="picker-title" className={`${display} mt-6 !text-black`} lines={["Tell us what's", <span key="w" className="italic">going wrong.</span>]} />
        </div>
        <div className="mt-14">
          <ProblemPicker services={services} />
        </div>
      </Container>
    </section>
  );
}

/* ---------- Projects or monthly support ---------- */

function Models() {
  const services = liveServices.map((s) => {
    const m = mediaFor(s.slug);
    return { slug: s.slug, title: m.short, color: m.color, projects: s.models.projects, managed: s.models.managed };
  });
  return (
    <section aria-labelledby="models-title" className="border-b border-white/10 py-24 sm:py-32">
      <Container>
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Kicker light color={pop.mint}>
              Ways to buy
            </Kicker>
            <LineReveal id="models-title" className={`${display} mt-6 !text-white`} lines={["A one-off project,", <span key="m" className="italic text-pop-mint">or monthly support.</span>]} />
            <p className="mt-6 max-w-lg text-white/60">
              Need extra hands in your team instead? Ask about{" "}
              <Link href="/how-we-work/dedicated-resources/" className="text-white underline underline-offset-4">
                dedicated resources
              </Link>
              .
            </p>
          </div>
          <Reveal>
            <PButton href="/how-we-work/" variant="glass">
              How we work
            </PButton>
          </Reveal>
        </div>
        <Reveal>
          <ModelsExplorer services={services} />
        </Reveal>
      </Container>
    </section>
  );
}

function Cta() {
  return (
    <ParallaxField aria-labelledby="cta-title" className="ds-grain relative isolate overflow-hidden py-32 text-center sm:py-40">
      <Aurora soft />
      <Container>
        <LineReveal
          id="cta-title"
          className={`${serif} mx-auto text-[clamp(3rem,8vw,7rem)] leading-[0.95] tracking-[-0.04em] !text-white`}
          lines={["Let's plan your", <span key="s" className="ds-gradient-text italic">next step.</span>]}
        />
        <Reveal delay={250}>
          <p className="mx-auto mt-8 max-w-xl text-lg text-white/65">
            Book a short call. We&apos;ll look at your store and tell you honestly where we would start, and what can wait.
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
