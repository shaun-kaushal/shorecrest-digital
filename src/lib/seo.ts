export const SITE_URL = "https://shorecrest.co";
export const SITE_NAME = "Shorecrest Digital";
export const DEFAULT_OG_IMAGE = "/og-image.jpg";

/** Turns a site path (or an already absolute URL) into an absolute https://shorecrest.co URL. */
export function absUrl(path: string) {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

type PageHeadOptions = {
  title: string;
  description: string;
  /** Path of this page, e.g. "/about". Used for the canonical tag and og:url. */
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  /** Share image path or URL. Defaults to the site-wide share card. */
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  noindex?: boolean;
  /** One or more schema.org objects, rendered as JSON-LD. */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  /** Extra meta tags, e.g. article:published_time. */
  extraMeta?: Record<string, string>[];
};

export function pageHead({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  image,
  imageAlt,
  type = "website",
  noindex = false,
  jsonLd,
  extraMeta = [],
}: PageHeadOptions) {
  const url = absUrl(path);
  const img = absUrl(image ?? DEFAULT_OG_IMAGE);
  const isDefaultImage = !image;

  const meta: Record<string, string>[] = [
    { title },
    { name: "description", content: description },
    {
      name: "robots",
      content: noindex
        ? "noindex, follow"
        : "index, follow, max-image-preview:large",
    },
    { property: "og:title", content: ogTitle ?? title },
    { property: "og:description", content: ogDescription ?? description },
    { property: "og:type", content: type },
    { property: "og:url", content: url },
    { property: "og:image", content: img },
    { property: "og:image:alt", content: imageAlt ?? ogTitle ?? title },
    ...(isDefaultImage
      ? [
          { property: "og:image:width", content: "1200" },
          { property: "og:image:height", content: "630" },
        ]
      : []),
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: ogTitle ?? title },
    { name: "twitter:description", content: ogDescription ?? description },
    { name: "twitter:image", content: img },
    ...extraMeta,
  ];

  const blocks = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return {
    meta,
    links: [{ rel: "canonical", href: url }],
    scripts: blocks.map((block) => ({
      type: "application/ld+json",
      children: JSON.stringify({ "@context": "https://schema.org", ...block }),
    })),
  };
}

/** The business itself, referenced from other structured data. */
export const organizationJsonLd = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/favicon.png`,
    width: 256,
    height: 256,
  },
  image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
  sameAs: ["https://www.instagram.com/shorecrest.co/"],
  description:
    "Client acquisition systems for Enrolled Agents, tax firms, CPA firms and accounting firms across the United States and Canada, including firms handling IRS and CRA work.",
  email: "shaun@shorecrest.co",
  founder: {
    "@type": "Person",
    name: "Shaun Kaushal",
    alternateName: "Sachin Kaushal",
    sameAs: ["https://www.linkedin.com/in/kaushal-sachin/"],
  },
  areaServed: [
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "Canada" },
  ],
  knowsAbout: [
    "Lead generation for accounting firms",
    "Marketing for tax firms",
    "Marketing for CPA firms",
    "Marketing for Enrolled Agents",
    "IRS tax resolution marketing",
    "CRA tax services marketing",
  ],
};

/** Builds FAQPage structured data from [question, answer(s)] pairs. */
export function faqJsonLd(faqs: [string, string | string[]][]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: Array.isArray(answer) ? answer.join(" ") : answer,
      },
    })),
  };
}

const ORG_REF = { "@id": `${SITE_URL}/#organization` };
const WEBSITE_REF = { "@id": `${SITE_URL}/#website` };

/** BreadcrumbList from [name, path] pairs. Home is added automatically. */
export function breadcrumbJsonLd(trail: [string, string][]) {
  const items: [string, string][] = [["Home", "/"], ...trail];
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absUrl(path),
    })),
  };
}

/** A service Shorecrest sells, offered by the Organization. */
export function serviceJsonLd(opts: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
}) {
  return {
    "@type": "Service",
    "@id": `${absUrl(opts.path)}#service`,
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: absUrl(opts.path),
    provider: ORG_REF,
    audience: {
      "@type": "Audience",
      audienceType: "Accounting, bookkeeping, tax and CPA firms",
    },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "Canada" },
    ],
  };
}

/** A generic page type such as AboutPage, CollectionPage, ContactPage or ProfilePage. */
export function pageJsonLd(opts: {
  type: "AboutPage" | "CollectionPage" | "ContactPage" | "ProfilePage" | "Blog";
  name: string;
  description: string;
  path: string;
  about?: Record<string, unknown>;
  mainEntity?: Record<string, unknown>;
}) {
  return {
    "@type": opts.type,
    "@id": `${absUrl(opts.path)}#webpage`,
    name: opts.name,
    description: opts.description,
    url: absUrl(opts.path),
    isPartOf: WEBSITE_REF,
    publisher: ORG_REF,
    ...(opts.about ? { about: opts.about } : {}),
    ...(opts.mainEntity ? { mainEntity: opts.mainEntity } : {}),
  };
}

/** A client case study, published by Shorecrest and written by Shaun. */
export function caseStudyJsonLd(opts: {
  headline: string;
  description: string;
  path: string;
  clientName: string;
}) {
  return {
    "@type": "Article",
    headline: opts.headline,
    description: opts.description,
    url: absUrl(opts.path),
    mainEntityOfPage: { "@type": "WebPage", "@id": absUrl(opts.path) },
    about: { "@type": "Organization", name: opts.clientName },
    author: {
      "@type": "Person",
      name: "Shaun Kaushal",
      url: absUrl("/author/shaun-kaushal"),
    },
    publisher: ORG_REF,
    inLanguage: "en",
  };
}
