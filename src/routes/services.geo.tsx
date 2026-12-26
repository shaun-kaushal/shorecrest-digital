import { createFileRoute } from "@tanstack/react-router";
import {
  BadgeCheck,
  FileSearch,
  MessageSquareText,
  PenLine,
  Search,
  Sparkles,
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
    title: "Be the name AI tools give",
    body: "Show up when owners ask ChatGPT, Gemini or Perplexity which accountant to call.",
  },
  {
    title: "Win full questions, not just keywords",
    body: "AI answers questions like “who handles cross-border tax for Americans in Toronto?”",
  },
  {
    title: "Prospects who already know your specialty",
    body: "People arrive knowing what you do best, because the answer told them.",
  },
  {
    title: "Early movers take the spots",
    body: "Most accounting firms haven’t started on AI search yet.",
  },
];

const problems = [
  {
    title: "There’s No Page Two",
    body: "AI tools give one answer with a handful of names. Ranking tenth on Google still gets you seen. Being tenth in AI search means you aren’t mentioned at all.",
  },
  {
    title: "AI Rewards Authority",
    body: "ChatGPT and other AI tools recommend the firms with the strongest authority: quality content, mentions on other trusted sites and a clear specialty. If that’s not you, you’re left off the list.",
  },
  {
    title: "Generic Pages Get Ignored",
    body: "A page that says “we offer tax and accounting services” gives AI nothing to quote. AI tools pull from pages that answer a specific question clearly and directly.",
  },
];

const solutions: Solution[] = [
  {
    title: "Own A Clear Specialty",
    body: "AI tools recommend specialists. We position your firm as the expert in a specific pain point, industry or type of client, so there’s a clear reason to name you.",
    examples: ["Tax resolution for contractors", "Cross-border tax", "Crypto tax"],
  },
  {
    title: "Answer The Questions Clients Ask AI",
    body: "We write pages that answer the exact questions business owners type into ChatGPT, in plain language AI can quote directly: who you help, what it costs and how long it takes.",
    examples: ["Service FAQs", "Cost & timeline pages", "Comparison pages"],
  },
  {
    title: "Get Mentioned Across The Web",
    body: "AI tools trust firms that other sites talk about. We build mentions on directories, review sites and industry publications, so your firm’s name shows up wherever AI looks.",
    examples: ["Directories", "Reviews", "Industry mentions"],
  },
  {
    title: "Structure Your Site For AI",
    body: "We add the structured data, clear headings and consistent firm details that help AI tools understand who you are, where you work and what you do.",
    examples: ["Schema markup", "Consistent firm details", "Clear page structure"],
  },
];

const steps: Step[] = [
  { when: "Month 1", title: "AI Visibility Audit", body: "Which AI tools name your firm today, and who they name instead." },
  { when: "Month 1", title: "Positioning", body: "Pick the specialty AI tools should know you for." },
  { when: "Month 2", title: "Question Research", body: "The questions your clients ask ChatGPT and Gemini." },
  { when: "Month 2", title: "Answer Pages", body: "Clear pages AI can quote directly." },
  { when: "Month 3", title: "Structured Data", body: "Schema and firm details AI tools can read." },
  { when: "Month 3–4", title: "Mentions", body: "Directories, reviews and industry sites." },
  { when: "Month 4", title: "Track Mentions", body: "Check what AI says about your firm every month." },
  { when: "Month 6+", title: "Expand", body: "Win more questions in more AI tools." },
];

const whyUs = [
  {
    icon: Target,
    title: "Accounting Firm Specialists",
    body: "We specialize in accounting, bookkeeping and tax firms, so we know the questions your clients ask AI.",
  },
  {
    icon: BadgeCheck,
    title: "Specialty Positioning",
    body: "We make your firm the clear expert in one area, which is exactly what AI tools look for when they recommend someone.",
  },
  {
    icon: PenLine,
    title: "Written For Your Clients",
    body: "Every page answers your clients’ questions in plain language that AI tools can quote.",
  },
  {
    icon: Search,
    title: "Built On Real SEO",
    body: "GEO builds on the same foundation as Google SEO, so the work pays off on Google and in AI search.",
  },
];

