import type { Metadata } from "next";
import { isStaging, site } from "@/content/site";

/**
 * `title` is the complete <title>, brand included: it is used as-is and the
 * layout's "%s | DigiStallion" template is skipped, so the brand never appears twice.
 * Keep it to about 60 characters, main search term first.
 */
export function pageMeta({
  title,
  description,
  path,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  const url = new URL(path, site.url).toString();
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: site.locale,
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
    robots: isStaging || noindex ? { index: false, follow: false } : { index: true, follow: true },
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here: all values are our own static content.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function organizationSchema() {
  const c = site.company;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: c.legalName || site.name,
    url: site.url,
    description: site.description,
    areaServed: "GB",
    ...(c.email ? { email: c.email } : {}),
    ...(c.phone ? { telephone: c.phone } : {}),
    sameAs: [site.tradeStallionUrl, site.social.linkedin].filter(Boolean),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: new URL(it.path, site.url).toString(),
    })),
  };
}
