import { Link } from "@tanstack/react-router";
import { blogPosts, type BlogPost, type BlogTag } from "@/lib/blog-posts";

/**
 * Shared internal-link blocks: service pages -> case studies and other services,
 * blog posts -> services, case studies and related articles, case studies ->
 * services and articles. Keep the maps below up to date when a page is added.
 */

export type ServiceTo =
  | "/services/google-ads"
  | "/services/facebook-ads"
  | "/services/seo"
  | "/services/geo";

export type CaseTo =
  | "/results/mybookly"
  | "/results/streamline-accounting"
  | "/results/t-ledger-accounting"
  | "/results/hoang-dieu-cpa";

export const SERVICES: Record<ServiceTo, { label: string; blurb: string }> = {
  "/services/google-ads": {
    label: "Google Ads for Accounting Firms",
    blurb: "Get found by people already searching for an accountant.",
  },
  "/services/facebook-ads": {
    label: "Facebook Ads for Accounting Firms",
    blurb: "Reach the right owners and fill your calendar with consultations.",
  },
  "/services/seo": {
    label: "Google SEO for Accounting Firms",
    blurb: "Rank for the services you want to grow, without paying per click.",
  },
  "/services/geo": {
    label: "GEO (AI SEO) for Accounting Firms",
    blurb: "Be the firm ChatGPT, Gemini and Perplexity recommend.",
  },
};

export const CASES: Record<CaseTo, { label: string; blurb: string }> = {
  "/results/mybookly": {
    label: "MyBookly: 4.2x return in 90 days",
    blurb: "Google Ads and SEO, 18 new clients.",
  },
  "/results/streamline-accounting": {
    label: "Streamline Accounting: 16 consultation requests in 45 days",
    blurb: "Google Ads for a Calgary CPA firm.",
  },
  "/results/t-ledger-accounting": {
    label: "T-Ledger Accounting: 26 new clients, 4.1x return",
    blurb: "Facebook Ads for an Ontario firm.",
  },
  "/results/hoang-dieu-cpa": {
    label: "Hoang Dieu CPA: 12 consultation requests in 45 days",
    blurb: "Google Ads for a cross-border tax firm.",
  },
};

/** Which services and case studies fit each blog topic. */
const BLOG_TOPIC_LINKS: Record<BlogTag, { services: ServiceTo[]; cases: CaseTo[] }> = {
  "Google Ads": {
    services: ["/services/google-ads", "/services/seo"],
    cases: ["/results/streamline-accounting", "/results/hoang-dieu-cpa"],
  },
  "Facebook Ads": {
    services: ["/services/facebook-ads", "/services/google-ads"],
    cases: ["/results/t-ledger-accounting", "/results/mybookly"],
  },
  "SEO/AEO": {
    services: ["/services/seo", "/services/geo"],
    cases: ["/results/mybookly", "/results/hoang-dieu-cpa"],
  },
  "GEO (AI SEO)": {
    services: ["/services/geo", "/services/seo"],
    cases: ["/results/mybookly", "/results/hoang-dieu-cpa"],
  },
  Website: {
    services: ["/services/seo", "/services/google-ads"],
    cases: ["/results/mybookly", "/results/streamline-accounting"],
  },
  Conversions: {
    services: ["/services/facebook-ads", "/services/google-ads"],
    cases: ["/results/t-ledger-accounting", "/results/streamline-accounting"],
  },
  Positioning: {
    services: ["/services/google-ads", "/services/seo"],
    cases: ["/results/hoang-dieu-cpa", "/results/mybookly"],
  },
  Strategy: {
    services: ["/services/google-ads", "/services/facebook-ads"],
    cases: ["/results/mybookly", "/results/t-ledger-accounting"],
  },
};

/** Which services and articles fit each case study. */
export const CASE_LINKS: Record<
  CaseTo,
  { services: ServiceTo[]; posts: string[] }
> = {
  "/results/mybookly": {
    services: ["/services/google-ads", "/services/seo"],
    posts: ["seo-for-accountants", "google-ads-for-accountants", "accounting-website-design-seo"],
  },
  "/results/streamline-accounting": {
    services: ["/services/google-ads", "/services/seo"],
    posts: ["google-ads-for-accountants", "ppc-for-accountants", "seo-keyword-research-accountants"],
  },
  "/results/t-ledger-accounting": {
    services: ["/services/facebook-ads", "/services/google-ads"],
    posts: ["facebook-ads-for-accountants", "facebook-ads-overdue-tax-filing", "improve-facebook-lead-quality"],
  },
  "/results/hoang-dieu-cpa": {
    services: ["/services/google-ads", "/services/geo"],
    posts: ["google-ads-for-accountants", "ppc-for-accountants", "facebook-ads-vs-google-ads-vs-seo"],
  },
};

