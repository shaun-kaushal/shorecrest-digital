import { CaseRelatedLinks } from "@/components/related-links";
import { createFileRoute, Link } from "@tanstack/react-router";
import { breadcrumbJsonLd, caseStudyJsonLd, pageHead } from "@/lib/seo";
import { Check } from "lucide-react";
import { WistiaVideo } from "@/components/wistia-video";
import { StatPills } from "@/components/stat-pills";
import wajahat from "@/assets/wajahat-t-ledger.webp";

/*
 * T-Ledger Accounting case study (Meta Ads).
 *
 * Results cover August 29 to November 26, 2026. Lead, booking and client
 * figures come from T-Ledger's GoHighLevel account; ad spend comes from the
 * T-Ledgers CAD Meta ad account. The 26 new clients are
 * the firm's total across all sources. The 4.1x return is Shorecrest's own figure.
 */

export const Route = createFileRoute("/results/t-ledger-accounting")({
  head: () =>
    pageHead({
      title: "T-Ledger Case Study: 26 New Clients, 4.1x Return | Shorecrest",
      description:
        "How T-Ledger Accounting, an Ontario accounting firm, fixed Facebook lead quality, saw a 4.1x return on Facebook ads and signed 26 new clients in 90 days.",
      path: "/results/t-ledger-accounting",
      ogTitle:
        "T-Ledger Case Study: 4.1x Return in 90 Days | Shorecrest",
      type: "article",
      jsonLd: [
        caseStudyJsonLd({
          headline: "T-Ledger Accounting Case Study",
          description: "How T-Ledger Accounting, an Ontario accounting firm, fixed Facebook lead quality, saw a 4.1x return on Facebook ads and signed 26 new clients in 90 days.",
          path: "/results/t-ledger-accounting",
          clientName: "T-Ledger Accounting",
        }),
        breadcrumbJsonLd([
          ["Results", "/results"],
          ["T-Ledger Accounting", "/results/t-ledger-accounting"],
        ]),
      ],
    }),
  component: TLedgerCaseStudy,
});

const toc = [
  { id: "challenge", label: "The Challenge" },
  { id: "solution", label: "The Solution" },
  { id: "results", label: "The Results" },
  { id: "conclusion", label: "The Conclusion" },
];

