import { createFileRoute, Link } from "@tanstack/react-router";
import { breadcrumbJsonLd, caseStudyJsonLd, pageHead } from "@/lib/seo";
import { Check } from "lucide-react";
import { CaseStudyDashboard } from "@/components/case-study-dashboard";
import lee from "@/assets/lee-hoang-dieu-cpa.webp";

/*
 * Hoang Dieu CPA case study (Google Ads).
 *
 * Results cover the campaign's first 30 days, October 27 to November 25,
 * 2026. Impressions, clicks, ad spend and leads come from the Hoang Dieu CPA
 * Google Ads account. The 3.2x return and 4 new clients are Shorecrest's own
 * attribution figures.
 */

/** Set to an image path to replace the dashboard until the video testimonial is ready. */
const HERO_IMAGE: string | null = null;

export const Route = createFileRoute("/results/hoang-dieu-cpa")({
  head: () =>
    pageHead({
      title: "Hoang Dieu CPA Case Study | Shorecrest Digital",
      description:
        "How Hoang Dieu CPA, a BC cross-border tax firm, saw a 3.2x return in its first 30 days of Google Ads by targeting non-resident and international tax searches.",
      path: "/results/hoang-dieu-cpa",
      ogTitle:
        "Hoang Dieu CPA Case Study: 3.2x Return in 30 Days From Google Ads | Shorecrest Digital",
      type: "article",
      jsonLd: [
        caseStudyJsonLd({
          headline: "Hoang Dieu CPA Case Study",
          description: "How Hoang Dieu CPA, a BC cross-border tax firm, saw a 3.2x return in its first 30 days of Google Ads by targeting non-resident and international tax searches.",
          path: "/results/hoang-dieu-cpa",
          clientName: "Hoang Dieu CPA",
        }),
        breadcrumbJsonLd([
          ["Results", "/results"],
          ["Hoang Dieu CPA", "/results/hoang-dieu-cpa"],
        ]),
      ],
    }),
  component: HoangDieuCaseStudy,
});

const toc = [
  { id: "challenge", label: "The Challenge" },
  { id: "solution", label: "The Solution" },
  { id: "results", label: "The Results" },
  { id: "conclusion", label: "The Conclusion" },
];