const callIncludes = [
  {
    icon: Sparkles,
    title: "AI Search Check",
    body: "What ChatGPT, Gemini and Perplexity say when owners ask for a firm like yours.",
  },
  {
    icon: Users,
    title: "Competitor Check",
    body: "Which firms AI tools recommend instead of you.",
  },
  {
    icon: FileSearch,
    title: "Gap Report",
    body: "What it would take to get your firm named.",
  },
];

const faqs: [string, string][] = [
  [
    "What does an AI SEO agency for accountants do?",
    "We audit which AI tools mention your firm today, pick the specialty they should know you for, build pages that answer the questions clients ask AI, earn mentions on trusted sites and track what ChatGPT, Gemini, Claude and Google’s AI Overviews say about you every month.",
  ],
  [
    "Why hire an AI SEO agency that specializes in accountants?",
    "AI tools recommend firms they can clearly match to a question. We specialize in accounting, bookkeeping and tax firms, so we know the questions business owners ask AI and how to make your firm the clear answer.",
  ],
  [
    "What is GEO?",
    "GEO (generative engine optimization), often called AI SEO, gets your firm cited and recommended by AI tools like ChatGPT, Gemini, Perplexity and Google’s AI Overviews when someone asks which accountant to call.",
  ],
  [
    "How is GEO different from Google SEO?",
    "Google SEO gets your pages ranking in search results. GEO gets your firm named inside AI answers, where there’s no list of ten links to click. Both build on the same foundation: a clear specialty, strong content and real authority. That’s why they work best together.",
  ],
  [
    "What about AEO?",
    "AEO (answer engine optimization) means making your content the direct answer to a client’s question. It’s part of how we do GEO, so you get both.",
  ],
  [
    "How long does GEO take?",
    "It depends on your specialty and how much authority your firm already has online. Firms with a strong website and plenty of reviews tend to show up sooner. We track AI mentions every month so you can see the progress.",
  ],
  [
    "Can you guarantee ChatGPT will recommend my firm?",
    "No one can. AI tools decide what to say on their own. What we can do is build the specialty, content and authority they look for, and show you every month what they say about your firm.",
  ],
  [
    "Do you work with firms in both the US and Canada?",
    "Yes. We work with Enrolled Agents, tax firms, CPA firms and accounting firms across the United States and Canada, including firms handling IRS and CRA work.",
  ],
];

export const Route = createFileRoute("/services/geo")({
  head: () =>
    pageHead({
      title: "AI SEO Agency for Accountants | Shorecrest Digital",
      description:
        "Shorecrest is an AI SEO agency for accountants. We get Enrolled Agents, tax, CPA and accounting firms recommended by ChatGPT, Gemini, Claude and Google’s AI Overviews.",
      path: "/services/geo",
      jsonLd: [
        serviceJsonLd({
          name: "AI SEO Agency for Accountants",
          serviceType: "Generative engine optimization",
          description: "Shorecrest is an AI SEO agency for accountants. We get Enrolled Agents, tax, CPA and accounting firms recommended by ChatGPT, Gemini, Claude and Google’s AI Overviews.",
          path: "/services/geo",
        }),
        breadcrumbJsonLd([
          ["GEO (AI SEO)", "/services/geo"],
        ]),
        faqJsonLd(faqs),
      ],
    }),
  component: GeoPage,
});