const LINK_CLASS =
  "font-semibold text-[#94701f] underline-offset-4 hover:underline";

function ServiceLinks({ services }: { services: ServiceTo[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {services.map((to) => (
        <li key={to}>
          <Link to={to} className={LINK_CLASS}>
            {SERVICES[to].label}
          </Link>
          <p className="text-sm text-cream-foreground/70">{SERVICES[to].blurb}</p>
        </li>
      ))}
    </ul>
  );
}

function CaseLinks({ cases }: { cases: CaseTo[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {cases.map((to) => (
        <li key={to}>
          <Link to={to} className={LINK_CLASS}>
            {CASES[to].label}
          </Link>
          <p className="text-sm text-cream-foreground/70">{CASES[to].blurb}</p>
        </li>
      ))}
    </ul>
  );
}

function PostLinks({ posts }: { posts: BlogPost[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {posts.map((p) => (
        <li key={p.slug}>
          <Link to="/blog/$slug" params={{ slug: p.slug }} className={LINK_CLASS}>
            {p.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Up to `limit` other articles: same topic first, then the newest of the rest. */
export function relatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  const others = blogPosts.filter((p) => p.slug !== post.slug);
  const same = others.filter((p) => p.tag === post.tag);
  const rest = others.filter((p) => p.tag !== post.tag);
  return [...same, ...rest].slice(0, limit);
}

/** "Keep exploring" panel at the end of a blog post. */
export function BlogRelatedLinks({ post }: { post: BlogPost }) {
  const links = BLOG_TOPIC_LINKS[post.tag];
  return (
    <section
      aria-label="Related services, results and articles"
      className="mt-12 grid gap-8 border-t border-cream-foreground/15 pt-8 md:grid-cols-3"
    >
      <div>
        <h2 className="font-sans text-sm font-bold tracking-[0.14em] uppercase">
          Related services
        </h2>
        <ServiceLinks services={links.services} />
      </div>
      <div>
        <h2 className="font-sans text-sm font-bold tracking-[0.14em] uppercase">
          Client results
        </h2>
        <CaseLinks cases={links.cases} />
      </div>
      <div>
        <h2 className="font-sans text-sm font-bold tracking-[0.14em] uppercase">
          More articles
        </h2>
        <PostLinks posts={relatedPosts(post)} />
      </div>
    </section>
  );
}

/** "Keep exploring" panel at the end of a case study. */
export function CaseRelatedLinks({ current }: { current: CaseTo }) {
  const links = CASE_LINKS[current];
  const posts = links.posts
    .map((slug) => blogPosts.find((p) => p.slug === slug))
    .filter((p): p is BlogPost => Boolean(p));
  const otherCases = (Object.keys(CASES) as CaseTo[]).filter((c) => c !== current);
  return (
    <div className="mx-auto max-w-5xl px-6 pb-16">
      <div className="grid gap-8 border-t border-cream-foreground/15 pt-10 md:grid-cols-3">
        <div>
          <h2 className="font-sans text-sm font-bold tracking-[0.14em] uppercase">
            Services behind these results
          </h2>
          <ServiceLinks services={links.services} />
        </div>
        <div>
          <h2 className="font-sans text-sm font-bold tracking-[0.14em] uppercase">
            Related articles
          </h2>
          <PostLinks posts={posts} />
        </div>
        <div>
          <h2 className="font-sans text-sm font-bold tracking-[0.14em] uppercase">
            More client results
          </h2>
          <CaseLinks cases={otherCases.slice(0, 3)} />
        </div>
      </div>
    </div>
  );
}

/** Case studies and sibling services on a service page. */
export function ServiceRelatedLinks({
  current,
  cases,
  title = "Results From Firms We Work With",
}: {
  current: ServiceTo;
  cases: CaseTo[];
  title?: string;
}) {
  const otherServices = (Object.keys(SERVICES) as ServiceTo[]).filter(
    (s) => s !== current,
  );
  return (
    <section className="bg-navy py-20 text-foreground">
      <div className="mx-auto max-w-[1120px] px-6">
        <h2 className="text-center font-display text-[clamp(28px,3.6vw,40px)] leading-[1.15] text-balance">
          {title}
        </h2>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {cases.map((to) => (
            <li
              key={to}
              className="rounded-md border border-border/60 bg-white/[0.03] p-6"
            >
              <Link to={to} className="text-lg font-bold text-gold hover:underline">
                {CASES[to].label}
              </Link>
              <p className="mt-2 text-sm text-muted-foreground">{CASES[to].blurb}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center text-sm text-muted-foreground">
          Also see:{" "}
          {otherServices.map((to, i) => (
            <span key={to}>
              {i > 0 && " · "}
              <Link to={to} className="text-gold hover:underline">
                {SERVICES[to].label.replace(" for Accounting Firms", "")}
              </Link>
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