function TLedgerCaseStudy() {
  return (
    <main>
      {/* Hero */}
      <section className="hero-bg-dots pt-[152px] pb-14 text-center">
        <div className="mx-auto max-w-5xl px-6">
          <p className="eyebrow">Case Study: T-Ledger Accounting</p>
          <h1 className="mt-5 text-4xl leading-tight sm:text-5xl">
            Tax Firm Sees A <span className="text-gold">4.1x Return</span> In
            90 Days From Facebook Ads
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground">
            The firm signed 26 new clients in 90 days.
          </p>
          <StatPills
            stats={[
              { value: "4.1x", label: "return on ad spend" },
              { value: "45", label: "booked consultations" },
              { value: "26", label: "new clients signed" },
            ]}
          />
          <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-lg border-2 border-gold shadow-2xl shadow-black/50">
            <WistiaVideo id="61qm9i2stv" bare />
          </div>
        </div>
      </section>

      {/* Article */}
      <article className="bg-cream text-cream-foreground">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <h2 className="text-4xl sm:text-5xl">
            The marketing strategy for{" "}
            <span className="text-gold">T-Ledger Accounting</span>
          </h2>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-cream-foreground/70">
            <span className="font-semibold text-gold underline">
              T-Ledger Accounting
            </span>{" "}
            is an accounting firm in Ontario that works with small business
            owners on bookkeeping, corporate tax and CRA issues.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-cream-foreground/70">
            They came to us after running Facebook and Instagram ads with
            another agency. The ads were bringing in leads, but too many of
            them went nowhere. Once we rebuilt how leads were screened, offered
            and followed up with, the same channel started filling the calendar
            with business owners who actually wanted to talk.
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
              <p className="text-base italic leading-relaxed text-cream-foreground/80">
                "Our sales have gone 4x since I brought Shaun on board. Once he
                learned how our firm works, he adjusted the campaigns and we
                started seeing tangible results. November was one of our
                highest revenue months. Things are moving in the right
                direction."
              </p>
              <footer className="mt-4 flex items-center gap-3">
                <img
                  src={wajahat}
                  alt="Wajahat Ajmal"
                  width={36}
                  height={36}
                  loading="lazy"
                  decoding="async"
                  className="h-9 w-9 rounded-full object-cover"
                />
                <p className="text-xs font-semibold text-cream-foreground/70">
                  Wajahat Ajmal, Owner @ T-Ledger Accounting
                </p>
              </footer>
            </blockquote>
          </div>

          {/* The Challenge */}
          <h3 id="challenge" className="mt-16 scroll-mt-28 text-3xl sm:text-4xl">
            The Challenge
          </h3>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-cream-foreground/70">
            T-Ledger wasn’t short on leads. They were short on leads worth
            calling.
          </p>
          <div className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-cream-foreground/70">
            <p>
              Lead quality is the most common problem with Meta ads, and it
              comes from how people use the platform. Someone is scrolling, sees
              an ad, taps the form and becomes a lead in a few seconds. By the
              time the firm calls, they’ve forgotten why they reached out. Some
              numbers are fake. Some leads are spam or bots. The cost per lead
              looks fine in Ads Manager, but the team spends its week chasing
              people who were never going to become clients.
            </p>
            <p>
              The offer made it worse. T-Ledger’s ads led with a free
              consultation for services like bookkeeping and corporate tax.
              Those services are commoditized: every firm offers them, and every
              firm offers a free consultation. With nothing to set T-Ledger
              apart, the ads attracted price shoppers and casual browsers
              instead of business owners ready to switch accountants.
            </p>
            <p>
              And because the forms asked almost nothing, there was no way to
              tell a $500K business from someone who just wanted a personal
              return filed, until someone had already spent time on the phone.
            </p>
          </div>

          {/* The Solution */}
          <h3 id="solution" className="mt-14 scroll-mt-28 text-3xl sm:text-4xl">
            The Solution
          </h3>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-cream-foreground/70">
            We rebuilt the funnel so that only the right business owners made it
            to T-Ledger’s calendar, and so Meta learned who those people were.
          </p>
          <div className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-cream-foreground/70">
            <p>
              <strong className="text-cream-foreground">
                A survey that filters before the call.
              </strong>{" "}
              Every instant form became a short screening survey with
              conditional questions. Revenue qualifiers, business versus
              personal needs and the service they wanted sorted each lead before
              it reached the team, so the people who booked were the people
              T-Ledger wanted to serve.
            </p>
            <p>
              <strong className="text-cream-foreground">
                Clear messaging that tells Meta who to find.
              </strong>{" "}
              Video and image ads named the audience and the problem directly,
              like small business owners stressed about the CRA. Specific
              creative does two jobs on Meta: it makes the right person stop
              scrolling, and it teaches the algorithm who to show the ad to
              next.
            </p>
            <p>
              <strong className="text-cream-foreground">
                An offer worth choosing.
              </strong>{" "}
              For commoditized services like bookkeeping and corporate tax, a
              free consultation no longer works. We built stronger offers
              around the services T-Ledger wanted more of. Specialized services
              like cross-border tax don’t need to be as aggressive, but
              commoditized ones do, because the offer is the only thing
              separating one firm’s ad from the next.
            </p>
            <p>
              <strong className="text-cream-foreground">
                Fast follow-up and a call process.
              </strong>{" "}
              Every lead flowed straight into GoHighLevel so the team could
              reach out and call as soon as it came in, while the prospect still
              remembered the ad. Qualified leads were sent back to Meta, so
              campaigns could optimize for
              business owners who passed screening, not just form fills.
            </p>
          </div>

          {/* The Results */}
          <h3 id="results" className="mt-14 scroll-mt-28 text-3xl sm:text-4xl">
            The Results
          </h3>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-cream-foreground/70">
            The numbers below cover the most recent 90 days, from August 29 to
            November 26, 2026.
          </p>
          <div className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-cream-foreground/70">
            <p>
              T-Ledger’s Facebook and Instagram ads brought in 148 new leads
              over those 90 days. 45 of them booked a consultation, a 30%
              booking rate for leads that started with a tap on an ad.
            </p>
            <p>
              The firm signed 26 new clients in the same period, with a 4.1x
              return on what it spent on Meta.
            </p>
            <p>
              Just as important is what the team stopped doing. The screening
              survey filters out fake numbers and people who don’t remember
              filling out the form before they reach the calendar, so the
              team’s time goes to business owners who actually want to talk.
            </p>
          </div>

          {/* The Conclusion */}
          <h3 id="conclusion" className="mt-14 scroll-mt-28 text-3xl sm:text-4xl">
            The Conclusion
          </h3>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-cream-foreground/70">
            Facebook leads aren’t bad leads. Unscreened leads are.
          </p>
          <div className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-cream-foreground/70">
            <p>
              T-Ledger already had a channel that could reach thousands of
              business owners. What it needed was an offer worth responding to,
              a survey that filtered out the wrong fits, and a follow-up process
              fast enough to catch the right ones while they still remembered
              the ad.
            </p>
            <p>
              Most firms that give up on Meta ads are one funnel fix away from
              making them work. Our job is to build that funnel so every lead
              that reaches your calendar is worth the call.
            </p>
          </div>
        </div>

        {/* CTA */}
        <CaseRelatedLinks current="/results/t-ledger-accounting" />
        <div className="mx-auto max-w-5xl px-6 pb-20">
          <div className="rounded-lg hero-bg px-8 py-12 text-center text-foreground">
            <h2 className="font-display text-3xl sm:text-4xl">
              Want Us To Build a Strategy for Your Firm?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              Book a free strategy call to walk through a focused plan for
              attracting the right clients and growing your firm.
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
