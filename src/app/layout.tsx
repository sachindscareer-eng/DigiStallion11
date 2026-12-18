import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Manrope, Source_Serif_4 } from "next/font/google";
import { CookieConsent } from "@/components/CookieConsent";
import { Cursor, ScrollProgressBar } from "@/components/motion";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { isStaging, site } from "@/content/site";
import { JsonLd, organizationSchema } from "@/lib/seo";
import "./globals.css";

// Fonts are downloaded at build time and served from our own domain (no Google request from visitors).
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", weight: ["600", "700", "800"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif", weight: ["400", "500"] });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", weight: ["500"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Ecommerce Growth Partner`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  robots: isStaging ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#0b2545",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${manrope.variable} ${inter.variable} ${jetbrains.variable} ${serif.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-navy px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <ScrollProgressBar />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <CookieConsent />
        <Cursor />
        <JsonLd data={organizationSchema()} />
      </body>
    </html>
  );
}
