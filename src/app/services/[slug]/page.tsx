/* eslint-disable @next/next/no-img-element -- static export: plain <img> with explicit sizes */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { FamiliarList, ModelSwitch } from "@/components/interactive";
import { LineReveal, ParallaxField, Reveal, Spotlight, Tilt } from "@/components/motion";
import { Aurora, depth, display, FaqList, Kicker, PButton, serif } from "@/components/premium";
import { Container } from "@/components/ui";
import { mediaFor } from "@/content/media";
import { getService, liveServices, type Service } from "@/content/services";
import { site } from "@/content/site";
import { getSolution } from "@/content/solutions";
import { breadcrumbSchema, JsonLd, pageMeta } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return liveServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: s.seoTitle, description: s.metaDescription, path: `/services/${s.slug}/` });
}

/** "#ff4f8b" -> "255 79 139", for rgb() with an alpha. */
function rgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

/** "ecommerce SEO" -> "Ecommerce SEO", for a keyword that starts a heading. */
function cap(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const s = getService(slug);
  if (!s) notFound();
  const m = mediaFor(s.slug);
  const index = liveServices.findIndex((x) => x.slug === s.slug);
  const next = liveServices[(index + 1) % liveServices.length];

  return (
    <div className="bg-ink-black text-white">
      <Hero s={s} index={index} />
      <Familiar s={s} />
      <Includes s={s} />
      <Overview s={s} />
      <Process s={s} />
      <Outcomes s={s} />
      <section aria-labelledby="models-title" className="rounded-[40px] bg-cream py-24 text-black sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <Kicker color={m.color}>Ways to work</Kicker>
            <LineReveal
              id="models-title"
              className={`${display} mt-6 !text-black`}
              lines={[`${cap(s.keyword)} projects,`, <span key="o" className="italic">or monthly support.</span>]}
            />
            <p className="mt-6 max-w-sm text-black/65">
              Every service can be bought as a one-off project or as monthly support. Pricing depends on scope.
            </p>
          </div>
          <Reveal>
            <ModelSwitch projects={s.models.projects} managed={s.models.managed} color={m.color} />
          </Reveal>
        </Container>
      </section>
      <section aria-labelledby="faq-title" className="py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <Kicker light color={m.color}>
              Questions
            </Kicker>
            <LineReveal
              id="faq-title"
              className={`${display} mt-6 !text-white`}
              lines={[cap(s.keyword), <span key="o" className="italic" style={{ color: m.color }}>FAQs.</span>]}
            />
          </div>
          <Reveal>
            <FaqList items={s.faqs} dark />
          </Reveal>
        </Container>
      </section>
      <Related s={s} />
      <NextService next={next} />

      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services/" },
          { name: s.title, path: `/services/${s.slug}/` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          alternateName: cap(s.keyword),
          description: s.metaDescription,
          serviceType: cap(s.keyword),
          areaServed: "GB",
          url: new URL(`/services/${s.slug}/`, site.url).toString(),
          provider: { "@type": "Organization", name: site.name, url: site.url },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: s.title,
            itemListElement: s.includes.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x.title, description: x.text } })),
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </div>
  );
}

