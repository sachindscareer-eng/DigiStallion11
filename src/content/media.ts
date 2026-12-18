// Photos and colours paired with each service on the premium pages.
// Photos are free Pixabay media (see public/media/CREDITS.md). They show generic products, not clients.

export const pop = {
  pink: "#ff4f8b",
  sun: "#ffd23f",
  mint: "#7fe0c8",
  lilac: "#b9a7ff",
  peach: "#ffb38a",
  blush: "#ffd6e3",
};

export type Media = { image: string; alt: string; width: number; height: number; color: string; short: string };

export const serviceMedia: Record<string, Media> = {
  "performance-marketing": {
    image: "/media/phone-shopping.webp",
    alt: "Shopping online on a tablet with a coffee",
    width: 1280,
    height: 850,
    color: pop.pink,
    short: "Performance",
  },
  "ecommerce-websites": {
    image: "/media/boutique.webp",
    alt: "A colourful clothing boutique",
    width: 1280,
    height: 854,
    color: pop.mint,
    short: "Websites",
  },
  "organic-growth-seo": {
    image: "/media/vases-yellow.webp",
    alt: "Ceramic vases on a yellow background",
    width: 853,
    height: 1280,
    color: pop.sun,
    short: "SEO",
  },
  "creative-content": {
    image: "/media/packaging.webp",
    alt: "Product packaging laid out for a photoshoot",
    width: 1280,
    height: 826,
    color: pop.peach,
    short: "Creative",
  },
  "retention-automation": {
    image: "/media/lipsticks.webp",
    alt: "Rows of red lipsticks",
    width: 853,
    height: 1280,
    color: pop.lilac,
    short: "Retention",
  },
  "ecommerce-operations": {
    image: "/media/jars.webp",
    alt: "Skincare jars on a towel",
    width: 853,
    height: 1280,
    color: pop.blush,
    short: "Operations",
  },
};

export function mediaFor(slug: string): Media {
  return (
    serviceMedia[slug] ?? {
      image: "/media/skincare-set.webp",
      alt: "A pink skincare product range laid out on a table",
      width: 1280,
      height: 854,
      color: pop.pink,
      short: "Service",
    }
  );
}

/** Pages that use the dark premium theme for the header and footer. */
export function isPremiumPath(pathname: string) {
  return pathname === "/" || pathname.startsWith("/services");
}
