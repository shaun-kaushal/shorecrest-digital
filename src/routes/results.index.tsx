import { createFileRoute, Link } from "@tanstack/react-router";
import { breadcrumbJsonLd, pageHead, pageJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/results/")({
  head: () =>
    pageHead({
      title: "Accounting Firm Case Studies and Results | Shorecrest",
      description:
        "Case studies from accounting firms: a 4.2x return in 90 days, 26 new clients, 16 consultation requests in 45 days. See how Shorecrest gets results.",
      path: "/results",
      ogDescription:
        "Case studies covering ROI, lead generation, and Google growth strategies for accounting firms.",
      jsonLd: [
        pageJsonLd({
          type: "CollectionPage",
          name: "Client Results",
          description:
            "Case studies covering ROI, lead generation, and Google growth strategies for accounting firms.",
          path: "/results",
        }),
        breadcrumbJsonLd([["Results", "/results"]]),
      ],
    }),
  component: ResultsIndex,
});

const caseStudies = [
  {
    to: "/results/mybookly",
    title: "MyBookly Accounting Case Study",
    label: "MyBookly Accounting",
    date: "Case Study",
    excerpt:
      "See how this firm saw a 4.2x return in 90 days from Google Ads and SEO, signing 18 new clients.",
    facts: ["Channel: Google Ads and SEO", "Also: new website", "Result: 18 new clients, 4.2x return"],
  },
  {
    to: "/results/streamline-accounting",
    title: "Streamline Accounting Case Study",
    label: "Streamline Accounting",
    date: "Case Study",
    excerpt:
      "See how this firm got 16 consultation requests in its first 45 days of Google Ads.",
    facts: ["Firm: Calgary CPA firm for therapists", "Channel: Google Ads", "Result: 16 consultation requests in 45 days"],
  },
  {
    to: "/results/t-ledger-accounting",
    title: "T-Ledger Accounting Case Study",
    label: "T-Ledger Accounting",
    date: "Case Study",
    excerpt:
      "See how this firm signed 26 new clients in 90 days, with a 4.1x return on Facebook ads.",
    facts: ["Firm: Ontario accounting firm", "Channel: Facebook Ads", "Result: 26 new clients, 4.1x return"],
  },
  {
    to: "/results/hoang-dieu-cpa",
    title: "Hoang Dieu CPA Case Study",
    label: "Hoang Dieu CPA",
    date: "Case Study",
    excerpt:
      "See how this firm got 12 consultation requests in its first 45 days of Google Ads.",
    facts: ["Firm: BC cross-border tax firm", "Channel: Google Ads", "Result: 12 consultation requests in 45 days"],
  },
];

function ResultsIndex() {
  return (
    <main>
      <section className="hero-bg-dots pt-[160px] pb-16 text-center">
        <div className="mx-auto max-w-4xl px-6">
          <p className="eyebrow">Client Results</p>
          <h1 className="mt-4 text-4xl leading-tight">
            Results we've generated for our clients
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Real case studies from accounting, bookkeeping, and tax firms: the
            strategies we used and the returns they generated.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pt-16 text-center">
        <h2 className="text-3xl">How to read these case studies</h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Each case study covers one firm: who they are, the problem they had
          getting new clients, what we built and what happened. Results come
          from the firm's own booked consultations and signed clients, so the
          numbers reflect real business and not clicks or impressions.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Every firm and market is different, and these results are not a
          guarantee. They show what a focused system can do when the offer,
          the ads and the follow-up all work together. Two of the studies came
          from Google Ads, one from Facebook Ads and one from a full website,
          Google Ads and SEO program.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6 pt-12 pb-16">
        <ul className="space-y-6">
          {caseStudies.map((study) => (
            <li key={study.to}>
              <Link
                to={study.to}
                className="group grid overflow-hidden rounded-lg border border-border bg-navy transition-colors hover:border-gold/50 sm:grid-cols-[420px_1fr]"
              >
                <div
                  aria-hidden="true"
                  className="hero-bg flex h-48 items-center justify-center border-b border-border px-8 text-center sm:h-full sm:min-h-[230px] sm:border-r sm:border-b-0"
                >
                  <span className="font-display text-3xl leading-tight text-gold sm:text-4xl">
                    {study.label}
                  </span>
                </div>
                <div className="p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    {study.date} · {study.label}
                  </p>
                  <h2 className="mt-2 text-2xl transition-colors group-hover:text-gold sm:text-3xl">
                    {study.title}
                  </h2>
                  <span
                    className="mt-3 block h-px w-10 bg-gold/60"
                    aria-hidden="true"
                  />
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                    {study.excerpt}
                  </p>
                  <ul className="mt-4 space-y-1 text-sm text-muted-foreground">
                    {study.facts.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-24 text-center">
        <h2 className="text-3xl">Want results like these?</h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Book a free strategy call and we will walk through what a system
          like this would look like for your firm.
        </p>
        <Link to="/strategy" className="btn-gold mt-6">
          Book a strategy call
        </Link>
      </section>
    </main>
  );
}
