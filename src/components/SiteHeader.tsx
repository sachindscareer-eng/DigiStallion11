"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { isPremiumPath } from "@/content/media";
import { liveServices } from "@/content/services";
import { mainNav } from "@/content/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { Container } from "./ui";

export function SiteHeader() {
  const pathname = usePathname();
  // The menu belongs to the page it was opened on, so it closes by itself after navigating.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (v: boolean | ((o: boolean) => boolean)) =>
    setOpenOn(() => ((typeof v === "function" ? v(open) : v) ? pathname : null));

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href);
  // The premium pages (home and services) open on a black hero, so their header is black too
  // (paper again while the mobile menu is open).
  const dark = isPremiumPath(pathname) && !open;

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors ${dark ? "border-white/10 bg-ink-black" : "border-rule bg-paper"}`}
    >
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <Logo light={dark} />

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {mainNav.map((item) => {
              const hasMenu = item.href === "/services/";
              return (
                <li key={item.href} className={hasMenu ? "group relative" : undefined}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    aria-haspopup={hasMenu ? "true" : undefined}
                    className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-[0.95rem] font-medium transition-colors ${
                      dark
                        ? "text-white/75 hover:bg-white/10 hover:text-white"
                        : `hover:bg-navy/5 ${isActive(item.href) ? "text-navy" : "text-ink/75"}`
                    }`}
                  >
                    {item.label}
                    {hasMenu && (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="h-3.5 w-3.5 transition-transform duration-200 group-focus-within:rotate-180 group-hover:rotate-180"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    )}
                  </Link>
                  {hasMenu && <ServicesMenu />}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden shrink-0 items-center gap-4 xl:flex">
          <Link href="/book-a-consultation/" className={`whitespace-nowrap text-[0.95rem] font-semibold hover:underline ${dark ? "text-white" : "text-navy"}`}>
            Book a consultation
          </Link>
          <Link
            href="/free-audit/"
            className={
              dark
                ? "inline-flex min-h-11 items-center rounded-full bg-white px-5 text-[0.9rem] font-semibold text-black transition-colors hover:bg-pop-pink"
                : "inline-flex min-h-11 items-center rounded-full bg-orange px-5 text-[0.95rem] font-semibold text-navy hover:bg-orange-600"
            }
          >
            Free audit
          </Link>
        </div>

        <button
          type="button"
          className={`grid h-11 w-11 place-items-center rounded-full xl:hidden ${
            dark ? "text-white hover:bg-white/10" : "text-navy hover:bg-navy/5"
          }`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} />
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </Container>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 top-[72px] bottom-0 overflow-y-auto bg-paper xl:hidden">
          <Container className="py-6">
            <nav aria-label="Mobile">
              <ul className="divide-y divide-rule border-y border-rule">
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex items-center justify-between py-4 font-[family-name:var(--font-display)] text-xl font-bold text-navy"
                    >
                      {item.href === "/services/" ? "All services" : item.label}
                      <Icon name="arrow" className="h-5 w-5 text-slate" />
                    </Link>
                    {item.href === "/services/" && (
                      <ul className="grid gap-1 pb-4 sm:grid-cols-2">
                        {liveServices.map((s) => (
                          <li key={s.slug}>
                            <Link
                              href={`/services/${s.slug}/`}
                              aria-current={pathname === `/services/${s.slug}/` ? "page" : undefined}
                              className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-[0.98rem] font-medium text-ink/85 hover:bg-navy/5"
                            >
                              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-black/5 text-black">
                                <Icon name={s.icon} className="h-4 w-4" />
                              </span>
                              {s.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-8 grid gap-3">
              <Link
                href="/free-audit/"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-orange font-semibold text-navy"
              >
                Request a free audit
              </Link>
              <Link
                href="/book-a-consultation/"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-navy/20 bg-white font-semibold text-navy"
              >
                Book a consultation
              </Link>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}

// Desktop drop-down under "Services": opens on hover and on keyboard focus (no JavaScript needed).
function ServicesMenu() {
  return (
    <div className="invisible absolute -left-3 top-full z-50 w-[min(44rem,calc(100vw-3rem))] translate-y-1 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
      <div className="overflow-hidden rounded-3xl border border-black/10 bg-white text-black shadow-[0_24px_60px_rgb(0_0_0/0.18)]">
        <ul className="grid grid-cols-2 gap-1 p-3">
          {liveServices.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}/`}
                className="group/item flex gap-3 rounded-2xl p-3 transition-colors hover:bg-black/[0.04] focus-visible:bg-black/[0.04]"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-black/5 text-black transition-colors group-hover/item:bg-black group-hover/item:text-white">
                  <Icon name={s.icon} className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-[0.95rem] font-semibold leading-snug">{s.title}</span>
                  <span className="mt-0.5 block text-[0.84rem] leading-snug text-black/65">{s.short}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between gap-4 border-t border-black/10 bg-black/[0.03] px-6 py-3.5">
          <span className="text-[0.86rem] text-black/65">Not sure which one you need?</span>
          <Link href="/services/" className="inline-flex items-center gap-1.5 text-[0.9rem] font-semibold text-black hover:underline">
            View all services
            <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
