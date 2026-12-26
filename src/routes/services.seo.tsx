import { createFileRoute } from "@tanstack/react-router";
import {
  BadgeCheck,
  FileSearch,
  MapPin,
  PenLine,
  Search,
  Star,
  Target,
  Users,
} from "lucide-react";
import { breadcrumbJsonLd, faqJsonLd, pageHead, serviceJsonLd } from "@/lib/seo";
import {
  BookCall,
  ExampleDashboard,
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

const reasons = [
  {
    title: "Leads that don’t stop when ad spend does",
    body: "Search keeps bringing in leads without paying per click.",
  },
  {
    title: "Better margins for established firms",
    body: "Once it’s built, search brings better margins and a steadier flow of leads.",
  },
  {
    title: "Show up in the map pack",
    body: "Appear in Google’s local results when owners search for an accountant near them.",
  },
  {
    title: "On the shortlist before the first call",
    body: "Be part of the research bigger clients do before they ever reach out.",
  },
];

const problems = [
  {
    title: "It Takes Time To Build",
    body: "SEO takes longer to show results than advertising, depending on the services you want to grow. That’s why newer firms usually start with ads. But for established, scaling firms, search brings better margins and a steadier flow of leads that doesn’t stop when the ad spend does.",
  },
  {
    title: "The Algorithm Keeps Changing",
    body: "You can rank number one one day and be on page two the next. Google keeps rewarding websites that give visitors a better experience, so a site built once and left alone slowly slips down the results.",
  },
  {
    title: "Generalist Pages Don’t Rank",
    body: "A homepage that lists every service you offer competes with every firm in your city. Google rewards pages that go deep on one service, one industry or one type of client, and most firm websites don’t have them.",
  },
];

const solutions: Solution[] = [
  {
    title: "Build A Moat Around Your Firm’s Specialty",
    body: "Going broad puts you up against every firm in your city. We position your firm and partners as the experts in a specific pain point, industry, demographic or type of client, then build your website around it, so you become the obvious answer for that search.",
    examples: ["Tax resolution for contractors", "Cross-border tax", "Crypto tax"],
  },
  {
    title: "Write For Your Future Clients, Not About Your Firm",
    body: "Your website isn’t about you. It’s about the clients you want. We rewrite your pages to lead with their problems and how you solve them. Once they know you can help, then they’ll care about your story and your credentials.",
    examples: ["Their problems first", "How you help", "Credentials second"],
  },
  {
    title: "Build Authority Google Trusts",
    body: "We build the authority Google looks for: backlinks, reviews on your Google Business Profile, strong service and content pages, internal links that tie everything together, and video that builds trust before anyone picks up the phone.",
    examples: ["Backlinks", "Service & content pages", "Internal linking", "Video"],
  },
  {
    title: "Give Visitors A Softer Next Step",
    body: "Not everyone is ready to book a consultation. We add lower-commitment calls to action that give visitors value first, then nurture them until they’re ready. For a tax resolution firm, that could be a calculator showing how much they might be overpaying.",
    examples: ["Tax calculator", "Email newsletter", "Free tools"],
  },
];

const steps: Step[] = [
  { when: "Month 1", title: "Positioning", body: "Pick the specialty your firm will own in search." },
  { when: "Month 1", title: "Search Audit", body: "Where you rank on Google today and which searches matter." },
  { when: "Month 2", title: "Website Rewrite", body: "Pages that lead with your clients’ problems." },
  { when: "Month 2", title: "Service Pages", body: "One strong page for every service you want to grow." },
  { when: "Month 3", title: "Content", body: "Answers to the questions clients ask Google." },
  { when: "Month 3–4", title: "Authority", body: "Backlinks, internal links and video." },
  { when: "Month 4", title: "Softer Next Steps", body: "Calculators and newsletters that nurture visitors." },
  { when: "Month 6+", title: "Track & Expand", body: "Double down on the pages that bring in clients." },
];

const whyUs = [
  {
    icon: Target,
    title: "Accounting Firm Specialists",
    body: "We specialize in accounting, bookkeeping and tax firms, so we know what your clients search for.",
  },
  {
    icon: BadgeCheck,
    title: "Specialty Positioning",
    body: "We make your firm the clear expert in one area instead of one more generalist competing on every keyword.",
  },
  {
    icon: PenLine,
    title: "Written For Your Clients",
    body: "Every page leads with your clients’ problems and how you solve them, then your story and credentials.",
  },
  {
    icon: MapPin,
    title: "Local Search Built In",
    body: "Google Business Profile, reviews and location pages, so you show up in the map pack where you practise.",
  },
];

const callIncludes = [
  {
    icon: Search,
    title: "Google Visibility Check",
    body: "Where your firm ranks today for the services you want to grow.",
  },
  {
    icon: Users,
    title: "Competitor Check",
    body: "Which firms outrank you for the searches that matter, and why.",
  },
  {
    icon: FileSearch,
    title: "Gap Report",
    body: "Where the gaps are, and what it would take to close them.",
  },
];

const faqs: [string, string][] = [
  [
    "What does an SEO agency for accountants do?",
    "We pick the specialty your firm should own in search, rewrite your service pages, build location and question pages, fix technical issues, earn links and track which pages bring in consultations. The goal is clients from Google without paying per click.",
  ],
  [
    "Why hire an SEO agency that specializes in accountants?",
    "General SEO agencies chase traffic. We specialize in accounting, bookkeeping and tax firms, so we target the searches that turn into high-value clients, not the ones that bring in price shoppers.",
  ],
  [
    "What does Google SEO include?",
    "Positioning your firm around a clear specialty, rewriting your website around your clients’ problems, a strong page for every service you want to grow, content that answers the questions clients search, your Google Business Profile and reviews, and the backlinks and internal links that build authority.",
  ],
  [
    "How long does SEO take to work?",
    "Longer than advertising, and it depends on the services you want to grow and how competitive your market is. That’s why newer firms usually start with ads. For established firms, search builds a steadier flow of leads that doesn’t stop when the ad spend does.",
  ],
  [
    "Do I need a new website?",
    "Not necessarily. Often we can rewrite and restructure the pages you already have so they lead with your clients’ problems. If your current site is holding you back, we’ll tell you on the strategy call.",
  ],
  [
    "Should I invest in SEO or Google Ads?",
    "Google Ads brings in leads fastest. SEO takes longer to build but keeps working without paying per click. Many firms start with Google Ads to bring in clients now while SEO builds in the background, and the two work best together.",
  ],
  [
    "Do you also help with ChatGPT and AI search?",
    "Yes. Getting recommended by ChatGPT, Gemini and other AI tools is its own service, GEO (AI SEO). It builds on the same foundation as Google SEO, so the two work well together.",
  ],
  [
    "Do you work with firms in both the US and Canada?",
    "Yes. We work with Enrolled Agents, tax firms, CPA firms and accounting firms across the United States and Canada, including firms handling IRS and CRA work.",
  ],
];

export const Route = createFileRoute("/services/seo")({
  head: () =>
    pageHead({
      title: "SEO Agency for Accountants | Shorecrest Digital",
      description:
        "Shorecrest is an SEO agency for accountants. We help Enrolled Agents, tax, CPA and accounting firms across the US and Canada rank on Google for the services they want to grow.",
      path: "/services/seo",
      jsonLd: [
        serviceJsonLd({
          name: "SEO Agency for Accountants",
          serviceType: "Search engine optimization",
          description: "Shorecrest is an SEO agency for accountants. We help Enrolled Agents, tax, CPA and accounting firms across the US and Canada rank on Google for the services they want to grow.",
          path: "/services/seo",
        }),
        breadcrumbJsonLd([
          ["Google SEO", "/services/seo"],
        ]),
        faqJsonLd(faqs),
      ],
    }),
  component: GoogleSeoPage,
});

function GoogleSeoPage() {
  return (
    <main>
      <ServiceHero
        eyebrow="SEO Agency For Accountants"
        title="The SEO Agency For Accountants Who Want To Be Found First"
        lede="We’re an SEO agency for accountants. Business owners search Google before they call an accountant. We help Enrolled Agents, tax firms, CPA firms and accounting firms across the US and Canada rank for the services they want to grow, so the right clients find them first."
        badges={["Google Search Rankings", "Google Business Profile", "Service & Content Pages"]}
        visual={<MapPackMockup />}
      />
      <WhyChannel
        title="Bigger Clients Do Their Own Research"
        intro="Larger businesses may respond to ads, but they’re far more likely to do their own due diligence. They search Google, read your pages and reviews, and compare their options before they ever reach out. SEO puts you in that research, and it works best alongside your advertising."
        reasons={reasons}
        visual={<GoogleResultsMockup />}
      />
      <Problems
        title="Is Your Firm On Their Shortlist?"
        intro="Search is worth it, but it isn’t a shortcut. Here’s what makes it hard."
        items={problems}
        callout="If your firm doesn’t show up when a business owner searches Google for help, you’re not on the shortlist, no matter how good your work is."
      />
      <Solutions
        title="How We Fix It: Build A Moat Around Your Firm"
        intro="We don’t chase every keyword. We make your firm the clear expert in what you do best, then build the content, authority and next steps that turn searchers into clients."
        items={solutions}
      />
      <Process
        intro="Search builds over months, not days. Here’s how we build it, step by step."
        steps={steps}
        cta="Start my search plan"
      />
      <Transparency
        title="You’ll See Exactly What Search Brings In"
        intro="You’ll see where you rank, how much traffic Google brings in, how many calls come from your Google Business Profile, and which visitors became consultations."
      >
        <ExampleDashboard
          title="Search Performance"
          kpis={[
            ["Organic visitors", "2,840"],
            ["Page-one keywords", "64"],
            ["Google Business calls", "37"],
            ["Consultations booked", "21"],
          ]}
          series={[
            { label: "Organic visitors", values: [420, 480, 610, 760, 940, 1180, 1420, 1690, 1980, 2260, 2540, 2840], max: 3000, area: true },
            { label: "Consultations booked", values: [2, 3, 3, 5, 6, 8, 10, 12, 14, 16, 19, 21], max: 25, dashed: true },
          ]}
          chartLabel="Example chart: organic visitors grow from 420 to 2,840 a month and consultations from 2 to 21 over 12 months"
          pills={["Rankings tracked", "Tracked to signed client"]}
        />
      </Transparency>
      <WhyShorecrest
        title="Why Accountants Choose Shorecrest As Their SEO Agency"
        intro="We don’t chase every keyword. We make your firm the obvious answer on Google for the clients you want most."
        items={whyUs}
        testimonial={{
          src: "/danny-mybookly.webp",
          alt: "Danny K., Managing Director at MyBookly Accounting",
          width: 640,
          height: 853,
          position: "object-[50%_15%]",
          quote:
            "Within a few months, our firm generated 3x more business clients than we did with a prior agency.",
          name: "Danny K.",
          role: "Managing Director, MyBookly",
        }}
      />
      <TaxServices title="SEO Works For The Services You Want More Of" />
      <ServiceRelatedLinks current="/services/seo" cases={["/results/mybookly", "/results/hoang-dieu-cpa", "/results/streamline-accounting"]} hideOtherServices />
      <RelatedArticles
        title="Doing SEO Yourself?"
        intro="Our complete guide covers the keywords, pages, local SEO and links we use for accounting firms."
        slugs={["seo-for-accountants"]}
        showMoreLink={false}
      />
      <BookCall
        title="See Where Your Firm Ranks Today"
        text="Book a free strategy call. We’ll check how your firm shows up on Google for the services you want to grow, and show you where the gaps are."
        includes={callIncludes}
        cardTitle="Google SEO Strategy Call"
      />
      <Faq title="Google SEO FAQs" faqs={faqs} />
    </main>
  );
}

/** A Google results page with the firm ranking first, as an example of SEO. */
function GoogleResultsMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[420px]" aria-hidden="true">
      <div className="overflow-hidden rounded-[12px] border border-cream-foreground/10 bg-white shadow-[8px_8px_0_0_var(--color-navy-deep)]">
        <div className="border-b border-cream-foreground/10 px-5 py-4">
          <div className="flex items-center gap-2 rounded-full border border-cream-foreground/15 px-4 py-2 text-[13px] text-cream-foreground/80">
            <Search className="h-4 w-4 text-cream-foreground/50" />
            cross-border tax accountant toronto
          </div>
        </div>
        <div className="space-y-4 px-5 py-5 text-[13.5px] leading-relaxed">
          <div className="rounded-[8px] border border-[#a8823a]/40 bg-[#fbf8f2] px-4 py-3">
            <p className="text-[11px] text-cream-foreground/60">yourfirm.com › cross-border-tax</p>
            <p className="mt-0.5 font-bold text-[#1a3a8f]">
              Cross-Border Tax Accountant in Toronto | Your Firm CPA
            </p>
            <p className="mt-1 text-cream-foreground/75">
              US citizens in Canada: FBAR, treaty elections and dual returns,
              handled by a team that only does cross-border tax.
            </p>
            <p className="mt-2 flex items-center gap-1 text-[12px] font-semibold text-cream-foreground/70">
              <Star className="h-3.5 w-3.5 fill-[#e1b34d] text-[#e1b34d]" />
              4.9 · 86 Google reviews
            </p>
          </div>
          {[0, 1].map((i) => (
            <div key={i} className="space-y-2 px-1 opacity-60">
              <span className="block h-2.5 w-28 rounded bg-cream-foreground/10" />
              <span className="block h-3 w-56 rounded bg-cream-foreground/15" />
              <span className="block h-2.5 w-full rounded bg-cream-foreground/10" />
            </div>
          ))}
        </div>
      </div>
      <FloatingPill icon={BadgeCheck} className="-bottom-5 -left-3 sm:-left-8">
        Ranked first
      </FloatingPill>
    </div>
  );
}