function GeoPage() {
  return (
    <main>
      <ServiceHero
        eyebrow="AI SEO Agency For Accountants"
        title="The AI SEO Agency For Accountants Who Want AI To Recommend Them"
        lede="We’re an AI SEO agency for accountants. More business owners now ask ChatGPT, Gemini and Perplexity which accountant to hire, and many never click through to a website. We help Enrolled Agents, tax firms, CPA firms and accounting firms across the US and Canada become the firm AI tools name first."
        badges={["ChatGPT & Gemini", "Perplexity", "Google AI Overviews"]}
        visual={<AiAnswerMockup />}
      />
      <WhyChannel
        title="AI Search Is The New Referral"
        intro="Ask a friend for an accountant and you get one or two names. AI search works the same way: one answer, a short list, no page two. If your firm isn’t on that list, it doesn’t get the call. GEO puts you on it, and it builds on the same foundation as your Google SEO."
        reasons={reasons}
        visual={<AiVisibilityMockup />}
      />
      <Problems
        title="Is Your Firm In The Answer?"
        intro="AI search rewards a different kind of authority. Here’s what keeps most firms out."
        items={problems}
        callout="If your firm doesn’t come up when a business owner asks ChatGPT who to call, you’re not on the shortlist, no matter how good your work is."
      />
      <Solutions
        title="How We Get Your Firm Into The Answer"
        intro="We make your firm the clearest, most-cited expert in what you do best, so AI tools have a reason to name you."
        items={solutions}
      />
      <Process
        intro="AI visibility builds over months, not days. Here’s how we build it, step by step."
        steps={steps}
        cta="Start my AI search plan"
      />
      <Transparency
        title="You’ll See What AI Says About Your Firm"
        intro="Every month you’ll see which AI tools mention your firm, for which questions, and which of those visitors became consultations."
      >
        <ExampleDashboard
          title="AI Search Performance"
          kpis={[
            ["AI search mentions", "18"],
            ["Questions tracked", "40"],
            ["Visits from AI tools", "310"],
            ["Consultations booked", "9"],
          ]}
          series={[
            { label: "AI search mentions", values: [0, 1, 1, 2, 4, 5, 7, 9, 11, 13, 16, 18], max: 20, area: true },
            { label: "Consultations booked", values: [0, 0, 1, 1, 2, 2, 3, 4, 5, 6, 8, 9], max: 20, dashed: true },
          ]}
          chartLabel="Example chart: AI search mentions grow from 0 to 18 a month and consultations from 0 to 9 over 12 months"
          pills={["Mentions tracked monthly", "Tracked to signed client"]}
        />
      </Transparency>
      <WhyShorecrest
        title="Why Accountants Choose Shorecrest As Their AI SEO Agency"
        intro="We don’t chase every new tool. We make your firm the obvious answer for the clients you want most, wherever they ask."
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
      <TaxServices title="GEO Works For The Services You Want More Of" />
      <ServiceRelatedLinks current="/services/geo" cases={["/results/mybookly", "/results/hoang-dieu-cpa", "/results/streamline-accounting"]} hideOtherServices />
      <RelatedArticles
        title="Want To Do It Yourself?"
        intro="Our ChatGPT SEO guide covers how AI tools pick firms and what to fix first."
        slugs={["chatgpt-seo-for-accountants"]}
        showMoreLink={false}
      />
      <BookCall
        title="See What AI Says About Your Firm"
        text="Book a free strategy call. We’ll ask ChatGPT, Gemini and Perplexity about the services you want to grow, show you who they recommend today, and what it would take to get your firm named."
        includes={callIncludes}
        cardTitle="GEO Strategy Call"
      />
      <Faq title="GEO (AI SEO) FAQs" faqs={faqs} />
    </main>
  );
}

/** An AI search answer that recommends the firm, as an example of GEO. */
function AiAnswerMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[420px]" aria-hidden="true">
      <div className="overflow-hidden rounded-[12px] border border-cream-foreground/10 bg-white text-cream-foreground shadow-[10px_10px_0_0_var(--color-gold)]">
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

const platforms = ["ChatGPT", "Gemini", "Perplexity", "Google AI Overviews", "Copilot"];

/** A monthly AI visibility check across the main AI tools. */
function AiVisibilityMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[420px]" aria-hidden="true">
      <div className="overflow-hidden rounded-[12px] border border-cream-foreground/10 bg-white shadow-[8px_8px_0_0_var(--color-navy-deep)]">
        <div className="flex items-center gap-2 border-b border-cream-foreground/10 px-5 py-3.5 text-xs font-bold text-cream-foreground/60">
          <MessageSquareText className="h-4 w-4 text-[#a8823a]" />
          “Best cross-border tax accountant in Toronto?”
        </div>
        <ul className="divide-y divide-cream-foreground/10 px-5">
          {platforms.map((p) => (
            <li key={p} className="flex items-center justify-between py-3.5 text-[14px]">
              <span className="font-semibold">{p}</span>
              <span className="flex items-center gap-1.5 rounded-full bg-[#fbf8f2] px-2.5 py-1 text-[12px] font-semibold text-[#94701f]">
                <BadgeCheck className="h-3.5 w-3.5" />
                Your Firm named
              </span>
            </li>
          ))}
        </ul>
      </div>
      <FloatingPill icon={Sparkles} className="-bottom-5 -left-3 sm:-left-8">
        Checked monthly
      </FloatingPill>
    </div>
  );
}
