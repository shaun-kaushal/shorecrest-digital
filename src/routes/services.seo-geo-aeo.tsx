import { createFileRoute } from "@tanstack/react-router";
import {
  BadgeCheck,
  FileSearch,
  PenLine,
  Search,
  Sparkles,
  Target,
} from "lucide-react";
import { faqJsonLd, pageHead } from "@/lib/seo";
import {
  BookCall,
  ExampleDashboard,
  Faq,
  FirmStrip,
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
    title: "Get recommended by AI search",
    body: "Show up when owners ask ChatGPT or Gemini which accountant to call.",
  },
  {
    title: "On the shortlist before the first call",
    body: "Be part of the research bigger clients do before they ever reach out.",
  },
];

const problems = [
  {
    title: "It Takes Time To Build",
    body: "SEO and AEO take longer to show results than advertising, depending on the services you want to grow. That’s why newer firms usually start with ads. But for established, scaling firms, search brings better margins and a steadier flow of leads that doesn’t stop when the ad spend does.",
  },
  {
    title: "The Algorithm Keeps Changing",
    body: "You can rank number one one day and be on page two the next. Google keeps rewarding websites that give visitors a better experience, so a site built once and left alone slowly slips down the results.",
  },
  {
    title: "AI Search Rewards Authority",
    body: "ChatGPT and other AI tools answer the question directly, so many people never visit a website at all. They recommend the firms with the strongest authority: quality content, backlinks and a clear specialty. If that’s not you, you’re left off the list.",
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
    title: "Build Authority Google And AI Trust",
    body: "We build the authority that both Google and AI tools look for: backlinks, strong service and content pages, internal links that tie everything together, and video that builds trust before anyone picks up the phone.",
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
  { when: "Month 1", title: "Search Audit", body: "Where you show up on Google and AI search today." },
  { when: "Month 2", title: "Website Rewrite", body: "Pages that lead with your clients’ problems." },
  { when: "Month 2", title: "Service Pages", body: "One strong page for every service you want to grow." },
  { when: "Month 3", title: "Content", body: "Answers to the questions clients ask Google and AI." },
  { when: "Month 3–4", title: "Authority", body: "Backlinks, internal links and video." },
  { when: "Month 4", title: "Softer Next Steps", body: "Calculators and newsletters that nurture visitors." },
  { when: "Month 6+", title: "Track & Expand", body: "Double down on the pages that bring in clients." },
];

const whyUs = [
  {
    icon: Target,
    title: "Accounting Firms Only",
    body: "We only work with accounting, bookkeeping and tax firms, so we know what your clients search for and ask AI.",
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
    icon: Sparkles,
    title: "Built For AI Search",
    body: "Content, backlinks and structure that help ChatGPT, Gemini and other AI tools recommend your firm.",
  },
];

const callIncludes = [
  {
    icon: Search,
    title: "Google Visibility Check",
    body: "Where your firm ranks today for the services you want to grow.",
  },
  {
    icon: Sparkles,
    title: "AI Search Check",
    body: "Whether ChatGPT and Gemini mention your firm when owners ask who to call.",
  },
  {
    icon: FileSearch,
    title: "Gap Report",
    body: "Where the gaps are, and what it would take to close them.",
  },
];

const faqs: [string, string][] = [
  [
    "What’s the difference between SEO, GEO and AEO?",
    "SEO gets your firm ranking in Google search results. GEO (generative engine optimization) gets your firm cited and recommended by AI tools like ChatGPT and Gemini. AEO (answer engine optimization) makes your content the direct answer to the questions your clients ask. They all build on the same foundation: a clear specialty, strong content and real authority.",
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
    "How do you get my firm recommended by ChatGPT and other AI tools?",
    "AI tools recommend the firms with the strongest authority on a topic. We build that authority with a clear specialty, quality service and content pages, backlinks, internal linking and video, so your firm is the one they cite when someone asks who to call.",
  ],
  [
    "Do you work with firms in both the US and Canada?",
    "Yes. We work with Enrolled Agents, tax firms, CPA firms and accounting firms across the United States and Canada, including firms handling IRS and CRA work.",
  ],
];

export const Route = createFileRoute("/services/seo-geo-aeo")({
  head: () =>
    pageHead({
      title: "SEO, GEO & AEO for Accounting Firms | Shorecrest Digital",
      description:
        "Get found on Google and recommended by ChatGPT, Gemini and other AI search tools. SEO, GEO and AEO for tax, CPA and accounting firms.",
      path: "/services/seo-geo-aeo",
      jsonLd: faqJsonLd(faqs),
    }),
  component: SeoGeoAeoPage,
});

function SeoGeoAeoPage() {
  return (
    <main>
      <ServiceHero
        eyebrow="SEO, GEO & AEO For Accounting Firms"
        title="Get Found On Google And Recommended By AI Search"
        lede="Your next client might ask Google, ChatGPT or Gemini which accountant to call. We help Enrolled Agents, tax firms, CPA firms and accounting firms across the US and Canada rank in search (SEO), get cited by AI tools (GEO), and show up as the direct answer to their questions (AEO)."
        badges={["SEO: Google Search", "GEO: AI Search", "AEO: Answer Engines"]}
        image={{
          src: "/ada-zhang-streamline.webp",
          alt: "Ada Z., Director at Streamline Accounting",
          width: 760,
          height: 953,
          position: "object-[50%_12%]",
          caption: "Streamline Accounting",
          subcaption: "Ada Z., Director",
          stat: "183%",
          statLabel: "More qualified consultations",
        }}
      />
      <FirmStrip />
      <WhyChannel
        title="Bigger Clients Do Their Own Research"
        intro="Larger businesses may respond to ads, but they’re far more likely to do their own due diligence. They search Google, ask ChatGPT for the top accountants who can solve their problem, and compare their options before they ever reach out. SEO and AEO put you in that research, and they work best alongside your advertising."
        reasons={reasons}
        visual={<AiAnswerMockup />}
      />
      <Problems
        title="Is Your Firm On Their Shortlist?"
        intro="Search is worth it, but it isn’t a shortcut. Here’s what makes it hard."
        items={problems}
        callout="If your firm doesn’t show up when a business owner asks Google or ChatGPT who to call, you’re not on the shortlist, no matter how good your work is."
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
        intro="You’ll see where you rank, how much traffic search brings in, how often AI tools mention your firm, and which visitors became consultations."
      >
        <ExampleDashboard
          title="Search Performance"
          kpis={[
            ["Organic visitors", "2,840"],
            ["Page-one keywords", "64"],
            ["AI search mentions", "18"],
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
        title="Why Shorecrest For SEO & AI Search?"
        intro="We don’t chase every keyword. We make your firm the obvious answer for the clients you want most, on Google and in AI search."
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
      <BookCall
        title="See Where Your Firm Shows Up Today"
        text="Book a free strategy call. We’ll check how your firm appears on Google and in AI search for the services you want to grow, and show you where the gaps are."
        includes={callIncludes}
        cardTitle="SEO & AI Search Strategy Call"
      />
      <Faq title="SEO, GEO & AEO FAQs" faqs={faqs} />
    </main>
  );
}

/** An AI search answer that recommends the firm, as an example of GEO. */
function AiAnswerMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[420px]" aria-hidden="true">
      <div className="overflow-hidden rounded-[12px] border border-cream-foreground/10 bg-white shadow-[8px_8px_0_0_var(--color-navy-deep)]">
        <div className="flex items-center gap-2 border-b border-cream-foreground/10 px-5 py-3.5 text-xs font-bold text-cream-foreground/60">
          <Sparkles className="h-4 w-4 text-[#a8823a]" />
          AI search
        </div>
        <div className="space-y-4 px-5 py-5">
          <p className="ml-auto w-fit max-w-[85%] rounded-[14px] rounded-br-[4px] bg-navy-deep px-4 py-2.5 text-[13.5px] leading-relaxed text-foreground">
            Who’s the best cross-border tax accountant for a US citizen living
            in Toronto?
          </p>
          <div className="text-[13.5px] leading-relaxed">
            <p>
              Here are firms that specialize in US-Canada cross-border tax for
              Americans living in Ontario:
            </p>
            <div className="mt-3 rounded-[8px] border border-[#a8823a]/40 bg-[#fbf8f2] px-4 py-3">
              <p className="font-bold">1. Your Firm CPA</p>
              <p className="mt-1 text-cream-foreground/75">
                Focuses on cross-border returns for US citizens in Canada,
                including FBAR and treaty elections.
              </p>
              <span className="mt-2 inline-block rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-cream-foreground/60">
                yourfirm.com
              </span>
            </div>
            <div className="mt-3 space-y-2 px-1 opacity-60">
              <span className="block h-3 w-40 rounded bg-cream-foreground/15" />
              <span className="block h-2.5 w-full rounded bg-cream-foreground/10" />
              <span className="block h-2.5 w-[75%] rounded bg-cream-foreground/10" />
            </div>
          </div>
        </div>
      </div>
      <FloatingPill icon={BadgeCheck} className="-bottom-5 -left-3 sm:-left-8">
        Recommended first
      </FloatingPill>
    </div>
  );
}
