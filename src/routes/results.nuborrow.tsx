import { createFileRoute, Link } from "@tanstack/react-router";
import { breadcrumbJsonLd, caseStudyJsonLd, pageHead } from "@/lib/seo";
import { Check } from "lucide-react";
import { CaseStudyDashboard } from "@/components/case-study-dashboard";

/*
 * Nuborrow case study (Google Ads), a past client.
 *
 * Figures come from monthly Google Ads reports sent to Nuborrow:
 * - Sep 2021: 204 conversions. Borrowing Against (Mobile) 125 @ 12.81% / $253.30,
 *   Competitors 53 @ 8.2% / $222.48, Second Mortgage 19 @ 5.26% / $525.33,
 *   Brand 7 @ 6.93% / $119.36. Blended ~$266 (spend ~$54.3K / 204).
 * - Apr 2022: 449 leads (347 call ads, 11 website calls, 91 website forms),
 *   CPL about $70.
 * - May 2022: 401 leads. Borrowing Against (Mobile): 341 conversions at $87.60 CPL.
 * - Jul 2022: 274 leads (79 email, 15 website calls, 183 calls from ads).
 *   Mortgage Loan (Mobile) 199 @ $123.21, Competitors 19 @ $323.30,
 *   Brand 16 @ $205.24, Second Mortgage 10 @ $371.65, HELOC 3 @ $791.42.
 * Monthly ad spend was about $40,000.
 */

const ADAM_PHOTO = "/adam-ross-nuborrow.webp";

export const Route = createFileRoute("/results/nuborrow")({
  head: () =>
    pageHead({
      title: "Nuborrow Google Ads Case Study | Shorecrest Digital",
      description:
        "How Nuborrow, a Canadian mortgage brokerage, generated 449 leads in a single month at about $70 per lead from a $40,000 per month Google Ads budget.",
      path: "/results/nuborrow",
      ogTitle:
        "Nuborrow Case Study: 449 Leads in One Month From Google Ads | Shorecrest Digital",
      type: "article",
      jsonLd: [
        caseStudyJsonLd({
          headline: "Nuborrow Google Ads Case Study",
          description: "How Nuborrow, a Canadian mortgage brokerage, generated 449 leads in a single month at about $70 per lead from a $40,000 per month Google Ads budget.",
          path: "/results/nuborrow",
          clientName: "Nuborrow",
        }),
        breadcrumbJsonLd([
          ["Results", "/results"],
          ["Nuborrow", "/results/nuborrow"],
        ]),
      ],
    }),
  component: NuborrowCaseStudy,
});

const toc = [
  { id: "challenge", label: "The Challenge" },
  { id: "solution", label: "The Solution" },
  { id: "results", label: "The Results" },
  { id: "conclusion", label: "The Conclusion" },
];

type CampaignRow = { name: string; conversions: number; rate?: string; cpl: string };
type Month = { month: string; leads: string; detail: string; campaigns?: CampaignRow[] };

const months: Month[] = [
  {
    month: "September 2021",
    leads: "204 conversions",
    detail: "Four campaigns at a blended cost of about $266 per conversion. Borrowing Against (Mobile) did most of the work.",
    campaigns: [
      { name: "Borrowing Against (Mobile)", conversions: 125, rate: "12.81%", cpl: "$253.30" },
      { name: "Competitors", conversions: 53, rate: "8.20%", cpl: "$222.48" },
      { name: "Second Mortgage", conversions: 19, rate: "5.26%", cpl: "$525.33" },
      { name: "Brand", conversions: 7, rate: "6.93%", cpl: "$119.36" },
    ],
  },
  {
    month: "April 2022",
    leads: "449 leads",
    detail: "347 call ads, 11 website calls and 91 website forms, at about $70 per lead.",
  },
  {
    month: "May 2022",
    leads: "401 leads",
    detail: "Borrowing Against (Mobile) led with 341 conversions at $87.60 per lead.",
  },
  {
    month: "July 2022",
    leads: "274 leads",
    detail: "183 calls from ads, 79 emails and 15 website calls. Mortgage Loan (Mobile) carried the month.",
    campaigns: [
      { name: "Mortgage Loan (Mobile)", conversions: 199, cpl: "$123.21" },
      { name: "Competitors", conversions: 19, cpl: "$323.30" },
      { name: "Brand", conversions: 16, cpl: "$205.24" },
      { name: "Second Mortgage", conversions: 10, cpl: "$371.65" },
      { name: "HELOC", conversions: 3, cpl: "$791.42" },
    ],
  },
];

