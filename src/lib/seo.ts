import type { Metadata } from "next";
import { site } from "@/content/site";

export function absoluteUrl(path = "/") {
  return `${site.url}${path === "/" ? "" : path}`;
}

/** Builds consistent per-page metadata with canonical URL, Open Graph and Twitter data. */
export function pageMetadata({
  title,
  description,
  path,
  ogType = "website",
  defaultImage = true,
}: {
  /** Use the site-wide social image. Disable where a route has its own opengraph-image file. */
  defaultImage?: boolean;
  title: string;
  description: string;
  path: string;
  ogType?: "website" | "article";
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      type: ogType,
      siteName: site.name,
      locale: "en_IN",
      ...(defaultImage && {
        images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
      }),
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      ...(defaultImage && { images: ["/twitter-image"] }),
    },
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/icon.svg`,
  email: site.email,
  slogan: site.tagline,
  description: site.description,
  contactPoint: {
    "@type": "ContactPoint",
    email: site.email,
    contactType: "sales",
    availableLanguage: ["English"],
  },
  knowsAbout: [
    "Artificial intelligence",
    "AI agents",
    "Retrieval-augmented generation",
    "Software engineering",
    "Workflow automation",
    "Data engineering",
  ],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: site.url,
  publisher: { "@id": `${site.url}/#organization` },
  inLanguage: "en",
};

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
