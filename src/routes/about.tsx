import { createFileRoute, Link } from "@tanstack/react-router";
import { breadcrumbJsonLd, pageHead, pageJsonLd } from "@/lib/seo";
import shaun from "@/assets/shaun-kaushal-shorecrest.webp";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: "About Shorecrest Digital: Marketing for Accounting Firms",
      description:
        "Meet Shaun Kaushal and the Shorecrest Digital approach: marketing systems built for accounting, bookkeeping and tax firms.",
      path: "/about",
      ogTitle: "About Shorecrest Digital",
      ogDescription:
        "A boutique growth partner for accounting, bookkeeping and tax firms. See how we work and what clients say.",
      jsonLd: [
        pageJsonLd({
          type: "AboutPage",
          name: "About Shorecrest Digital",
          description:
            "Meet Shaun Kaushal and the Shorecrest Digital approach: marketing systems built for accounting, bookkeeping and tax firms.",
          path: "/about",
          about: { "@id": "https://shorecrest.co/#organization" },
        }),
        breadcrumbJsonLd([["About", "/about"]]),
      ],
    }),
  component: About,
});

const values = [
  {
    title: "One industry, deeply",
    body: "We specialize in accounting, bookkeeping and tax firms, so nothing has to be translated from another market.",
  },
  {
    title: "Systems over campaigns",
    body: "A channel you keep, not a burst of leads that stops the day spend stops.",
  },
  {
    title: "Qualified over plenty",
    body: "Filtering happens before the calendar, so partner time goes to real opportunities.",
  },
];