function NuborrowCaseStudy() {
  return (
    <main>
      {/* Hero */}
      <section className="hero-bg pt-[152px] pb-14 text-center">
        <div className="mx-auto max-w-5xl px-6">
          <p className="eyebrow">Case Study: Nuborrow</p>
          <h1 className="mt-5 text-4xl leading-tight sm:text-5xl">
            Mortgage Brokerage Generates{" "}
            <span className="text-gold">449 Leads</span> In One Month From
            Google Ads
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground">
            We managed a $40,000 per month Google Ads budget and brought the
            cost per lead down to about $70.
          </p>
          <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-lg border-2 border-gold text-left shadow-2xl shadow-black/50">
            <CaseStudyDashboard
              initials="NB"
              photo={{ src: ADAM_PHOTO, alt: "Adam Ross of Nuborrow" }}
              firm="Nuborrow"
              channel="Google Search & Call Ads"
              period="Sep 2021 to Jul 2022"
              kpis={[
                { value: "$40K", label: "Monthly Google Ads spend" },
                { value: "1,328", label: "Leads in 4 reported months" },
                { value: "449", label: "Leads in peak month" },
                { value: "~$70", label: "Lowest cost per lead" },
              ]}
              funnelTitle="Leads by reported month"
              showRates={false}
              funnel={[
                { label: "Sep 2021 (conversions)", value: 204, width: 45 },
                { label: "Apr 2022", value: 449, width: 100 },
                { label: "May 2022", value: 401, width: 89 },
                { label: "Jul 2022", value: 274, width: 61 },
              ]}
              sourceNote="Leads and conversions from Nuborrow’s monthly Google Ads reports."
            />
          </div>
        </div>
      </section>

      {/* Article */}
      <article className="bg-cream text-cream-foreground">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <h2 className="text-4xl sm:text-5xl">
            The marketing results for{" "}
            <span className="text-gold">Nuborrow</span>
          </h2>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-cream-foreground/70">
            <span className="font-semibold text-gold underline">Nuborrow</span>{" "}
            is a Canadian mortgage brokerage that helps homeowners refinance,
            take out second mortgages and borrow against the equity in their
            homes.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-cream-foreground/70">
            With $40,000 a month going into Google Ads, every campaign had to
            pull its weight. In April 2022, the account produced 449 leads at
            about $70 each.
          </p>

          {/* TOC + Quote */}
          <div className="mt-10 grid gap-6 sm:grid-cols-[260px_1fr]">
            <nav className="rounded-lg bg-gold-soft/60 p-5">
              <p className="font-display text-sm font-semibold">
                Table of Contents
              </p>
              <ul className="mt-3 space-y-2">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="flex items-center gap-2 text-base font-medium text-cream-foreground/80 transition-colors hover:text-cream-foreground"
                    >
                      <Check className="h-3.5 w-3.5 text-cream-foreground" />
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <blockquote className="rounded-lg bg-cream-foreground/5 p-6">
              {/* DRAFT: get Adam's approval on this wording before publishing. */}
              <p className="text-base italic leading-relaxed text-cream-foreground/80">
                "Shaun ran our Google Ads when we were spending $40,000 a
                month, and he treated that budget like it was his own. He knew
                which campaigns were bringing in real borrowers and which ones
                were wasting money, and he was always straight with us about
                the numbers. Our phones kept ringing, and our cost per lead kept
                coming down."
              </p>
              <footer className="mt-4 flex items-center gap-3">
                <img
                  src={ADAM_PHOTO}
                  alt="Adam Ross"
                  width={36}
                  height={36}
                  loading="lazy"
                  decoding="async"
                  className="h-9 w-9 rounded-full object-cover"
                />
                <p className="text-xs font-semibold text-cream-foreground/70">
                  Adam Ross, Founder @ Nuborrow
                </p>
              </footer>
            </blockquote>
          </div>

          {/* The Challenge */}
          <h3 id="challenge" className="mt-16 scroll-mt-28 text-3xl sm:text-4xl">
            The Challenge
          </h3>
          <div className="mt-5 max-w-3xl space-y-4 text-base leading-relaxed text-cream-foreground/70">
            <p>
              Mortgage is one of the most expensive categories on Google.
              Banks, lenders and other brokers all bid on the same searches,
              and a single click can cost more than a lunch.
            </p>
            <p>
              <strong className="text-cream-foreground">Big budget, small margin for waste:</strong>{" "}
              At $40,000 a month, a campaign that drifts for two weeks burns
              thousands of dollars. Nuborrow needed someone watching the
              account closely enough to catch that early.
            </p>
            <p>
              <strong className="text-cream-foreground">Leads, not clicks:</strong>{" "}
              Homeowners looking to refinance or borrow against their home
              usually want to talk to someone. The account had to turn searches
              into phone calls and form fills, not just site visits.
            </p>
            <p>
              <strong className="text-cream-foreground">Knowing what worked:</strong>{" "}
              With several campaigns running at once, Nuborrow needed to see
              which ones were actually producing leads so budget could move to
              the winners.
            </p>
          </div>

          {/* The Solution */}
          <h3 id="solution" className="mt-14 scroll-mt-28 text-3xl sm:text-4xl">
            The Solution
          </h3>
          <div className="mt-5 max-w-3xl space-y-4 text-base leading-relaxed text-cream-foreground/70">
            <p>
              <strong className="text-cream-foreground">Campaigns built around intent:</strong>{" "}
              We split the account into campaigns that matched what borrowers
              were searching for: Second Mortgage, Borrowing Against, Mortgage
              Loan, Brand and Competitors. Each one had its own ads and its own
              budget, so we could see exactly what each search type cost.
            </p>
            <p>
              <strong className="text-cream-foreground">Mobile and call ads first:</strong>{" "}
              Most of these borrowers searched on their phones and wanted to
              talk. We built dedicated mobile campaigns and leaned on call ads,
              so a homeowner could reach a broker in one tap.
            </p>
            <p>
              <strong className="text-cream-foreground">Landing page testing:</strong>{" "}
              We tested landing pages against each other to lift the share of
              visitors who called or filled out a form.
            </p>
            <p>
              <strong className="text-cream-foreground">Tracking every lead source:</strong>{" "}
              Calls from ads, website calls, forms and emails were tracked
              separately and reported every month. That made it clear which
              campaigns deserved more budget and which needed to be cut back.
            </p>
          </div>

          {/* The Results */}
          <h3 id="results" className="mt-14 scroll-mt-28 text-3xl sm:text-4xl">
            The Results
          </h3>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-cream-foreground/70">
            Across four reported months, the account produced 1,328 leads and
            conversions. Here is how each month broke down:
          </p>
          <ul className="mt-6 max-w-3xl space-y-4">
            {months.map((m) => (
              <li key={m.month} className="rounded-lg bg-cream-foreground/5 p-5">
                <p className="font-display text-lg">
                  {m.month}: <span className="text-gold">{m.leads}</span>
                </p>
                <p className="mt-1 text-base leading-relaxed text-cream-foreground/70">
                  {m.detail}
                </p>
                {m.campaigns && (
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[420px] text-left text-sm">
                      <thead>
                        <tr className="border-b border-cream-foreground/15 text-xs font-bold text-cream-foreground/60">
                          <th className="py-2 pr-3 font-bold">Campaign</th>
                          <th className="py-2 pr-3 text-right font-bold">Conversions</th>
                          {m.campaigns.some((c) => c.rate) && (
                            <th className="py-2 pr-3 text-right font-bold">Conv. rate</th>
                          )}
                          <th className="py-2 text-right font-bold">Cost per conversion</th>
                        </tr>
                      </thead>
                      <tbody className="[font-variant-numeric:lining-nums]">
                        {m.campaigns.map((c) => (
                          <tr key={c.name} className="border-b border-cream-foreground/10 last:border-0">
                            <td className="py-2 pr-3 font-semibold text-cream-foreground/85">{c.name}</td>
                            <td className="py-2 pr-3 text-right text-cream-foreground/70">{c.conversions}</td>
                            {m.campaigns!.some((x) => x.rate) && (
                              <td className="py-2 pr-3 text-right text-cream-foreground/70">{c.rate}</td>
                            )}
                            <td className="py-2 text-right text-cream-foreground/70">{c.cpl}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-cream-foreground/70">
            April 2022 was the strongest month: 449 leads at about $70 each,
            with most of them coming in as phone calls straight from the ads.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-cream-foreground/70">
            The bigger story is cost. In September 2021, a conversion cost
            about $266 on average. By April 2022, a lead cost about $70. The
            mobile campaigns made the difference: Borrowing Against (Mobile)
            and Mortgage Loan (Mobile) each produced more conversions than
            every other campaign combined in their month. In July 2022,
            Mortgage Loan (Mobile) was also the cheapest campaign per lead.
          </p>

          {/* The Conclusion */}
          <h3 id="conclusion" className="mt-14 scroll-mt-28 text-3xl sm:text-4xl">
            The Conclusion
          </h3>
          <div className="mt-5 max-w-3xl space-y-4 text-base leading-relaxed text-cream-foreground/70">
            <p>
              Managing $40,000 a month in one of Google’s most expensive
              categories taught us how to make a large budget accountable:
              separate campaigns by intent, make it easy for people to call,
              and report on every lead source.
            </p>
            <p>
              We bring that same discipline to accounting and tax firms today.
              Whether you spend $2,000 or $20,000 a month, every dollar should
              be traceable to a lead.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mx-auto max-w-5xl px-6 pb-20">
          <div className="rounded-lg hero-bg px-8 py-12 text-center text-foreground">
            <h2 className="font-display text-3xl sm:text-4xl">
              Want Us To Build a Strategy for Your Firm?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              Click below to book a free strategy call. We will walk you through
              the exact plan your firm can use to attract more clients and
              increase revenue using a predictable, measurable approach.
            </p>
            <Link
              to="/strategy"
              className="btn-gold mt-7 text-xs uppercase tracking-wide"
            >
              Book a Strategy Call
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
