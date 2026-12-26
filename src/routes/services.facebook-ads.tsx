import { createFileRoute } from "@tanstack/react-router";
import {
  BadgeCheck,
  CalendarCheck,
  ChartLine,
  CircleCheck,
  Target,
  Users,
  Video,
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
    title: "Reach owners before they shop around",
    body: "Get in front of business owners before they’ve called three other firms.",
  },
  {
    title: "Target the clients you actually want",
    body: "Reach business owners by interests, behaviours and lookalikes of your best clients.",
  },
  {
    title: "Build trust before the first call",
    body: "Video lets prospects get to know your firm before they ever book.",
  },
  {
    title: "Less competition than search",
    body: "Far fewer accounting firms advertise on Facebook than bid on Google keywords.",
  },
];

const problems = [
  {
    title: "They’re Not Looking For An Accountant Yet",
    body: "Someone scrolling Facebook or Instagram isn’t thinking about taxes. They may know they have a problem, but they haven’t gone looking for a solution, so a generic “book a free consultation” ad gets scrolled right past.",
  },
  {
    title: "Facebook Is Known For Low-Quality Leads",
    body: "Getting a lot of leads on Facebook is easy. Getting good ones isn’t. Without the right offer and screening, you end up with fake numbers, people who don’t remember filling out the form, and price shoppers.",
  },
  {
    title: "No Urgency Means No Action",
    body: "Even interested prospects put it off. Without a reason to act now, they’ll glance at your ad, tell themselves they’ll deal with it another day, and never come back.",
  },
];

const solutions: Solution[] = [
  {
    label: "High urgency",
    title: "Lean Into The Urgency With A Direct Offer",
    body: "Problems like backfile taxes and tax resolution are already urgent. The client knows they have a problem, they just haven’t made the time to deal with it. So we skip the education. The ad names their problem, speaks to the anxiety they already feel, and shows exactly how your firm solves it.",
    examples: ["Backfile taxes", "Tax resolution", "IRS & CRA notices"],
    path: "A direct-response ad leads to an instant form or landing page with a clear, direct offer.",
  },
  {
    label: "Low urgency",
    title: "Close The Education Gap And Create Urgency",
    body: "Services like cross-border tax, tax planning and corporate tax returns need more education before someone buys. We build trust with video, then show the cost of waiting, like overpaying capital gains or income tax to the IRS or CRA every year they put it off, so there’s a reason to act today.",
    examples: ["Cross-border tax", "Tax planning", "Corporate tax returns"],
    path: "A video ad leads to a video sales letter or webinar, then a consultation.",
  },
];

const steps: Step[] = [
  { when: "Day 1", title: "Offer & Audience", body: "Pick the services to promote and the owners who buy them." },
  { when: "Day 3", title: "Ad Copywriting", body: "Copy that names the prospect’s problem in their words." },
  { when: "Day 5", title: "Video Scripting", body: "Word-for-word scripts. Read and record." },
  { when: "Day 7", title: "Creative Production", body: "Edits, captions and static ads in your brand." },
  { when: "Day 10", title: "Landing Page & Form", body: "One page or instant form built around one offer." },
  { when: "Day 14", title: "Lead Screening", body: "Survey questions and fast follow-up for every lead." },
  { when: "Day 21", title: "Campaign Launch", body: "Ads go live. Leads start coming in." },
  { when: "Day 30–60", title: "Scale & Optimize", body: "Cut what isn’t working, scale what is." },
];

const whyUs = [
  {
    icon: Target,
    title: "Accounting Firm Specialists",
    body: "We specialize in accounting, bookkeeping and tax firms, so we know which offers and messages make owners act.",
  },
  {
    icon: Video,
    title: "Creative Done For You",
    body: "We write the scripts, the ad copy and the landing pages. You show up and talk about what you know.",
  },
  {
    icon: BadgeCheck,
    title: "Every Lead Screened",
    body: "Survey questions and fast follow-up filter out price shoppers and fake numbers before they reach your calendar.",
  },
  {
    icon: ChartLine,
    title: "Tracked To The Client",
    body: "From ad click to signed engagement, you always know your cost per lead, per consultation and per client.",
  },
];