function About() {
  return (
    <main>
      <section className="hero-bg-dots pt-[160px] pb-[88px]">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="eyebrow">About Shorecrest Digital</p>
          <h1 className="mt-5 text-4xl leading-tight">
            A boutique growth partner for{" "}
            <span className="text-gold">financial firms</span>
          </h1>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
            We help Enrolled Agents, tax firms, CPA firms and accounting firms
            across the US and Canada grow their book of business through client
            acquisition strategies that compound over time.
          </p>
        </div>
      </section>

      <section className="border-y border-border/60 bg-navy py-16">
        <div className="mx-auto grid max-w-5xl items-start gap-10 px-6 md:grid-cols-[320px_1fr]">
          <div className="aspect-[4/5] max-h-[360px] overflow-hidden rounded-lg">
            <img
              src={shaun}
              alt="Shaun (Sachin) Kaushal, Growth Partner at Shorecrest Digital"
              width={720}
              height={1280}
              className="h-full w-full object-cover object-center"
            />
          </div>
          <div>
            <h2 className="text-4xl leading-snug">
              Meet Shaun (Sachin) Kaushal
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Shaun started Shorecrest Digital after
              seeing how many capable firms relied entirely on referrals and
              word of mouth. He has worked with accounting firms of all sizes,
              from those generating $500k+ per year to $20M per year. The work
              is straightforward: define the firm's positioning, build authority
              where business owners are already looking, and engineer
              qualification before a prospect ever reaches the calendar.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Firms we partner with typically see a measurable lift in qualified
              consultations within the first 90 days. Not because of more
              traffic, but because the right people are the ones booking.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <p className="font-display text-lg text-gold">
                Shaun (Sachin) Kaushal
              </p>
              <a
                href="https://www.linkedin.com/in/kaushal-sachin/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Shaun (Sachin) Kaushal on LinkedIn"
                className="text-gold transition-opacity hover:opacity-80"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
            <p className="text-base text-muted-foreground">
              Growth Partner @ Shorecrest Digital
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-cream text-cream-foreground">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-4xl">Shaun's background</h2>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-cream-foreground/75">
            Shaun started his career in client success and account management. At Intuit QuickBooks, he was an account manager who had hundreds of conversations with accountants, advising them on technology, getting the most out of QuickBooks Online, and how they could win more clients.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-cream-foreground/75">
            He then moved into SEO as an account manager at Jonas Software, advising clients on how to use SEO to bring in new business.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-cream-foreground/75">
            At IsoMetrix Software, he became a growth marketing manager and finally had the chance to apply everything he had learned, planning and executing marketing that helped the company drive more revenue.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-cream-foreground/75">
            Next, at SearchAtlas, he was the agency partner for DarkHorse CPA, a very large accounting firm, along with many other companies. His responsibility was advising DarkHorse on its SEO and content strategy, as well as its website strategy.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-cream-foreground/75">
            For the past 2+ years, Shaun has worked directly with accounting firms earning between $500K and $20M a year. He advises them on SEO, GEO/AEO, Google Ads and Facebook Ads to bring in highly qualified consultations.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-4xl">How we work</h2>
          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="card-gold p-7">
                <h3 className="text-2xl">{v.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream text-cream-foreground">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-4xl">Who we work with</h2>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-cream-foreground/75">
            Shorecrest works only with firms in the financial services space:
            CPA firms, Enrolled Agents, tax preparation firms, tax resolution
            firms and bookkeeping practices in the US and Canada. Most are
            owner-led firms earning between $500K and $20M a year that get
            their best clients through referrals and want a second, predictable
            source of new business.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-cream-foreground/75">
            Because we stay in one industry, we already know the services you
            sell, the seasons your firm moves through, and the rules that apply
            to advertising financial services. That saves your team from
            explaining the basics and keeps campaigns compliant from day one.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-4xl">What we do</h2>
          <div className="mt-9 grid gap-6 md:grid-cols-2">
            {[
              ["Google Ads", "Reach people searching for a tax or accounting professional right now, and send them to a page built to book a consultation.", "/services/google-ads"],
              ["Facebook Ads", "Find the people who need help but are not searching yet, such as owners with overdue returns or tax debt, and start the conversation.", "/services/facebook-ads"],
              ["SEO", "Rank your website for the services and cities you want, so good clients find you without paying per click.", "/services/seo"],
              ["GEO and AI search", "Make your firm easy for ChatGPT and other AI tools to recommend when someone asks who to hire.", "/services/geo"],
            ].map(([t, b, to]) => (
              <Link key={t} to={to} className="card-gold block p-7 transition-colors hover:border-gold/60">
                <h3 className="text-2xl">{t}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{b}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream text-cream-foreground">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-4xl">How an engagement works</h2>
          <ol className="mt-8 max-w-3xl space-y-5 text-base leading-relaxed text-cream-foreground/75">
            <li>
              <strong className="text-cream-foreground">1. Strategy call.</strong>{" "}
              We learn which clients you want, what you charge and where your
              current leads come from.
            </li>
            <li>
              <strong className="text-cream-foreground">2. Plan and build.</strong>{" "}
              We choose the channels that fit your firm, then build the ads,
              landing pages and tracking.
            </li>
            <li>
              <strong className="text-cream-foreground">3. Launch and qualify.</strong>{" "}
              Campaigns go live with screening in place, so the calendar fills
              with people who fit your firm.
            </li>
            <li>
              <strong className="text-cream-foreground">4. Review and improve.</strong>{" "}
              We report on consultations booked and clients signed, not just
              clicks, and adjust from there.
            </li>
          </ol>
          <p className="mt-8 max-w-3xl text-base leading-relaxed text-cream-foreground/75">
            Want proof first? Read our <Link to="/results" className="text-gold underline">client case studies</Link>.
          </p>
        </div>
      </section>

      <section id="strategy" className="section bg-cream text-cream-foreground">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <h2 className="text-4xl">Let's work together</h2>
          <p className="mt-4 text-base text-cream-foreground/75">
            Book a free 30-minute strategy session. No sales pitch, just a
            walkthrough of what a Firm Growth System would look like for your
            firm.
          </p>
          <Link to="/strategy" className="btn-dark mt-8">
            Receive a custom strategy
          </Link>
        </div>
      </section>
    </main>
  );
}
