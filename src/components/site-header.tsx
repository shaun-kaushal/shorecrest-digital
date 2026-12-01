import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  ChartLine,
  ChevronDown,
  Globe,
  Landmark,
  Menu,
  Receipt,
  Search,
  Sparkles,
  TrendingUp,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import logo from "@/assets/shorecrest-logo-white-gold-transparent.png";

type NavItem = {
  to: string;
  name: string;
  description: string;
  icon: LucideIcon;
  /** Marketing channel, shown in brackets after the name (case studies). */
  channel?: string;
};

const marketingServices: NavItem[] = [
  {
    to: "/services/google-ads",
    icon: Search,
    name: "Google Ads",
    description:
      "Search, Local Service Ads and Google Business Profile for high-intent tax searches.",
  },
  {
    to: "/services/facebook-ads",
    icon: Users,
    name: "Facebook Ads",
    description:
      "Reach business owners on Facebook and Instagram before they start shopping around.",
  },
  {
    to: "/services/google-seo",
    icon: TrendingUp,
    name: "Google SEO",
    description:
      "Rank on Google for the services you want to grow, so the right clients find you first.",
  },
  {
    to: "/services/geo",
    icon: Sparkles,
    name: "GEO (AI SEO)",
    description:
      "Get recommended when business owners ask ChatGPT, Gemini and other AI tools who to call.",
  },
];

