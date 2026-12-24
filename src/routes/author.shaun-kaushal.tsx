import { createFileRoute, Link } from "@tanstack/react-router";
import { SITE_URL, absUrl, breadcrumbJsonLd, pageHead, pageJsonLd } from "@/lib/seo";
import { AUTHOR } from "@/lib/blog-posts";
import shaun from "@/assets/shaun-kaushal-shorecrest.webp";

const expertise = [
  "Google Ads",
  "Facebook Ads",
  "SEO/AEO",
  "Positioning",
  "Website Conversion",
];

export const Route = createFileRoute("/author/shaun-kaushal")({
  head: () =>
    pageHead({
      title: "Shaun Kaushal, Author | Shorecrest Digital",
      description:
        "Shaun Kaushal is the Growth Partner at Shorecrest Digital and writes about marketing and client acquisition for tax, CPA and accounting firms.",
      path: AUTHOR.path,
      jsonLd: [
        pageJsonLd({
          type: "ProfilePage",
          name: "Shaun Kaushal, Author",
          description:
            "Shaun Kaushal is the Growth Partner at Shorecrest Digital and writes about marketing and client acquisition for tax, CPA and accounting firms.",
          path: AUTHOR.path,
          mainEntity: { "@id": `${SITE_URL}${AUTHOR.path}#person` },
        }),
        {
          "@type": "Person",
          "@id": `${SITE_URL}${AUTHOR.path}#person`,
          name: AUTHOR.name,
          url: absUrl(AUTHOR.path),
          image: absUrl(shaun),
          alternateName: "Sachin Kaushal",
          sameAs: ["https://www.linkedin.com/in/kaushal-sachin/"],
          jobTitle: "Growth Partner",
          worksFor: {
            "@type": "Organization",
            name: "Shorecrest Digital",
            url: SITE_URL,
          },
          knowsAbout: expertise,
        },
        breadcrumbJsonLd([["Shaun Kaushal", AUTHOR.path]]),
      ],
    }),
  component: AuthorPage,
});

function AuthorPage() {
  return (
    <main>
      <section className="hero-bg-dots pt-[150px] pb-16 sm:pt-[170px] sm:pb-20">
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-6 md:grid-cols-[260px_1fr] md:gap-14">
          <div className="mx-auto w-52 overflow-hidden rounded-2xl border-2 border-gold/60 shadow-2xl shadow-black/40 md:w-full">
            <img
              src={shaun}
              alt="Shaun Kaushal"
              width={720}
              height={1280}
              className="h-64 w-full object-cover object-[50%_62%] md:h-80"
            />
          </div>
          <div className="text-center md:text-left">
            <p className="eyebrow">Author</p>
            <h1 className="mt-4 text-4xl sm:text-5xl">{AUTHOR.name}</h1>
            <p className="mt-2 text-base font-semibold text-gold">
              {AUTHOR.role}
            </p>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Shaun Kaushal is the Growth Partner at Shorecrest Digital, where he helps
              Enrolled Agents, tax firms, CPA firms and accounting firms across
              the US and Canada attract the right clients. He has spent
              his career in growth marketing and client success, and
              he writes about what actually brings accounting firms qualified
              consultations: positioning, offers, paid ads, SEO and AI search.
            </p>
            <ul className="mt-6 flex flex-wrap justify-center gap-2 md:justify-start">
              {expertise.map((e) => (
                <li
                  key={e}
                  className="rounded-full border border-border bg-card/50 px-3.5 py-1.5 text-sm font-semibold"
                >
                  {e}
                </li>
              ))}
            </ul>
            <Link to="/strategy" className="btn-gold mt-8">
              Book a strategy call with Shaun
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-cream text-cream-foreground">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-3xl sm:text-4xl">About {AUTHOR.name}</h2>
          <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-cream-foreground/75">
            <p>
              Shaun started in client success at Intuit QuickBooks, where he
              spoke with accountants every day about technology, winning
              clients and growing their firms. That is where he learned what
              accounting firm owners actually struggle with, and it still
              shapes what he writes.
            </p>
            <p>
              From there he moved through SEO account management at Jonas
              Software and growth marketing at IsoMetrix Software, then spent
              time as an agency partner at SearchAtlas before focusing fully on
              accounting and tax firms.
            </p>
            <p>
              Today he works directly with firms earning between $500K and $20M
              a year, running Google Ads, Facebook Ads, SEO and AI search
              (GEO) to bring in qualified consultations. The guides on this
              site come from that client work, including real cost-per-lead and
              conversion data.
            </p>
          </div>

          <h2 className="mt-14 text-3xl sm:text-4xl">What Shaun writes about</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              ["Paid ads", "Google Ads and Facebook Ads for tax, CPA and accounting firms, including Meta's financial ad rules."],
              ["SEO and AI search", "Ranking on Google and getting recommended by ChatGPT and other AI tools."],
              ["Offers and positioning", "Building an offer that wins clients instead of competing on price."],
              ["Sales and follow-up", "Speed to lead, discovery calls and turning consultations into signed clients."],
            ].map(([t, b]) => (
              <li
                key={t}
                className="rounded-md border border-cream-foreground/15 bg-white px-5 py-4 shadow-[0_3px_0_0_rgba(19,34,63,0.14)]"
              >
                <p className="font-bold">{t}</p>
                <p className="mt-1 text-sm text-cream-foreground/75">{b}</p>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/blog" className="btn-gold">
              Read Shaun's articles
            </Link>
            <Link to="/about" className="btn-dark">
              More about Shorecrest
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