const callIncludes = [
  {
    icon: Users,
    title: "Ideal Client Map",
    body: "Who your best clients are and where to reach them on Facebook and Instagram.",
  },
  {
    icon: Target,
    title: "Offer Strategy",
    body: "The offer that would get their attention, matched to how urgent the problem feels.",
  },
  {
    icon: BadgeCheck,
    title: "Lead Screening Plan",
    body: "How we’d screen leads so only good fits reach your calendar.",
  },
];

const faqs: [string, string][] = [
  [
    "What does a Facebook ads agency for accountants do?",
    "We pick the services and clients to target, build the offer, write and script the ads, produce the creative, set up lead forms with screening questions and manage the campaigns every week. You get screened consultations with business owners, without running Ads Manager yourself.",
  ],
  [
    "Why hire a Facebook ads agency that specializes in accountants?",
    "Meta is strict with financial services ads, and tax ads are easy to get flagged. We specialize in accounting, bookkeeping and tax firms, so we know which offers work, how to write compliant copy and how to screen out the wrong leads.",
  ],
  [
    "How are Facebook leads different from Google Ads leads?",
    "Google Ads reaches people who are already searching for an accountant. Facebook reaches business owners who know they have a problem but haven’t started looking yet. That means less competition, but the ad and the offer have to do more of the work, which is why we match every campaign to how urgent the problem feels.",
  ],
  [
    "Won’t Facebook just send us low-quality leads?",
    "It will if every lead goes straight to your calendar. We screen every lead with survey questions and fast follow-up, so fake numbers, price shoppers and people who don’t remember filling out the form get filtered out before they reach you.",
  ],
  [
    "Do we have to be on camera?",
    "Not always. Urgent services like backfile taxes and tax resolution often work with direct-response ads and an instant form. Services that need more education, like cross-border tax and tax planning, perform best with video. We write the scripts word for word, so all you do is read and record.",
  ],
  [
    "Which tax services work best on Facebook?",
    "Services where the client already feels the problem, like backfile taxes, tax resolution and IRS or CRA notices, tend to convert fastest. Higher-value services like cross-border tax, tax planning and corporate tax returns work well too, with video and an education step before the consultation.",
  ],
  [
    "Can we run Facebook Ads and Google Ads together?",
    "Yes, and they work well together. Google captures owners who are searching right now, and Facebook reaches the ones who haven’t started looking yet. Many firms start with one and add the other once the first is producing consistent consultations.",
  ],
  [
    "Do you work with firms in both the US and Canada?",
    "Yes. We work with Enrolled Agents, tax firms, CPA firms and accounting firms across the United States and Canada, including firms handling IRS and CRA work.",
  ],
];

export const Route = createFileRoute("/services/facebook-ads")({
  head: () =>
    pageHead({
      title: "Facebook Ads Agency for Accountants | Shorecrest Digital",
      description:
        "Shorecrest is a Facebook ads agency for accountants. We run Facebook and Instagram ads that reach business owners before they shop around, with every lead screened.",
      path: "/services/facebook-ads",
      jsonLd: [
        serviceJsonLd({
          name: "Facebook Ads Agency for Accountants",
          serviceType: "Facebook and Instagram advertising",
          description: "Shorecrest is a Facebook ads agency for accountants. We run Facebook and Instagram ads that reach business owners before they shop around, with every lead screened.",
          path: "/services/facebook-ads",
        }),
        breadcrumbJsonLd([
          ["Facebook Ads", "/services/facebook-ads"],
        ]),
        faqJsonLd(faqs),
      ],
    }),
  component: FacebookAdsPage,
});

