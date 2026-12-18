"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isPremiumPath } from "@/content/media";
import { legalNav, site } from "@/content/site";
import { liveServices } from "@/content/services";
import { solutions } from "@/content/solutions";
import { Logo } from "./Logo";
import { Container } from "./ui";
import { CookieSettingsLink } from "./CookieConsent";

export function SiteFooter() {
  const c = site.company;
  const year = new Date().getFullYear();
  // The premium pages (home and services) use the black theme; other pages keep navy until they are redesigned.
  const pathname = usePathname();
  const dark = isPremiumPath(pathname);
  // The home page does not mention the sister company (owner's decision).
  const showSister = pathname !== "/";
  // The home page spells it "e-commerce" (owner's choice); other pages keep "ecommerce" for now.
  const fmt = (text: string) => (pathname === "/" ? text.replace(/\b([Ee])commerce/g, "$1-commerce") : text);

  return (
    <footer className={`${dark ? "bg-ink-black" : "bg-navy"} text-white/75`}>
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-4 max-w-xs text-[0.95rem]">
              {fmt("UK-based ecommerce growth and digital marketing support for online brands.")}
            </p>
            {showSister && (
            <p className="mt-6 text-[0.95rem]">
              Selling on Amazon or eBay?{" "}
              <a
                href={site.tradeStallionUrl}
                target="_blank"
                rel="noopener"
                className="font-semibold text-white underline underline-offset-4"
              >
                Visit TradeStallion
              </a>
              , our sister company.
            </p>
            )}
          </div>

          <FooterCol title="Services" links={liveServices.map((s) => ({ label: fmt(s.title), href: `/services/${s.slug}/` }))} dark={dark} />
          <FooterCol title="Solutions" links={solutions.map((s) => ({ label: fmt(s.title), href: `/solutions/${s.slug}/` }))} dark={dark} />
          <FooterCol
            title="Company"
            links={[
              { label: "How We Work", href: "/how-we-work/" },
              { label: "Case Studies", href: "/case-studies/" },
              { label: "Resources", href: "/resources/" },
              { label: "About", href: "/about/" },
              { label: "Contact", href: "/contact/" },
              { label: "Request a Free Audit", href: "/free-audit/" },
              { label: "Book a Consultation", href: "/book-a-consultation/" },
            ]}
            dark={dark}
          />
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-8 text-sm sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <p>
              © {year} {c.legalName || site.name}. All rights reserved.
            </p>
            {(c.companyNumber || c.vatNumber || c.address) && (
              <p className="text-white/60">
                {[c.companyNumber && `Company no. ${c.companyNumber}`, c.vatNumber && `VAT no. ${c.vatNumber}`, c.address]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            )}
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsLink />
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({ title, links, dark }: { title: string; links: { label: string; href: string }[]; dark: boolean }) {
  return (
    <div>
      <h2 className={`font-mono text-xs font-medium uppercase tracking-[0.14em] ${dark ? "!text-white/45" : "!text-orange"}`}>{title}</h2>
      <ul className="mt-4 space-y-2.5 text-[0.95rem]">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="hover:text-white hover:underline">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