function Hero({ s, index }: { s: Service; index: number }) {
  const m = mediaFor(s.slug);
  return (
    <ParallaxField aria-labelledby="service-title" className="ds-grain relative isolate overflow-hidden">
      <Aurora soft />
      <span
        aria-hidden="true"
        className="ds-blob ds-blob-a -top-40 right-[10%] -z-10 h-[38vw] w-[38vw] opacity-40"
        style={{ background: m.color }}
      />
      <Container className="relative grid min-h-[calc(100svh-72px)] items-center gap-14 py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div>
          <Reveal variant="fade">
            <nav aria-label="Breadcrumb" className="text-sm text-white/55">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-white">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/services/" className="hover:text-white">
                    Services
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-white">
                  {s.title}
                </li>
              </ol>
            </nav>
          </Reveal>
          <Reveal variant="fade" delay={100}>
            <p className="mt-10 flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-white/70">
              <span className="grid h-10 w-10 place-items-center rounded-full text-black" style={{ background: m.color }}>
                <Icon name={s.icon} className="h-5 w-5" />
              </span>
              Service 0{index + 1} · {s.title}
            </p>
          </Reveal>
          <LineReveal
            as="h1"
            id="service-title"
            delay={180}
            className={`${serif} mt-8 text-[clamp(2.6rem,5.2vw,4.8rem)] leading-[1] tracking-[-0.035em] !text-white`}
            lines={splitHeadline(s.h1, m.color)}
          />
          <Reveal delay={500}>
            <p className="mt-8 max-w-xl text-lg text-white/70">{s.intro}</p>
          </Reveal>
          <Reveal delay={650}>
            <div className="mt-10 flex flex-wrap gap-4">
              <PButton href="/book-a-consultation/" variant="light">
                Book a consultation
              </PButton>
              <PButton href="/free-audit/" variant="glass">
                Get a free audit
              </PButton>
            </div>
          </Reveal>
        </div>

        <Reveal variant="scale" delay={250} className="relative hidden lg:block">
          <div aria-hidden="true" className="relative" style={depth(-22)}>
            <img
              src={m.image}
              alt=""
              width={m.width}
              height={m.height}
              className="aspect-[4/5] w-full rounded-[32px] object-cover shadow-[0_40px_90px_rgb(0_0_0/0.6)]"
            />
          </div>
          <div aria-hidden="true" className="absolute -bottom-6 -left-10 w-64" style={depth(40)}>
            <div className="ds-float rounded-2xl border border-white/15 bg-white/[0.08] p-5 shadow-2xl backdrop-blur-xl">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-white/60">Includes</p>
              <ul className="mt-3 space-y-2">
                {s.includes.slice(0, 3).map((x) => (
                  <li key={x.title} className="flex items-center gap-2 text-[0.82rem] text-white/85">
                    <span className="grid h-4 w-4 place-items-center rounded-full text-black" style={{ background: m.color }}>
                      <Icon name="check" className="h-2.5 w-2.5" strokeWidth={3} />
                    </span>
                    {x.title}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </Container>
    </ParallaxField>
  );
}

/** Puts the last two words of a headline on their own line, in italic colour. */
function splitHeadline(text: string, color: string) {
  const words = text.split(" ");
  const tail = words.slice(-2).join(" ");
  const head = words.slice(0, -2).join(" ");
  return [
    head,
    <span key="t" className="italic" style={{ color }}>
      {tail}
    </span>,
  ];
}

function Familiar({ s }: { s: Service }) {
  const m = mediaFor(s.slug);
  return (
    <section aria-labelledby="familiar-title" className="rounded-t-[40px] bg-cream py-24 text-black sm:py-32">
      <Container className="grid gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <Kicker color={m.color}>Sound familiar?</Kicker>
          <LineReveal
            id="familiar-title"
            className={`${display} mt-6 !text-black`}
            lines={[`${cap(s.keyword)} problems`, <span key="w" className="italic">we fix.</span>]}
          />
        </div>
        <Reveal>
          <FamiliarList problems={s.problems} color={m.color} cta="Talk to us about it" />
        </Reveal>
      </Container>
    </section>
  );
}

function Includes({ s }: { s: Service }) {
  const m = mediaFor(s.slug);
  return (
    <section aria-labelledby="includes-title" className="rounded-b-[40px] bg-cream pb-24 text-black sm:pb-32">
      <Container>
        <div className="flex flex-col justify-between gap-6 border-t border-black/10 pt-24 md:flex-row md:items-end">
          <div>
            <Kicker color={m.color}>What&apos;s included</Kicker>
            <LineReveal
              id="includes-title"
              className={`${display} mt-6 !text-black`}
              lines={[`${cap(s.keyword)} services,`, <span key="o" className="italic">under one roof.</span>]}
            />
          </div>
          <p className="max-w-sm text-black/60">Pick the parts you need. We&apos;ll recommend where to start after a short call.</p>
        </div>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {s.includes.map((x, i) => (
            <li key={x.title}>
              <Reveal delay={(i % 3) * 100} className="h-full">
                <Tilt className="h-full">
                  <Spotlight color={rgb(m.color)} strength={0.45} className="h-full rounded-[28px] border border-black/10 bg-white transition-shadow duration-500 hover:shadow-[0_24px_60px_rgb(0_0_0/0.1)]">
                    <div className="relative z-10 flex h-full flex-col p-8">
                      <span className={`${serif} text-5xl leading-none text-black/15`}>{String(i + 1).padStart(2, "0")}</span>
                      <h3 className={`${serif} mt-8 text-[1.6rem] leading-tight !text-black`}>{x.title}</h3>
                      <p className="mt-3 text-black/65">{x.text}</p>
                    </div>
                  </Spotlight>
                </Tilt>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Long-form explainer: answers the question searchers ask, in an editorial two-column layout. */
function Overview({ s }: { s: Service }) {
  const m = mediaFor(s.slug);
  const [lead, ...rest] = s.overview.body;
  return (
    <section aria-labelledby="overview-title" className="py-24 sm:py-32">
      <Container className="grid gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Kicker light color={m.color}>
            The basics
          </Kicker>
          <LineReveal id="overview-title" className={`${display} mt-6 !text-white`} lines={splitHeadline(s.overview.title, m.color)} />
          {s.platforms && (
            <Reveal delay={200}>
              <p className="mt-12 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-white/55">Platforms we work in</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {s.platforms.map((p) => (
                  <li
                    key={p}
                    className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[0.85rem] text-white/80 backdrop-blur-md"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
        <Reveal>
          <div className="relative border-l pl-8 sm:pl-12" style={{ borderColor: `rgb(${rgb(m.color)} / 0.45)` }}>
            <p className={`${serif} text-[clamp(1.45rem,2.3vw,2rem)] leading-snug text-white`}>{lead}</p>
            <div className="mt-10 space-y-6 text-lg leading-relaxed text-white/65">
              {rest.map((para) => (
                <p key={para.slice(0, 40)}>{para}</p>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/** Four numbered steps. */
function Process({ s }: { s: Service }) {
  const m = mediaFor(s.slug);
  return (
    <section aria-labelledby="process-title" className="rounded-[40px] bg-cream py-24 text-black sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Kicker color={m.color}>How it works</Kicker>
            <LineReveal
              id="process-title"
              className={`${display} mt-6 !text-black`}
              lines={[`Our ${s.keyword} process,`, <span key="s" className="italic">step by step.</span>]}
            />
          </div>
          <p className="max-w-sm text-black/60">Clear steps, agreed with you up front, so you always know what happens next.</p>
        </div>
        <ol className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {s.process.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 120} className="h-full">
                <div className="flex h-full flex-col rounded-[28px] border border-black/10 bg-white p-8 transition-shadow duration-500 hover:shadow-[0_24px_60px_rgb(0_0_0/0.1)]">
                  <span
                    className="grid h-16 w-16 place-items-center rounded-full text-[0.8rem] font-semibold tracking-[0.18em] text-black"
                    style={{ background: m.color }}
                  >
                    0{i + 1}
                  </span>
                  <h3 className={`${serif} mt-8 text-[1.6rem] leading-tight !text-black`}>{step.title}</h3>
                  <p className="mt-3 text-black/65">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function Outcomes({ s }: { s: Service }) {
  const m = mediaFor(s.slug);
  return (
    <section aria-labelledby="outcomes-title" className="py-24 sm:py-32">
      <Container>
        <Kicker light color={m.color}>
          What you get
        </Kicker>
        <h2 id="outcomes-title" className="sr-only">
          What you get from our {s.keyword} service
        </h2>
        <ol className="mt-10 border-t border-white/15">
          {s.outcomes.map((o, i) => (
            <li key={o} className="group border-b border-white/15">
              <Reveal variant="left" delay={i * 120} className="flex items-baseline gap-6 py-8 sm:gap-10">
                <span className="text-[0.75rem] font-semibold tracking-[0.18em]" style={{ color: m.color }}>
                  0{i + 1}
                </span>
                <p className={`${serif} text-[clamp(1.7rem,3.8vw,3.4rem)] leading-[1.08] text-white/85 transition-all duration-500 group-hover:translate-x-3 group-hover:text-white`}>
                  {o}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function Related({ s }: { s: Service }) {
  const related = s.relatedSolutions.map(getSolution).filter((x) => x !== undefined);
  if (related.length === 0) return null;
  return (
    <section aria-labelledby="related-title" className="border-t border-white/10 py-20 sm:py-24">
      <Container>
        <Kicker light>Related solutions</Kicker>
        <h2 id="related-title" className="sr-only">
          Related solutions
        </h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {related.map((r) => (
            <li key={r.slug}>
              <Link
                href={`/solutions/${r.slug}/`}
                className="group flex items-center justify-between gap-6 rounded-[28px] border border-white/10 p-8 transition-colors duration-500 hover:border-white/30 hover:bg-white/[0.04]"
              >
                <span>
                  <span className={`${serif} block text-[1.8rem] leading-tight text-white`}>{r.title}</span>
                  <span className="mt-2 block text-white/60">{r.problem}</span>
                </span>
                <span aria-hidden="true" className="grid h-12 w-12 shrink-0 -rotate-45 place-items-center rounded-full border border-white/25 transition-all duration-500 group-hover:rotate-0 group-hover:bg-white group-hover:text-black">
                  <Icon name="arrow" className="h-5 w-5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Big link to the next service, like turning a page. */
function NextService({ next }: { next: Service }) {
  const m = mediaFor(next.slug);
  return (
    <section aria-label="Next service" className="ds-grain relative overflow-hidden border-t border-white/10">
      <Link href={`/services/${next.slug}/`} data-cursor="Next" className="group block py-24 sm:py-32">
        <img
          src={m.image}
          alt=""
          width={m.width}
          height={m.height}
          loading="lazy"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-0 transition-all duration-1000 group-hover:scale-100 group-hover:opacity-30"
        />
        <Container className="relative">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-white/55">Next service</p>
          <p className={`${serif} mt-6 flex items-center gap-6 text-[clamp(2.6rem,7vw,6.5rem)] leading-none text-white`}>
            <span className="transition-transform duration-700 group-hover:translate-x-4">{next.title}</span>
            <span
              aria-hidden="true"
              className="hidden h-20 w-20 shrink-0 -rotate-45 place-items-center rounded-full text-black transition-transform duration-500 group-hover:rotate-0 sm:grid"
              style={{ background: m.color }}
            >
              <Icon name="arrow" className="h-8 w-8" />
            </span>
          </p>
        </Container>
      </Link>
    </section>
  );
}