function FacebookAdsPage() {
  return (
    <main>
      <ServiceHero
        eyebrow="Facebook Ads Agency For Accountants"
        title="The Facebook Ads Agency For Accountants Who Want Owners Before They Shop Around"
        lede="We’re a Facebook ads agency for accountants. Most business owners don’t search for a new accountant until something goes wrong with the IRS or the CRA. We put your firm in front of them on Facebook and Instagram first, with offers built around the clients you want and every lead screened before it reaches your calendar."
        badges={["Facebook & Instagram Ads", "Lead Screening", "Fast Follow-Up"]}
        visual={<LeadScreeningMockup />}
      />
      <WhyChannel
        title="Facebook Reaches Buyers Google Can’t"
        intro="Google Ads and SEO capture people who are already in market, searching for an accountant right now. Facebook reaches a much bigger group: business owners who know they have a problem but haven’t started looking for a solution. That’s a huge opportunity, but it’s easy to get wrong."
        reasons={reasons}
        visual={<AdMockup />}
      />
      <Problems
        title="That’s Also Why Most Firms Get Junk Leads"
        intro="Reaching people before they’re looking only works if the ad gives them a reason to stop scrolling and act. Here’s where most firms go wrong."
        items={problems}
        callout="The firms that win on Facebook describe the prospect’s problem better than the prospect can describe it themselves. Do that, and they want to hear your solution."
      />
      <Solutions
        title="How We Fix It: Match The Ad To The Urgency"
        intro="We sort your tax services by how urgent the problem feels to the client, then build the ad, the offer and the landing page to match. Urgency matters either way. Without it, people wait."
        items={solutions}
      />
      <Process
        intro="Done for you, from the first offer idea to booked consultations. Here’s how a campaign comes together."
        steps={steps}
      />
      <Transparency intro="Every lead is logged, screened and tracked from ad click to signed engagement. You’ll see how many leads came in, how many passed screening, what each consultation cost, and which ones became clients.">
        <ExampleDashboard
          title="Facebook Ads Performance"
          kpis={[
            ["Leads", "148"],
            ["Passed screening", "61"],
            ["Consultations booked", "22"],
            ["Cost per consultation", "$142"],
          ]}
          series={[
            { label: "Consultations booked", values: [4, 6, 7, 9, 11, 12, 14, 16, 17, 19, 21, 22], max: 25, area: true },
            { label: "Cost per consultation", values: [340, 310, 285, 260, 235, 215, 196, 182, 170, 158, 149, 142], max: 400, dashed: true },
          ]}
          chartLabel="Example chart: consultations booked rise from 4 to 22 a month while cost per consultation falls from $340 to $142 over 12 months"
        />
      </Transparency>
      <WhyShorecrest
        title="Why Accountants Choose Shorecrest As Their Facebook Ads Agency"
        intro="We don’t just run ads. We build the offer, the creative, the screening and the follow-up so the right clients end up on your calendar."
        items={whyUs}
        testimonial={{
          src: "/wajahat-t-ledger.webp",
          alt: "Wajahat Ajmal, Owner of T-Ledger Accounting",
          width: 300,
          height: 300,
          position: "object-[50%_20%]",
          quote:
            "Our sales have gone 4x since I brought Shaun on board. Once he learned how our firm works, he adjusted the campaigns and we started seeing tangible results. November was one of our highest revenue months. Things are moving in the right direction.",
          name: "Wajahat Ajmal",
          role: "Owner, T-Ledger Accounting",
        }}
      />
      <TaxServices title="Facebook Ads Work For The Services You Want More Of" />
      <ServiceRelatedLinks current="/services/facebook-ads" cases={["/results/t-ledger-accounting", "/results/mybookly", "/results/streamline-accounting"]} hideOtherServices />
      <RelatedArticles
        title="Running Facebook Ads Yourself?"
        intro="Our complete guide covers the offers, targeting, creative and lead screening we use for accounting firms."
        slugs={["facebook-ads-for-accountants"]}
        showMoreLink={false}
      />
      <BookCall
        title="See What Facebook Ads Could Do For Your Firm"
        text="Book a free strategy call. We’ll map out who your ideal clients are, what offer would get their attention, and how we’d screen leads before they reach you."
        includes={callIncludes}
        cardTitle="Facebook Ads Strategy Call"
      />
      <Faq title="Facebook Ads FAQs" faqs={faqs} />
    </main>
  );
}