function HoangDieuCaseStudy() {
  return (
    <main>
      {/* Hero */}
      <section className="hero-bg pt-[152px] pb-14 text-center">
        <div className="mx-auto max-w-5xl px-6">
          <p className="eyebrow">Case Study: Hoang Dieu CPA</p>
          <h1 className="mt-5 text-4xl leading-tight sm:text-5xl">
            CPA Firm Sees A <span className="text-gold">3.2x Return</span> In
            30 Days From Google Ads
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground">
            The firm signed 4 new cross-border tax clients from Google Ads in
            30 days.
          </p>
          <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-lg border-2 border-gold text-left shadow-2xl shadow-black/50">
            {/* Video testimonial goes here once it's recorded. */}
            {HERO_IMAGE ? (
              <img
                src={HERO_IMAGE}
                alt="Hoang Dieu CPA case study"
                className="aspect-video w-full object-cover"
              />
            ) : (
              <CaseStudyDashboard
                initials="HD"
                photo={{ src: lee, alt: "Lee Hoang of Hoang Dieu CPA" }}
                firm="Hoang Dieu CPA"
                channel="Google Search Ads"
                period="Oct 27 to Nov 25, 2026 · 30 days"
                kpis={[
                  { value: "3.2x", label: "Return on ad spend" },
                  { value: "4", label: "New clients signed" },
                  { value: "9", label: "Leads (forms + calls)" },
                ]}
                funnel={[
                  { label: "Leads (forms + calls)", value: 9, width: 100 },
                  { label: "New clients signed", value: 4, width: 55 },
                ]}
                sourceNote="Leads from Google Ads. Clients from Hoang Dieu CPA’s records."
              />
            )}
          </div>
        </div>
      </section>

      {/* Article */}
      <article className="bg-cream text-cream-foreground">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <h2 className="text-4xl sm:text-5xl">
            The marketing strategy for{" "}
            <span className="text-gold">Hoang Dieu CPA</span>
          </h2>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-cream-foreground/70">
            <span className="font-semibold text-gold underline">
              Hoang Dieu CPA
            </span>{" "}
            is a CPA firm in British Columbia that specializes in cross-border
            tax for people with ties to both Canada and the US.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-cream-foreground/70">
            Cross-border tax was the firm’s strongest service, and the one it
            wanted more of. We built a Google Ads campaign around that one
            specialty. In the first 30 days, it brought in 4 new clients and a
            3.2x return on ad spend.
          </p>

          {/* Table of contents */}
          <nav className="mt-10 max-w-sm rounded-lg bg-gold-soft/60 p-5">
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

          {/* The Challenge */}
          <h3 id="challenge" className="mt-16 scroll-mt-28 text-3xl sm:text-4xl">
            The Challenge
          </h3>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-cream-foreground/70">
            The firm wanted to double down on its cross-border tax specialty.
          </p>
          <div className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-cream-foreground/70">
            <p>
              Cross-border clients are some of the best clients a tax firm can
              have. Their returns are complex, they need help every year, and
              very few accountants are qualified to do the work. Non-residents
              filing in Canada, Americans living in BC and Canadians with US
              income or property all need someone who understands both systems.
            </p>
            <p>
              The challenge is reaching them. A cross-border client doesn’t
              search for “accountant near me.” They search for the exact
              problem they have, like a non-resident tax return, Canadian
              withholding tax or a US return for a non-resident. A general
              accounting campaign would spend most of its budget competing with
              every firm in the province for clients Hoang Dieu CPA didn’t want.
            </p>
          </div>

          {/* The Solution */}
          <h3 id="solution" className="mt-14 scroll-mt-28 text-3xl sm:text-4xl">
            The Solution
          </h3>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-cream-foreground/70">
            We built one focused Google Ads campaign around the searches only a
            cross-border client makes.
          </p>
          <div className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-cream-foreground/70">
            <p>
              <strong className="text-cream-foreground">
                Ad groups organized by situation.
              </strong>{" "}
              Instead of one broad campaign, the account was split by the
              client’s situation: non-resident Canadian tax returns,
              international tax, withholding tax for non-residents and US
              returns for non-resident aliens. Each group had its own ads
              speaking to that exact problem.
            </p>
            <p>
              <strong className="text-cream-foreground">
                Niche keywords, not broad ones.
              </strong>{" "}
              We bid on specific phrase and exact match searches, like
              “Canadian income tax for non residents” and “international tax
              preparation,” instead of expensive general accounting terms. These
              searches have less volume, almost no competition and a much
              higher share of people ready to hire.
            </p>
            <p>
              <strong className="text-cream-foreground">
                A landing page and a sales process to match.
              </strong>{" "}
              Clicks went to a landing page built around cross-border tax, with
              a lead form and a click-to-call option. We also worked with the
              firm on how to handle those calls, so that leads turned into
              signed clients.
            </p>
          </div>

          {/* The Results */}
          <h3 id="results" className="mt-14 scroll-mt-28 text-3xl sm:text-4xl">
            The Results
          </h3>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-cream-foreground/70">
            The numbers below cover the campaign’s first 30 days, from October
            27 to November 25, 2026.
          </p>
          <div className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-cream-foreground/70">
            <p>
              On $720 in ad spend, the campaign earned 128 clicks at an 8.3%
              click-through rate, well above average for search ads. Those
              clicks turned into 9 leads: 7 form submissions and 2 phone calls.
            </p>
            <p>
              4 of those leads became new clients, a 3.2x return on ad spend in
              the first month. The searches that brought in the most leads were
              the most specific ones, like “Canadian income tax for non
              residents” and “international tax preparation.”
            </p>
            <p>
              Just as important, the firm is now known on Google for the work it
              wants to do. Every lead that comes in is a cross-border client, not
              a general bookkeeping enquiry to turn away.
            </p>
          </div>

          {/* The Conclusion */}
          <h3 id="conclusion" className="mt-14 scroll-mt-28 text-3xl sm:text-4xl">
            The Conclusion
          </h3>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-cream-foreground/70">
            A specialty is only an advantage if the right clients can find it.
          </p>
          <div className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-cream-foreground/70">
            <p>
              Hoang Dieu CPA didn’t need a bigger budget or a broader campaign.
              It needed to show up for the handful of searches that only its
              ideal clients make. With a small budget aimed at those searches,
              the campaign paid for itself several times over in its first
              month.
            </p>
            <p>
              Most firms with a specialty are competing for general searches
              they don’t even want. Our job is to put your specialty in front of
              the people already looking for it.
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