/** Hero: Google's local map pack with the firm in the top spot. */
function MapPackMockup() {
  const others = [
    { name: "Another Accounting Co.", rating: "4.3", reviews: 21 },
    { name: "Main Street Tax Services", rating: "4.1", reviews: 9 },
  ];
  return (
    <div className="relative mx-auto w-full max-w-[420px]" aria-hidden="true">
      <div className="overflow-hidden rounded-[12px] border border-cream-foreground/10 bg-white text-cream-foreground shadow-[10px_10px_0_0_var(--color-gold)]">
        <div className="border-b border-cream-foreground/10 px-4 py-3.5">
          <div className="flex items-center gap-2 rounded-full border border-cream-foreground/15 px-4 py-2 text-[13px] text-cream-foreground/80">
            <Search className="h-4 w-4 text-cream-foreground/50" />
            small business accountant near me
          </div>
        </div>
        {/* Simple map strip */}
        <div className="relative h-[118px] overflow-hidden bg-[#eef1ec]">
          <svg viewBox="0 0 420 118" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
            <path d="M0 78 C90 60 150 96 240 70 S360 40 420 56" stroke="#ffffff" strokeWidth="10" fill="none" />
            <path d="M120 0 C130 40 110 80 140 118" stroke="#ffffff" strokeWidth="7" fill="none" />
            <path d="M300 0 C290 50 320 80 310 118" stroke="#ffffff" strokeWidth="6" fill="none" />
            <rect x="20" y="12" width="70" height="40" rx="6" fill="#dfe7da" />
            <rect x="330" y="76" width="70" height="32" rx="6" fill="#dfe7da" />
          </svg>
          <MapPin className="absolute top-[22px] left-[44%] h-9 w-9 fill-[#a8823a] text-white drop-shadow" />
          <MapPin className="absolute top-[54px] left-[18%] h-6 w-6 fill-cream-foreground/35 text-white" />
          <MapPin className="absolute top-[40px] left-[76%] h-6 w-6 fill-cream-foreground/35 text-white" />
        </div>
        <div className="space-y-3 px-4 py-4 text-[13px]">
          <div className="rounded-[8px] border border-[#a8823a]/40 bg-[#fbf8f2] px-4 py-3">
            <p className="font-bold">Your Firm CPA</p>
            <p className="mt-1 flex items-center gap-1 text-[12px] font-semibold text-cream-foreground/70">
              4.9
              <span className="flex">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-[#e1b34d] text-[#e1b34d]" />
                ))}
              </span>
              (86) · Accountant · Open now
            </p>
            <div className="mt-2.5 flex gap-2">
              <span className="rounded-full bg-navy-deep px-3 py-1 text-[11px] font-semibold text-foreground">Call</span>
              <span className="rounded-full border border-cream-foreground/20 px-3 py-1 text-[11px] font-semibold">Website</span>
              <span className="rounded-full border border-cream-foreground/20 px-3 py-1 text-[11px] font-semibold">Directions</span>
            </div>
          </div>
          {others.map((o) => (
            <div key={o.name} className="px-4 opacity-60">
              <p className="font-semibold">{o.name}</p>
              <p className="mt-0.5 flex items-center gap-1 text-[12px] text-cream-foreground/70">
                {o.rating}
                <Star className="h-3 w-3 fill-cream-foreground/40 text-cream-foreground/40" />({o.reviews}) · Accountant
              </p>
            </div>
          ))}
        </div>
      </div>
      <FloatingPill icon={MapPin} className="-bottom-5 -left-3 sm:-left-8">
        Top spot in the map pack
      </FloatingPill>
    </div>
  );
}
