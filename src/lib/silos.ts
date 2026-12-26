/**
 * Topic silos for internal linking. Each silo has:
 * - a pillar page (a service page, or the home page) that links only to its hub,
 * - a hub article that links once to the pillar and once to each supporting article,
 * - supporting articles linked in a circle: each links once to the next and once to
 *   the previous, and once back to the hub.
 * Pages never link to another silo. Case studies and booking pages are fine anywhere.
 * Add new articles to the right silo's `supporting` list, in the order of the circle.
 */

export interface Silo {
  id: string;
  name: string;
  /** Pillar page path and the label used when the hub links to it. */
  pillar?: { to: string; label: string };
  /** Hub article slug. */
  hub: string;
  /** Supporting article slugs, in circle order. */
  supporting: string[];
}

export const SILOS: Silo[] = [
  {
    id: "google-ads",
    name: "Google Ads",
    pillar: { to: "/services/google-ads", label: "Google Ads agency for accountants" },
    hub: "google-ads-for-accountants",
    supporting: [
      "ppc-for-accountants",
      "google-ads-low-quality-leads-accountants",
      "how-much-should-accounting-firms-spend-on-google-ads",
      "google-ads-roi-for-accountants",
      "is-google-ads-worth-it-for-accounting-firms",
      "google-local-services-ads-accounting-firms",
      "google-ads-account-suspended-accountants",
      "chatgpt-ads-for-accountants",
    ],
  },
  {
    id: "facebook-ads",
    name: "Facebook Ads",
    pillar: { to: "/services/facebook-ads", label: "Facebook ads agency for accountants" },
    hub: "facebook-ads-for-accountants",
    supporting: [
      "facebook-ads-overdue-tax-filing",
      "facebook-ad-creative-accounting-firms",
      "meta-ads-compliance-accounting-firms",
      "meta-ads-account-restricted-accounting-firms",
      "improve-facebook-lead-quality",
      "facebook-leads-not-converting",
    ],
  },
  {
    id: "google-seo",
    name: "Google SEO",
    pillar: { to: "/services/seo", label: "SEO agency for accountants" },
    hub: "seo-for-accountants",
    supporting: [
      "seo-keyword-research-accountants",
      "local-seo-accounting-firms",
      "google-business-profile-for-accountants",
      "gbp-phone-calls",
      "review-gating-accounting-firms",
      "backlinks-for-accountants",
      "accounting-website-design-seo",
      "claude-seo-accounting-firms",
    ],
  },
  {
    id: "geo",
    name: "GEO (AI SEO)",
    pillar: { to: "/services/geo", label: "AI SEO agency for accountants" },
    hub: "chatgpt-seo-for-accountants",
    supporting: [
      "chatgpt-business-profile-accounting-firms",
      "claude-seo-for-accountants",
      "google-ai-search-aeo-for-accountants",
    ],
  },
  {
    id: "client-acquisition",
    name: "Client Acquisition & Conversion",
    pillar: { to: "/", label: "Shorecrest Digital: client acquisition for accounting firms" },
    hub: "marketing-for-accounting-firms",
    supporting: [
      "facebook-ads-vs-google-ads-vs-seo",
      "accounting-firm-client-acquisition-funnel",
      "accounting-website-conversion",
      "accounting-website-tools",
      "accounting-firm-sales-process",
      "accountant-communication-skills",
      "accounting-marketing-agency",
    ],
  },
  {
    id: "sales",
    name: "Sales",
    hub: "selling-tax-services",
    supporting: [
      "sell-corporate-tax-services",
      "accounting-firm-offers",
      "selling-bookkeeping-services",
      "how-to-get-bookkeeping-clients",
    ],
  },
  {
    id: "bing-ads",
    name: "Bing Ads",
    hub: "bing-ads-for-accountants",
    supporting: [],
  },
];

export function siloFor(slug: string): Silo | undefined {
  return SILOS.find((s) => s.hub === slug || s.supporting.includes(slug));
}

export function siloForPillar(to: string): Silo | undefined {
  return SILOS.find((s) => s.pillar?.to === to);
}

export interface SiloLinks {
  silo: Silo;
  isHub: boolean;
  /** Hub only: the pillar page. */
  pillar?: { to: string; label: string };
  /** Supporting only: the hub article. */
  hub?: string;
  /** Hub: every supporting article. Supporting: previous and next in the circle. */
  posts: string[];
  /** Supporting only: the previous and next articles in the circle. */
  prev?: string;
  next?: string;
}

/** The internal links a blog post is allowed to make under the silo rules. */
export function siloLinks(slug: string): SiloLinks | undefined {
  const silo = siloFor(slug);
  if (!silo) return undefined;
  if (silo.hub === slug) {
    return { silo, isHub: true, pillar: silo.pillar, posts: silo.supporting };
  }
  const list = silo.supporting;
  const i = list.indexOf(slug);
  const n = list.length;
  const neighbours = n < 2 ? [] : [list[(i + 1) % n], list[(i - 1 + n) % n]];
  return {
    silo,
    isHub: false,
    hub: silo.hub,
    posts: [...new Set(neighbours)].filter((s) => s !== slug),
    next: n < 2 ? undefined : list[(i + 1) % n],
    prev: n < 3 ? undefined : list[(i - 1 + n) % n],
  };
}
