import { createFileRoute } from "@tanstack/react-router";
import {
  BadgeCheck,
  CalendarCheck,
  ChartLine,
  FileText,
  PhoneCall,
  Receipt,
  Search,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { breadcrumbJsonLd, faqJsonLd, pageHead, serviceJsonLd } from "@/lib/seo";
import {
  BookCall,
  Faq,
  FloatingPill,
  Problems,
  Process,
  ServiceHero,
  Solutions,
  TaxServices,
  Transparency,
  WhyChannel,
  WhyShorecrest,
  type Solution,
  type Step,
} from "@/components/service-landing";
import { RelatedArticles } from "@/components/related-articles";
import { ServiceRelatedLinks } from "@/components/related-links";
import cryptoTax from "@/assets/results/google-ads-crypto-tax.webp";
import ecommerce from "@/assets/results/google-ads-ecommerce-accounting.webp";
import nonResident from "@/assets/results/google-ads-non-resident-tax.webp";
import npoCpa from "@/assets/results/google-ads-npo-cpa.webp";

const reasons = [
  {
    title: "Show up the moment they search",
    body: "Reach business owners while they’re actively looking for help.",
  },
  {
    title: "The fastest channel we work with",
    body: "Ads can start bringing in leads within days of launching.",
  },
  {
    title: "Niche searches, no bidding war",
    body: "Specific IRS and CRA forms and tax codes most firms never target.",
  },
  {
    title: "You own everything",
    body: "The ad account, the data and every lead belong to your firm.",
  },
];

const problems = [
  {
    title: "Everyone Bids On The Same Broad Keywords",
    body: "Most firms go after broad keywords like “small business accountant near me,” “corporate tax services” or “personal tax return.” They get a lot of searches, but every other firm in your city is bidding on them too.",
  },
  {
    title: "Higher Cost Per Click, More Competition",
    body: "More firms bidding on the same keyword pushes the cost per click up. And the person searching has a long list of accountants to choose from, so they’re likely reaching out to several of them at once.",
  },
  {
    title: "You End Up Competing On Price",
    body: "When every ad targets the same search with the same message, the only thing left to compare is price. You’re no longer the obvious choice, you’re one quote out of many.",
  },
];

const solutions: Solution[] = [
  {
    title: "A Compelling Offer, Not Another Free Consultation",
    body: "A free consultation is what every firm offers, so it’s no longer unique. We build an offer around your ideal client’s biggest hesitation, like a flat published fee, a fast quote or help switching from their old accountant, so your ad gives them a reason to pick you.",
    examples: ["Flat, published fees", "Quote within 48 hours", "We handle the switch"],
  },
  {
    title: "Niche Keywords Nobody Else Is Bidding On",
    body: "We go after the searches your competitors ignore: specific IRS and CRA forms and tax codes, and niche verticals most accountants don’t target. People are searching for them every day, and when your ad is the only one there, you get the click without the bidding war.",
    examples: ["IRS Form 5472 filing", "CRA T1135 foreign property", "Crypto tax accountant"],
  },
];

const steps: Step[] = [
  { when: "Day 1", title: "Keyword Research", body: "Find the niche searches your competitors ignore." },
  { when: "Day 3", title: "Offer Development", body: "An offer built around your client’s biggest hesitation." },
  { when: "Day 5", title: "Ad Copywriting", body: "Ads that speak to one specific problem." },
  { when: "Day 7", title: "Landing Pages", body: "A dedicated page for each service you want to grow." },
  { when: "Day 10", title: "Conversion Tracking", body: "Calls, forms and booked consultations tracked." },
  { when: "Day 14", title: "Lead Screening", body: "Qualifying questions and follow-up within minutes." },
  { when: "Day 21", title: "Campaign Launch", body: "Search, Local Service Ads and Business Profile go live." },
  { when: "Day 30–90", title: "Scale & Optimize", body: "Cut wasted spend, scale the keywords that convert." },
];

const results = [
  { src: cryptoTax, label: "Crypto Tax" },
  { src: ecommerce, label: "E-commerce Accounting" },
  { src: nonResident, label: "Non-Resident Tax" },
  { src: npoCpa, label: "NPO & Charity CPA" },
];

const whyUs = [
  {
    icon: Target,
    title: "Accounting Firm Specialists",
    body: "We specialize in accounting, bookkeeping and tax firms, so we know which searches turn into paying clients.",
  },
  {
    icon: Search,
    title: "Niche Keyword Strategy",
    body: "We find the IRS and CRA searches your competitors ignore, so you get the click without the bidding war.",
  },
  {
    icon: Sparkles,
    title: "Offers Worth Choosing",
    body: "Flat fees, fast quotes and switching help give searchers a reason to pick you over the next ad.",
  },
  {
    icon: ChartLine,
    title: "Tracked To The Client",
    body: "Calls, forms and consultations are tracked back to the keyword, so you know what every client cost.",
  },
];

const callIncludes = [
  {
    icon: Search,
    title: "Search Demand In Your Market",
    body: "What your ideal clients are searching for, and how often.",
  },
  {
    icon: Receipt,
    title: "Real Click Costs",
    body: "What clicks actually cost for the keywords that matter to your firm.",
  },
  {
    icon: TrendingUp,
    title: "Campaign Blueprint",
    body: "What a campaign would look like for your firm, from keywords to offer.",
  },
];

const faqs: [string, string][] = [
  [
    "What does a Google Ads agency for accountants do?",
    "We research the searches your ideal clients make, build the offer and landing pages, write the ads, set up call and form tracking, screen the leads and manage the account every week. You get booked consultations with business owners who need your services, without running the account yourself.",
  ],
  [
    "Why hire a Google Ads agency that specializes in accountants?",
    "A general agency learns your industry on your budget. We specialize in accounting, bookkeeping and tax firms, so we already know which searches turn into paying clients, which ones bring in price shoppers, and what Google allows in financial services ads.",
  ],
  [
    "How much should my firm spend on Google Ads?",
    "It depends on your market, the services you want to grow and how many new clients you can take on. We’d rather start with a budget you can keep up for at least 90 days than spend big for one month. On the strategy call, we’ll show you what clicks actually cost for the keywords that matter to your firm.",
  ],
  [
    "How fast will I see results?",
    "Google Ads is the fastest channel we work with. Ads can start bringing in leads within days of launching. The first few weeks are about learning which keywords and offers bring in the right clients, so give it 60 to 90 days before judging the results.",
  ],
  [
    "I’ve tried Google Ads before and it didn’t work. What’s different?",
    "Most failed campaigns we audit have the same three problems: broad keywords, a generic free consultation offer and slow follow-up. We change all three. Niche keywords, an offer worth choosing and leads contacted within minutes, not days.",
  ],
  [
    "Won’t I just get price shoppers?",
    "Broad keywords attract price shoppers. Niche keywords attract people with a specific problem who are looking for someone who understands it. We also use qualifying questions on your landing page so the wrong fits are filtered out before they reach your calendar.",
  ],
  [
    "Do I need a new website?",
    "No. We build dedicated landing pages for the services you want to grow. They convert better than sending ad clicks to your homepage, and your existing website stays as it is.",
  ],
  [
    "Who owns the Google Ads account?",
    "You do. The ad account, the data and every lead belong to your firm. If we ever stop working together, everything stays with you.",
  ],
  [
    "Should I run Google Ads or invest in SEO?",
    "Google Ads brings in leads fastest. SEO takes longer to build but keeps working without paying per click. Many firms start with Google Ads to bring in clients now while SEO builds in the background.",
  ],
];

export const Route = createFileRoute("/services/google-ads")({
  head: () =>
    pageHead({
      title: "Google Ads Agency for Accountants | Shorecrest Digital",
      description:
        "Shorecrest is a Google Ads agency for accountants. We build and manage Search, Local Service Ads and Business Profile campaigns that bring tax, CPA and accounting firms pre-qualified clients.",
      path: "/services/google-ads",
      jsonLd: [
        serviceJsonLd({
          name: "Google Ads Agency for Accountants",
          serviceType: "Google Ads management",
          description: "Shorecrest is a Google Ads agency for accountants. We build and manage Search, Local Service Ads and Business Profile campaigns that bring tax, CPA and accounting firms pre-qualified clients.",
          path: "/services/google-ads",
        }),
        breadcrumbJsonLd([
          ["Google Ads", "/services/google-ads"],
        ]),
        faqJsonLd(faqs),
      ],
    }),
  component: GoogleAdsPage,
});

function GoogleAdsPage() {
  return (
    <main>
      <ServiceHero
        eyebrow="Google Ads Agency For Accountants"
        title="The Google Ads agency for accountants who want clients, not clicks"
        lede="We're a Google Ads agency for accountants. We build and manage Google Search, Local Service Ads and Google Business Profile campaigns for Enrolled Agents, tax firms, CPA firms and accounting firms across the US and Canada. You show up when business owners search for help with the IRS, the CRA, corporate tax or bookkeeping, not when price shoppers do."
        badges={["Google Search Ads", "Local Service Ads", "Google Business Profile"]}
        visual={<LeadFeedMockup />}
      />
      <WhyChannel
        title="Your Next Client Is Searching Right Now"
        intro="Google Ads is the fastest way for an accounting firm to generate leads. It’s faster than Facebook Ads, and much faster than SEO, especially if you’re doing it on your own. The firms that win show up for the right searches with the right offer."
        reasons={reasons}
        visual={<SearchMockup />}
      />
      <Problems
        title="The Fastest Way To Get Leads Is Also The Easiest To Waste Money On"
        intro="The barrier to entry is low, so most firms end up in the same place."
        items={problems}
        callout="And it’s only getting worse. Google Ads keeps getting more expensive every year, so firms stuck in this cycle pay more each year for the same price shoppers."
      />
      <Solutions
        title="How We Fix It"
        intro="We don’t try to outbid every firm in your city. We change what you offer and what you bid on."
        items={solutions}
      />
      <Process
        intro="Done for you, from keyword research to booked consultations. Here’s how a campaign comes together."
        steps={steps}
      />
      <Transparency
        title="Real Campaigns. Real Numbers."
        intro="Every click, call and form is tracked, so you always know what each lead and each client cost. Here’s what that looks like in live Google Ads accounts we manage for accounting firms."
      >
        <div className="grid gap-8 md:grid-cols-2">
          {results.map((r) => (
            <figure
              key={r.label}
              className="overflow-hidden rounded-[10px] border border-cream-foreground/10 bg-white shadow-[8px_8px_0_0_var(--color-navy-deep)]"
            >
              <img
                src={r.src}
                alt={`Google Ads results for a ${r.label} campaign: impressions, cost and conversions`}
                width={1476}
                height={613}
                loading="lazy"
                decoding="async"
                className="w-full"
              />
              <figcaption className="flex items-center justify-between gap-3 border-t border-cream-foreground/10 px-5 py-3.5">
                <span className="font-bold">{r.label}</span>
                <span className="text-xs font-semibold text-cream-foreground/55">
                  Google Ads, Jan to Aug 2026
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Transparency>
      <WhyShorecrest
        title="Why Accountants Choose Shorecrest As Their Google Ads Agency"
        intro="We don’t try to outbid everyone. We find the searches worth winning, build an offer worth choosing and track every lead back to the keyword."
        items={whyUs}
        testimonial={{
          src: "/ada-zhang-streamline.webp",
          alt: "Ada Z., Director at Streamline Accounting",
          width: 760,
          height: 953,
          quote:
            "We’d worked with other SEO optimizers before and didn’t see results for a long time. With Shorecrest, we started seeing real results within just three to four months, and I’d highly recommend them to other small business owners.",
          name: "Ada Z.",
          role: "Director, Streamline Accounting",
        }}
      />
      <TaxServices title="Google Ads Work For The Services You Want More Of" />
      <ServiceRelatedLinks current="/services/google-ads" cases={["/results/streamline-accounting", "/results/hoang-dieu-cpa", "/results/mybookly"]} hideOtherServices />
      <RelatedArticles
        title="Running Google Ads Yourself?"
        intro="Our complete guide covers the keywords, offers, budgets and tracking we use for accounting firms."
        slugs={["google-ads-for-accountants"]}
        showMoreLink={false}
      />
      <BookCall
        title="See What Google Ads Could Do For Your Firm"
        text="Book a free strategy call. We’ll look at what your ideal clients search for in your market and show you what a campaign would look like for your firm."
        includes={callIncludes}
        cardTitle="Google Ads Strategy Call"
      />
      <Faq title="Google Ads FAQs" faqs={faqs} />
    </main>
  );
}

/** A Google results page with the firm's ad as the only one for a niche search. */
function SearchMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[420px]" aria-hidden="true">
      <div className="overflow-hidden rounded-[12px] border border-cream-foreground/10 bg-white shadow-[8px_8px_0_0_var(--color-navy-deep)]">
        <div className="border-b border-cream-foreground/10 px-4 py-4">
          <div className="flex items-center gap-3 rounded-full border border-cream-foreground/15 px-4 py-2.5 text-sm">
            <Search className="h-4 w-4 text-cream-foreground/50" />
            <span>irs form 5472 accountant</span>
          </div>
        </div>
        <div className="space-y-5 px-5 py-5">
          <div>
            <p className="text-xs font-bold text-cream-foreground">Sponsored</p>
            <div className="mt-2 flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-navy-deep font-display text-[11px] font-bold text-gold">
                YF
              </span>
              <div className="leading-tight">
                <p className="text-[13px] font-semibold">Your Firm CPA</p>
                <p className="text-[11px] text-cream-foreground/55">
                  yourfirm.com › form-5472
                </p>
              </div>
            </div>
            <p className="mt-2 text-[17px] leading-snug font-semibold text-[#1a3d8f]">
              Form 5472 Filing For Foreign-Owned LLCs | Flat Fee, Quote In 48
              Hours
            </p>
            <p className="mt-1 text-[13px] leading-relaxed text-cream-foreground/70">
              Missed a Form 5472? Avoid the $25,000 IRS penalty. Flat published
              fees and a quote within 48 hours.
            </p>
          </div>
          {[0, 1].map((i) => (
            <div key={i} className="space-y-2 opacity-60">
              <span className="block h-2.5 w-32 rounded bg-cream-foreground/15" />
              <span className="block h-3.5 w-[85%] rounded bg-[#1a3d8f]/20" />
              <span className="block h-2.5 w-full rounded bg-cream-foreground/10" />
              <span className="block h-2.5 w-[70%] rounded bg-cream-foreground/10" />
            </div>
          ))}
        </div>
      </div>
      <FloatingPill icon={BadgeCheck} className="-bottom-5 -left-3 sm:-left-8">
        The only ad for this search
      </FloatingPill>
    </div>
  );
}

/** Hero: high-intent searches turning into calls, forms and booked consults. */
function LeadFeedMockup() {
  const leads = [
    { icon: PhoneCall, type: "Call from ad", search: "irs payment plan help", time: "2 min ago" },
    { icon: FileText, type: "Form lead", search: "corporate tax accountant near me", time: "18 min ago" },
    { icon: CalendarCheck, type: "Consult booked", search: "back taxes accountant", time: "1 hr ago", booked: true },
  ];
  return (
    <div className="relative mx-auto w-full max-w-[420px]" aria-hidden="true">
      <div className="overflow-hidden rounded-[12px] border border-cream-foreground/10 bg-white text-cream-foreground shadow-[10px_10px_0_0_var(--color-gold)]">
        <div className="flex items-center justify-between border-b border-cream-foreground/10 px-5 py-3.5">
          <span className="flex items-center gap-2 text-xs font-bold text-cream-foreground/60">
            <Search className="h-4 w-4 text-[#a8823a]" />
            New leads from Google Ads
          </span>
          <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#2f7d4f]">
            <span className="h-2 w-2 rounded-full bg-[#2f9e5f]" />
            Live
          </span>
        </div>
        <ul className="divide-y divide-cream-foreground/10 px-5">
          {leads.map(({ icon: Icon, type, search, time, booked }) => (
            <li key={type} className="flex items-start gap-3 py-4">
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${
                  booked ? "bg-navy-deep text-gold" : "bg-[#fbf8f2] text-[#a8823a]"
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[14px] font-bold">{type}</p>
                  <p className="shrink-0 text-[11px] text-cream-foreground/50">{time}</p>
                </div>
                <p className="mt-0.5 truncate text-[12.5px] text-cream-foreground/65">
                  Searched “{search}”
                </p>
              </div>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between border-t border-cream-foreground/10 bg-[#fbf8f2] px-5 py-3 text-[12px]">
          <span className="text-cream-foreground/60">Price shoppers filtered out</span>
          <span className="font-bold text-[#94701f]">Business owners only</span>
        </div>
      </div>
      <FloatingPill icon={TrendingUp} className="-bottom-5 -left-3 sm:-left-8">
        4.2x return in 90 days
      </FloatingPill>
    </div>
  );
}
