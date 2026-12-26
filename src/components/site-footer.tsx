import logo from "@/assets/shorecrest-logo-white-gold-transparent.png";
import { Link } from "@tanstack/react-router";

type FooterTo =
  | "/services/google-ads"
  | "/services/facebook-ads"
  | "/services/seo"
  | "/services/geo"
  | "/industries/cpa-firms"
  | "/industries/enrolled-agents"
  | "/industries/tax-preparation-firms"
  | "/industries/tax-resolution-firms"
  | "/industries/tax-planning-firms"
  | "/industries/cross-border-firms"
  | "/tax-services/cra-irs-audit"
  | "/tax-services/corporate-tax"
  | "/tax-services/backfile-taxes"
  | "/tax-services/rd-tax-credits"
  | "/tax-services/real-estate-tax"
  | "/about"
  | "/results"
  | "/blog"
  | "/blueprint"
  | "/strategy";

function FooterGroup({ title, links }: { title: string; links: [FooterTo, string][] }) {
  return (
    <div>
      <p className="text-xs font-bold tracking-[0.14em] text-foreground uppercase">{title}</p>
      <ul className="mt-3 space-y-2">
        {links.map(([to, label]) => (
          <li key={to}>
            <Link to={to} className="text-muted-foreground transition-colors hover:text-gold">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-navy py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 text-sm lg:grid-cols-[1.6fr_repeat(4,1fr)]">
          <div className="col-span-2 lg:col-span-1">
            <img
              src={logo}
              alt="Shorecrest Digital"
              width={199}
              height={32}
              loading="lazy"
              decoding="async"
              className="h-8 w-auto"
            />
            <p className="mt-5 max-w-sm leading-relaxed text-muted-foreground">
              Shorecrest Digital is a boutique growth agency for Enrolled Agents,
              tax firms, CPA firms and accounting firms across the United States and
              Canada, helping firm owners grow their book of business through client
              acquisition strategies.
            </p>
          </div>
          <nav aria-label="Footer" className="contents">
            <FooterGroup
              title="Services"
              links={[
                ["/services/google-ads", "Google Ads"],
                ["/services/facebook-ads", "Facebook Ads"],
                ["/services/seo", "Google SEO"],
                ["/services/geo", "GEO (AI SEO)"],
              ]}
            />
            <FooterGroup
              title="Industries"
              links={[
                ["/industries/cpa-firms", "CPA Firms & Partners"],
                ["/industries/enrolled-agents", "Enrolled Agents"],
                ["/industries/tax-preparation-firms", "Tax Preparation Firms"],
                ["/industries/tax-resolution-firms", "Tax Resolution Firms"],
                ["/industries/tax-planning-firms", "Tax Planning Firms"],
                ["/industries/cross-border-firms", "Cross-Border Firms"],
              ]}
            />
            <FooterGroup
              title="Tax Services"
              links={[
                ["/tax-services/cra-irs-audit", "CRA/IRS Audit"],
                ["/tax-services/corporate-tax", "Corporate Tax"],
                ["/tax-services/backfile-taxes", "Backfile Taxes"],
                ["/tax-services/rd-tax-credits", "R&D Tax Credits"],
                ["/tax-services/real-estate-tax", "Real Estate Tax"],
              ]}
            />
            <FooterGroup
              title="Company"
              links={[
                ["/about", "About"],
                ["/results", "Client Results"],
                ["/blog", "Knowledge Base"],
                ["/blueprint", "Custom Market Plan"],
                ["/strategy", "Book a Strategy Call"],
              ]}
            />
          </nav>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground">
          <span>Copyright {new Date().getFullYear()} © Shorecrest Digital</span>
          <span className="hidden sm:inline" aria-hidden="true">
            •
          </span>
          <Link to="/privacy-policy" className="text-gold hover:underline">
            Privacy Policy
          </Link>
          <span className="hidden sm:inline" aria-hidden="true">
            •
          </span>
          <Link
            to="/terms-and-conditions"
            className="text-gold hover:underline"
          >
            Terms &amp; Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}
