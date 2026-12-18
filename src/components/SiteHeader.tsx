"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { isPremiumPath } from "@/content/media";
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
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`whitespace-nowrap rounded-full px-3 py-2 text-[0.95rem] font-medium transition-colors ${
                    dark
                      ? "text-white/75 hover:bg-white/10 hover:text-white"
                      : `hover:bg-navy/5 ${isActive(item.href) ? "text-navy" : "text-ink/75"}`
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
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
                      {item.label}
                      <Icon name="arrow" className="h-5 w-5 text-slate" />
                    </Link>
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