/** A Facebook feed ad drawn in the brand colours, as an example of the format. */
function AdMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[400px]" aria-hidden="true">
      <div className="overflow-hidden rounded-[12px] border border-cream-foreground/10 bg-white shadow-[8px_8px_0_0_var(--color-navy-deep)]">
        <div className="flex items-center gap-3 px-4 pt-4">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-navy-deep font-display text-sm font-bold text-gold">
            YF
          </span>
          <div className="leading-tight">
            <p className="text-sm font-bold">Your Firm CPA</p>
            <p className="text-xs text-cream-foreground/55">Sponsored</p>
          </div>
        </div>
        <p className="px-4 pt-3 pb-3 text-[14px] leading-relaxed">
          Haven’t filed in a few years? The longer you wait, the more the
          penalties grow. We’ll get you caught up, quietly and fast.
        </p>
        <div className="hero-bg relative grid aspect-[1.25] place-items-center px-8 text-center">
          <div>
            <p className="font-display text-[28px] leading-tight text-foreground">
              Behind on your taxes?
            </p>
            <p className="mt-3 text-sm text-foreground/75">
              Get every missing year filed in one plan.
            </p>
            <span className="mt-5 inline-grid h-12 w-12 place-items-center rounded-full bg-gold/90 text-navy-deep">
              <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 bg-[#f1ede4] px-4 py-3">
          <div className="leading-tight">
            <p className="text-[11px] text-cream-foreground/55">yourfirm.com</p>
            <p className="text-sm font-bold">Free backfile tax review</p>
          </div>
          <span className="rounded-[4px] bg-navy-deep px-3 py-2 text-xs font-bold text-foreground">
            Learn more
          </span>
        </div>
      </div>
      <FloatingPill icon={BadgeCheck} className="-bottom-5 -left-3 sm:-left-8">
        Lead screened before it reaches you
      </FloatingPill>
    </div>
  );
}

/** Hero: a Facebook/Instagram lead, screened before it reaches the calendar. */
function LeadScreeningMockup() {
  const answers = [
    ["Business owner", "Yes, incorporated"],
    ["Tax situation", "2 years unfiled"],
    ["Annual revenue", "$250K to $500K"],
  ];
  return (
    <div className="relative mx-auto w-full max-w-[420px]" aria-hidden="true">
      <div className="overflow-hidden rounded-[12px] border border-cream-foreground/10 bg-white text-cream-foreground shadow-[10px_10px_0_0_var(--color-gold)]">
        <div className="flex items-center gap-3 border-b border-cream-foreground/10 px-5 py-4">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-navy-deep font-display text-sm font-bold text-gold">
            MR
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="text-[14px] font-bold">New lead: Maria R.</p>
            <p className="mt-0.5 text-[12px] text-cream-foreground/55">
              From your Instagram ad · just now
            </p>
          </div>
          <span className="rounded-full bg-[#fbf8f2] px-2.5 py-1 text-[11px] font-semibold text-[#94701f]">
            Screening
          </span>
        </div>
        <ul className="space-y-2.5 px-5 py-4">
          {answers.map(([q, a]) => (
            <li key={q} className="flex items-center justify-between gap-3 text-[13.5px]">
              <span className="text-cream-foreground/60">{q}</span>
              <span className="flex items-center gap-1.5 font-semibold">
                {a}
                <CircleCheck className="h-4 w-4 text-[#2f9e5f]" />
              </span>
            </li>
          ))}
        </ul>
        <div className="mx-5 mb-5 flex items-center gap-3 rounded-[8px] bg-navy-deep px-4 py-3 text-foreground">
          <CalendarCheck className="h-5 w-5 shrink-0 text-gold" />
          <div className="leading-tight">
            <p className="text-[13.5px] font-bold">Qualified · consult booked</p>
            <p className="mt-0.5 text-[12px] text-foreground/65">Tuesday, 10:30 AM</p>
          </div>
        </div>
      </div>
      <FloatingPill icon={ChartLine} className="-bottom-5 -left-3 sm:-left-8">
        4.1x return on ad spend
      </FloatingPill>
    </div>
  );
}