const caseStudies: NavItem[] = [
  {
    to: "/results/mybookly",
    channel: "Google Ads & SEO",
    icon: ChartLine,
    name: "MyBookly Accounting",
    description:
      "See how this firm saw a 4.2x return in 90 days from Google Ads and SEO, signing 18 new clients.",
  },
  {
    to: "/results/streamline-accounting",
    channel: "Google Ads",
    icon: TrendingUp,
    name: "Streamline Accounting",
    description:
      "See how this firm saw a 3.9x return in 90 days from Google Ads, signing 7 new clients.",
  },
  {
    to: "/results/t-ledger-accounting",
    channel: "Facebook Ads",
    icon: Receipt,
    name: "T-Ledger Accounting",
    description:
      "See how this firm saw a 4.1x return in 90 days from Facebook ads, signing 11 new clients.",
  },
  {
    to: "/results/hoang-dieu-cpa",
    channel: "Google Ads",
    icon: Globe,
    name: "Hoang Dieu CPA",
    description:
      "See how this firm saw a 3.2x return in 30 days from Google Ads, signing 4 new clients.",
  },
  {
    to: "/results/nuborrow",
    channel: "Google Ads",
    icon: Landmark,
    name: "Nuborrow Mortgage",
    description:
      "See how this mortgage brokerage generated 449 leads in one month from a $40K/month Google Ads budget.",
  },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resultsOpen, setResultsOpen] = useState(false);
  const [mktOpen, setMktOpen] = useState(false);
  const pathname = useRouterState({ select: (st) => st.location.pathname });
  const onServicePage = marketingServices.some((m) =>
    pathname.startsWith(m.to),
  );

  // The header floats over each page's navy hero: transparent at the top,
  // solid navy (fully opaque) once the page scrolls (or the mobile menu is open).
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const solid = scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        solid
          ? "border-border/60 bg-navy-deep shadow-[0_8px_24px_-12px_rgba(0,0,0,0.6)]"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="relative mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center">
          <img
            src={logo}
            alt="Shorecrest Digital"
            width={174}
            height={28}
            className="h-7 w-auto"
          />
        </Link>
        <nav className="flex items-center gap-8">
          <ul className="hidden items-center gap-7 text-sm font-semibold tracking-wide sm:flex">
            <li>
              <Link
                to="/about"
                className="text-foreground/80 transition-colors hover:text-gold"
                activeProps={{ className: "text-gold" }}
              >
                About
              </Link>
            </li>
            <li className="group">
              <button
                type="button"
                className={`flex items-center gap-1 transition-colors hover:text-gold ${
                  onServicePage ? "text-gold" : "text-foreground/80"
                }`}
              >
                Services
                <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
              </button>
              <MegaMenu title="Marketing Services" items={marketingServices} />
            </li>
            <li className="group">
              <Link
                to="/results"
                className="flex items-center gap-1 text-foreground/80 transition-colors hover:text-gold"
                activeProps={{ className: "text-gold" }}
              >
                Results
                <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
              </Link>
              <MegaMenu title="Client Results" items={caseStudies} />
            </li>
            <li>
              <Link
                to="/blog"
                className="text-foreground/80 transition-colors hover:text-gold"
                activeProps={{ className: "text-gold" }}
              >
                Blog
              </Link>
            </li>
          </ul>
          <Link
            to="/strategy"
            className="btn-gold hidden px-4 py-2 text-xs tracking-wide uppercase sm:block"
          >
            Strategy Call
          </Link>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground/90 transition-colors hover:text-gold sm:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </nav>
      </div>

      {mobileOpen && (
        <div className="border-t border-border/60 bg-navy-deep sm:hidden">
          <ul className="space-y-1 px-6 py-4 text-sm font-semibold tracking-wide">
            <li>
              <Link
                to="/about"
                activeProps={{ className: "text-gold" }}
                className="block py-2.5 text-foreground/80 transition-colors hover:text-gold"
                onClick={() => setMobileOpen(false)}
              >
                About
              </Link>
            </li>
            <li>
              <button
                type="button"
                aria-label={mktOpen ? "Collapse services" : "Expand services"}
                aria-expanded={mktOpen}
                onClick={() => setMktOpen((o) => !o)}
                className={`flex w-full items-center justify-between py-2.5 transition-colors hover:text-gold ${
                  onServicePage ? "text-gold" : "text-foreground/80"
                }`}
              >
                Services
                <span className="flex h-10 w-10 items-center justify-center">
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${mktOpen ? "rotate-180" : ""}`}
                  />
                </span>
              </button>
              {mktOpen && (
                <ul className="space-y-1 pb-2 pl-4">
                  {marketingServices.map((m) => (
                    <li key={m.to} className="border-l border-border/40">
                      <Link
                        to={m.to as any}
                        activeProps={{ className: "text-gold" }}
                        className="block py-2.5 pl-4 text-foreground/70 transition-colors hover:text-gold"
                        onClick={() => setMobileOpen(false)}
                      >
                        {m.name}
                        <span className="mt-1 block text-xs font-normal tracking-normal text-foreground/50">
                          {m.description}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            <li className="border-b border-border/40">
              <div className="flex items-center">
                <Link
                  to="/results"
                  activeProps={{ className: "text-gold" }}
                  className="flex-1 py-2.5 text-foreground/80 transition-colors hover:text-gold"
                  onClick={() => setMobileOpen(false)}
                >
                  Results
                </Link>
                <button
                  type="button"
                  aria-label={
                    resultsOpen ? "Collapse results" : "Expand results"
                  }
                  aria-expanded={resultsOpen}
                  onClick={() => setResultsOpen((o) => !o)}
                  className="flex h-10 w-10 items-center justify-center text-foreground/80 transition-colors hover:text-gold"
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${resultsOpen ? "rotate-180" : ""}`}
                  />
                </button>
              </div>
              {resultsOpen && (
                <ul className="space-y-1 pb-2 pl-4">
                  {caseStudies.map((c) => (
                    <li key={c.to} className="border-l border-border/40">
                      <Link
                        to={c.to as any}
                        activeProps={{ className: "text-gold" }}
                        className="block py-2.5 pl-4 text-foreground/70 transition-colors hover:text-gold"
                        onClick={() => setMobileOpen(false)}
                      >
                        {c.name}
                        {c.channel && ` (${c.channel})`}
                        <span className="mt-1 block text-xs font-normal tracking-normal text-foreground/50">
                          {c.description}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            <li>
              <Link
                to="/blog"
                activeProps={{ className: "text-gold" }}
                className="block py-2.5 text-foreground/80 transition-colors hover:text-gold"
                onClick={() => setMobileOpen(false)}
              >
                Blog
              </Link>
            </li>
            <li>
              <Link
                to="/strategy"
                className="btn-gold block px-4 py-2.5 text-center text-xs tracking-wide uppercase"
                onClick={() => setMobileOpen(false)}
              >
                Strategy Call
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

/**
 * Wide dropdown panel for the desktop nav. It spans the header's content
 * width (the header row is its positioning parent) and opens on hover of the
 * parent `group` list item.
 */
function MegaMenu({ title, items }: { title: string; items: NavItem[] }) {
  return (
    <div className="invisible absolute inset-x-6 top-full pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
      <div className="rounded-lg border border-border bg-navy p-8 shadow-xl shadow-black/40 lg:p-10">
        <p className="font-sans text-base font-bold tracking-normal text-foreground">
          {title}
        </p>
        <span className="mt-3 block h-0.5 w-20 bg-gold" aria-hidden="true" />
        <ul className="mt-8 grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-3">
          {items.map(({ to, name, description, icon: Icon, channel }) => (
            <li key={to}>
              <Link to={to as any} className="group/item flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md border border-foreground/15 bg-white/[0.03] text-gold transition-colors group-hover/item:border-gold/60">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span className="min-w-0">
                  <span className="block text-base font-bold leading-snug tracking-normal text-foreground transition-colors group-hover/item:text-gold">
                    {name}
                    {channel && (
                      <>
                        {" "}
                        <span className="whitespace-nowrap">({channel})</span>
                      </>
                    )}
                  </span>
                  <span className="mt-1.5 block text-sm font-normal leading-relaxed tracking-normal text-foreground/60">
                    {description}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
