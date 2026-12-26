import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, ChartLine, Target, Users } from "lucide-react";
import { breadcrumbJsonLd, faqJsonLd, pageHead, serviceJsonLd } from "@/lib/seo";
import {
  BookCall,
  Faq,
  Problems,
  Process,
  ServiceHero,
  Solutions,
  WhyShorecrest,
  type Solution,
  type Step,
} from "@/components/service-landing";
import { IndustryLeadCard } from "@/components/industry-hero-visual";
import { answerFor, callTextFor, copyFor } from "@/components/persona-copy";

const problems = [
  {
    title: "Referrals Are Great, But You Can’t Plan Around Them",
    body: "A strong referral month is followed by a quiet one, and nothing you do changes that. When partners can’t predict next quarter’s new clients, they can’t confidently hire, invest or take on bigger work.",
  },
  {
    title: "Partners Are The Sales Team",
    body: "The same people delivering the work are also expected to find the work. Marketing gets done in bursts between busy seasons, then stops the moment deadlines hit. That’s why most CPA firm marketing never compounds.",
  },
  {
    title: "The Clients You Get Aren’t The Clients You Want",
    body: "Firms want business owners with ongoing needs: corporate returns, bookkeeping, advisory, planning. Generic marketing attracts price shoppers and personal returns instead, which fills the calendar without growing revenue.",
  },
  {
    title: "Past Agencies Sent Leads, Not Clients",
    body: "Many firms have already tried an agency and got a pile of leads that never picked up the phone. Without screening and follow-up, volume turns into wasted partner hours.",
  },
  {
    title: "No Idea What’s Actually Working",
    body: "Marketing spend goes out, new clients come in, and the link between the two is a guess. Without tracking from ad click to signed engagement, there’s nothing to scale and nothing to cut.",
  },
];

const channelsBase: Solution[] = [
  {
    label: "Facebook & Instagram Ads",
    title: "Reach Owners Before They Start Shopping",
    body: "Most business owners don’t look for a new CPA until something goes wrong. We put your firm in front of them first, with offers built around the services you want more of. Every lead is screened with survey questions and fast follow-up before it reaches a partner.",
    examples: ["Corporate tax returns", "Tax planning", "Advisory"],
    path: "A targeted ad leads to a landing page or instant form, then a screened consultation.",
  },
  {
    label: "Google Ads",
    title: "Capture Owners Searching Right Now",
    body: "When someone searches “CPA for my small business” or “corporate tax accountant near me,” they’re ready to talk. We run Google Ads built around high-intent searches in your city and your niche, and track every call and form through to the consultation.",
    examples: ["CPA near me", "Small business tax", "Corporate tax accountant"],
    path: "A high-intent search leads to a dedicated landing page, then a call or form.",
  },
  {
    label: "SEO & AI SEO",
    title: "Be The Firm Google And ChatGPT Recommend",
    body: "Search is shifting toward AI answers. We build your firm’s footprint around what you’re best at, through service pages, content, local presence and quality mentions, so Google and AI tools like ChatGPT and Perplexity have a reason to recommend you. It takes longer than ads, but it keeps working after the budget stops.",
    examples: ["Service pages", "Local presence", "AI search visibility"],
    path: "Search and AI answers send ready-to-buy owners straight to your site.",
  },
];

const stepsBase: Step[] = [
  { when: "Step 1", title: "Pick The Clients You Want", body: "Choose the services and business owners worth going after." },
  { when: "Step 2", title: "We Build The Creative", body: "Ads, scripts and landing pages written and produced for you." },
  { when: "Step 3", title: "Launch With Screening", body: "Campaigns go live with lead screening and fast follow-up." },
  { when: "Step 4", title: "Consultations Land", body: "Qualified consultations show up on your calendar." },
  { when: "Step 5", title: "Track And Scale", body: "We track cost per consultation and per client, then scale what works." },
];

const cpa = copyFor("cpa-firms");

const whyUsBase = [
  {
    icon: Target,
    title: "Accounting Firm Specialists",
    body: "We only work with accounting, bookkeeping and tax firms, so we know which offers make business owners act.",
  },
  {
    icon: Users,
    title: "Built Around Partners’ Time",
    body: "We write the ads, scripts, landing pages and follow-up. Your time goes into a kickoff call and the consultations.",
  },
  {
    icon: BadgeCheck,
    title: "Every Lead Screened",
    body: "Survey questions and fast follow-up filter out price shoppers and fake numbers before they reach a partner.",
  },
  {
    icon: ChartLine,
    title: "Tracked To The Client",
    body: "From ad click to signed engagement, you always know your cost per consultation and per client.",
  },
];

const callIncludesBase = [
  {
    icon: Users,
    title: "Ideal Client Map",
    body: "Who your best clients are and where to reach them.",
  },
  {
    icon: Target,
    title: "Channel Recommendation",
    body: "Facebook, Google, SEO, or a combination, based on your firm.",
  },
  {
    icon: BadgeCheck,
    title: "Lead Screening Plan",
    body: "How we’d keep partners’ time for real fits only.",
  },
];

