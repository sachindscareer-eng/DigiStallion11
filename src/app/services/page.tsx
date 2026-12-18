import type { Metadata } from "next";
import Link from "next/link";
import { HoverImageList, ModelsExplorer, ProblemPicker } from "@/components/interactive";
import { LineReveal, ParallaxField, Reveal } from "@/components/motion";
import { Aurora, display, FaqList, Kicker, PButton, serif } from "@/components/premium";
import { Container } from "@/components/ui";
import { mediaFor, pop } from "@/content/media";
import { liveServices } from "@/content/services";
import { breadcrumbSchema, JsonLd, pageMeta } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "Ecommerce Services | Marketing, Websites, SEO & Operations",
  description:
    "Ecommerce services from one UK-based team: performance marketing, Shopify and WooCommerce websites, SEO, creative, email and retention, and day-to-day ecommerce operations.",
  path: "/services/",
});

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
    ...liveServices.flatMap((s) => s.faqs.slice(0, 1)),
  ];

  return (
    <div className="bg-ink-black text-white">
      <Hero />
      <ServiceIndex />
      <Picker />
      <Models />
      <section aria-labelledby="faq-title" className="py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <Kicker light>Questions</Kicker>
            <LineReveal id="faq-title" className={`${display} mt-6 !text-white`} lines={["Good to", <span key="k" className="italic">know.</span>]} />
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

function Hero() {
  return (
    <ParallaxField aria-labelledby="services-title" className="ds-grain relative isolate overflow-hidden">
      <Aurora />
      <Container className="relative flex min-h-[78svh] flex-col justify-center py-20">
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
          className={`${serif} mt-10 text-[clamp(3.2rem,8.5vw,8rem)] leading-[0.94] tracking-[-0.04em] !text-white`}
          lines={["Six ways we", <>grow your <span className="ds-gradient-text italic">online store.</span></>]}
        />
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <Reveal delay={450}>
            <p className="max-w-xl text-lg text-white/70">
              Marketing, websites, search, creative, retention and operations: the specialists an online store needs,
              from one UK-based team, without hiring each role in-house.
            </p>
          </Reveal>
          <Reveal delay={600}>
            <ul className="flex flex-wrap gap-2" aria-label="Jump to a service">
              {liveServices.map((s) => {
                const m = mediaFor(s.slug);
                return (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}/`}
                      className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm text-white/80 backdrop-blur-md transition-colors hover:border-transparent hover:bg-[var(--c)] hover:text-black"
                      style={{ ["--c" as string]: m.color }}
                    >
                      <span aria-hidden="true" className="h-2 w-2 rounded-full transition-transform group-hover:scale-150" style={{ background: m.color }} />
                      {m.short}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </Container>
    </ParallaxField>
  );
}

function ServiceIndex() {
  const items = liveServices.map((s) => {
    const m = mediaFor(s.slug);
    return {
      href: `/services/${s.slug}/`,
      title: s.title,
      short: s.short,
      tags: s.includes.slice(0, 3).map((x) => x.title),
      image: m.image,
      alt: m.alt,
      color: m.color,
    };
  });
  return (
    <section aria-labelledby="index-title" className="py-20 sm:py-28">
      <Container>
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Kicker light>Our services</Kicker>
            <h2 id="index-title" className={`${display} mt-6 !text-white`}>
              Build, grow <span className="italic text-pop-pink">&amp;</span> run.
            </h2>
          </div>
          <p className="max-w-sm text-white/55">Hover a service to preview it, or open it for the full detail.</p>
        </div>
        <HoverImageList items={items} />
      </Container>
    </section>
  );
}

function Picker() {
  const services = liveServices.map((s) => ({ slug: s.slug, title: s.title, color: mediaFor(s.slug).color, problems: s.problems }));
  return (
    <section aria-labelledby="picker-title" className="rounded-[40px] bg-cream py-24 text-black sm:py-32">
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

function Models() {
  const services = liveServices.map((s) => ({
    slug: s.slug,
    title: s.title,
    color: mediaFor(s.slug).color,
    projects: s.models.projects,
    managed: s.models.managed,
  }));
  return (
    <section aria-labelledby="models-title" className="border-b border-white/10 py-24 sm:py-32">
      <Container>
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Kicker light color={pop.mint}>
              Two ways to buy
            </Kicker>
            <LineReveal id="models-title" className={`${display} mt-6 !text-white`} lines={["A one-off project,", <span key="m" className="italic text-pop-mint">or monthly support.</span>]} />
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
          lines={["Not sure which", <span key="s" className="ds-gradient-text italic">you need?</span>]}
        />
        <Reveal delay={250}>
          <p className="mx-auto mt-8 max-w-xl text-lg text-white/65">
            Book a short call. We&apos;ll look at your store and tell you honestly where we would start, and what can wait.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <PButton href="/book-a-consultation/" variant="light">
              Book a consultation
            </PButton>
            <PButton href="/free-audit/" variant="glass">
              Get a free audit
            </PButton>
          </div>
        </Reveal>
      </Container>
    </ParallaxField>
  );
}