const faqsBase: [string, string][] = [
  [
    "What kind of CPA firms do you work with?",
    "We work with CPA firms and partners across the United States and Canada that want more business tax clients, from solo practitioners to multi-partner firms. If your growth comes mostly from referrals and you want a second, predictable source, that’s the best fit.",
  ],
  [
    "How is this different from a general marketing agency?",
    "We only work with accounting, bookkeeping and tax firms, so we already know which offers get business owners to act, what compliance rules apply to tax advertising, and how to screen out price shoppers. You don’t have to explain what a corporate tax return is.",
  ],
  [
    "Will partners have to spend a lot of time on marketing?",
    "No. We write the ads, scripts, landing pages and follow-up. Your time goes into a kickoff call, recording any video we script for you, and taking the consultations that land on your calendar.",
  ],
  [
    "Which channel should a CPA firm start with?",
    "It depends on your services and how urgent the client’s problem is. Google Ads works well for owners already searching for a CPA. Facebook reaches owners who haven’t started looking yet. SEO and AI SEO build long-term visibility. On the strategy call we recommend where to start and when to add the next channel.",
  ],
  [
    "How do you make sure we get good leads, not just more leads?",
    "Every lead goes through screening questions and fast follow-up before it reaches your calendar. Fake numbers, price shoppers and people who don’t remember filling out a form get filtered out first.",
  ],
  [
    "How will we know it’s working?",
    "We track every lead from ad click to signed engagement, so you can see leads, screened leads, consultations booked, cost per consultation and cost per client. You get a weekly report and a monthly call.",
  ],
  [
    "How long until we see results?",
    "Ads can start producing consultations within the first weeks of launch, and we optimize from there. SEO and AI SEO take longer to build, usually several months, so we treat them as a long-term channel next to ads rather than a quick fix.",
  ],
  [
    "Do you work with other types of firms too?",
    "Yes. We also work with Enrolled Agents, tax preparation firms, cross-border firms, tax resolution firms and tax planning firms.",
  ],
];

const channels: Solution[] = channelsBase.map((c, i) => ({ ...c, path: cpa.paths[i] ?? c.path }));
const steps: Step[] = cpa.steps.map((s, i) => ({ when: `Step ${i + 1}`, ...s }));
const whyUs = whyUsBase.map((w, i) => ({ ...w, ...cpa.why[i] }));
const callIncludes = callIncludesBase.map((w, i) => ({ ...w, ...cpa.call[i] }));
const faqs: [string, string][] = faqsBase.map(([q, a]) => [q, answerFor("cpa-firms", q, a)]);

const DESCRIPTION =
  "Client acquisition for CPA firms and partners. We bring in business tax clients through Facebook Ads, Google Ads and SEO, with every lead screened before it reaches your calendar.";

export const Route = createFileRoute("/industries/cpa-firms")({
  head: () =>
    pageHead({
      title: "Marketing for CPA Firms & Partners | Shorecrest Digital",
      description: DESCRIPTION,
      path: "/industries/cpa-firms",
      jsonLd: [
        serviceJsonLd({
          name: "Marketing for CPA Firms & Partners",
          serviceType: "Client acquisition marketing for CPA firms",
          description: DESCRIPTION,
          path: "/industries/cpa-firms",
        }),
        breadcrumbJsonLd([["CPA Firms & Partners", "/industries/cpa-firms"]]),
        faqJsonLd(faqs),
      ],
    }),
  component: CpaFirmsPage,
});

function CpaFirmsPage() {
  return (
    <main>
      <ServiceHero
        eyebrow="Client Acquisition For CPA Firms & Partners"
        title="A Steady Flow Of Business Tax Clients, Without Relying On Referrals"
        lede="Most CPA firms grow on referrals, and referrals don’t show up on schedule. We build the marketing that brings in higher-value business clients on a predictable basis, so partners spend their time on billable work instead of chasing the next engagement."
        badges={["Facebook & Instagram Ads", "Google Ads", "SEO & AI SEO"]}
        visual={<IndustryLeadCard lead={{"initials": "MK", "name": "New lead: Michael K.", "source": "From Google search", "channel": "search", "answers": [["Entity", "Corporation"], ["Revenue", "$1M to $5M"], ["Needs", "Year-round tax + advisory"]], "booked": "Qualified · partner call booked", "when": "Thursday, 2:00 PM", "pill": "3.9x return in 90 days"}} />}
      />
      <Problems
        title="Why Growing A CPA Firm Is Harder Than It Should Be"
        intro="Good CPA firms rarely have a quality problem. They have a pipeline problem. Here’s where it usually breaks down."
        items={problems}
        callout="The firms that grow consistently don’t have better luck. They have a system that turns marketing into booked consultations every month."
      />
      <Solutions
        title="How We Fill Your Calendar With The Right Clients"
        intro="Three channels, each doing a different job. We start with the one that fits your firm and add the others as results come in."
        items={channels}
      />
      <Process
        intro={cpa.processIntro}
        steps={steps}
      />
      <WhyShorecrest
        title="Why CPA Firms Choose Shorecrest"
        intro={cpa.whyIntro}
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
      <BookCall
        title="See What A Steady Client Pipeline Could Look Like For Your Firm"
        text={callTextFor("cpa-firms", "")}
        includes={callIncludes}
        cardTitle="CPA Firm Strategy Call"
      />
      <Faq title="CPA Firm Marketing FAQs" faqs={faqs} />
    </main>
  );
}
