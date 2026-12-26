import { createFileRoute } from "@tanstack/react-router";
import { breadcrumbJsonLd, faqJsonLd, pageHead, serviceJsonLd } from "@/lib/seo";
import { withCopy } from "@/components/persona-copy";
import {
  PersonaPage,
  wajahat,
  defaultSteps,
  type PersonaData,
} from "@/components/persona-page";

const base: PersonaData = {
  "eyebrow": "Client Acquisition For Tax Resolution Firms",
  "title": "Reach People With Urgent Tax Problems, Without The Junk Leads",
  "lede": "People with IRS notices and back taxes need help now, but they’re scared, they shop around, and many are only price-checking. We build compliant campaigns that reach them while the problem is urgent, and screen every lead before it reaches your team.",
  "badges": [
    "Facebook & Instagram Ads",
    "Google Ads",
    "SEO & AI SEO"
  ],
  "whyFacebook": {
    "title": "Why Facebook Ads Fit Tax Resolution Firms",
    "intro": "Google Ads is expensive for urgent tax keywords, and most prospects aren’t searching yet. Facebook lets you speak directly to the situation, reach people earlier, and follow up fast while the problem is on their mind.",
    "reasons": [
      {
        "title": "Urgency is already there",
        "body": "Notices and missing filings create a real deadline. The ad names the situation and the next step."
      },
      {
        "title": "Often cheaper than search clicks",
        "body": "Competitive tax keywords cost a lot per click. Facebook can reach the same people at a different cost structure."
      },
      {
        "title": "Speak to the fear directly",
        "body": "Prospects worry about judgment, cost and what happens next. The ad and landing page answer those questions up front."
      },
      {
        "title": "Follow up in minutes",
        "body": "Fast text and email follow-up reaches people while the problem is urgent, before they call the next firm."
      }
    ],
    "ad": {
      "firm": "Your Tax Firm",
      "copy": "Received a letter from the IRS? Don’t ignore it. We’ll review your situation and explain your options, with no lecture and no judgment.",
      "headline": "Got an IRS notice?",
      "sub": "Talk to a pro before the deadline.",
      "offer": "Free case review"
    }
  },
  "problems": {
    "title": "Why Tax Resolution Marketing Is So Hard",
    "intro": "Tax resolution has real demand, but it’s one of the hardest services to market well. Here’s where it usually breaks down.",
    "items": [
      {
        "title": "Ad Platforms Restrict The Messaging",
        "body": "Meta and Google have strict rules on tax-related ads. The wrong wording gets ads rejected or accounts restricted, so the offer has to be written carefully."
      },
      {
        "title": "Prospects Are Scared And Shopping Around",
        "body": "People with notices often call several firms and go with whoever responds first and sounds most trustworthy. Slow follow-up loses the client."
      },
      {
        "title": "Many Leads Can’t Afford The Service",
        "body": "A big share of inquiries are affordability checks. Without screening, your team spends hours on calls that can’t convert."
      },
      {
        "title": "Trust Is Low In The Industry",
        "body": "Aggressive ads from other firms have made prospects wary. A generic pitch sounds like everyone else."
      },
      {
        "title": "Cost Per Lead Hides Cost Per Client",
        "body": "A cheap lead means nothing if it never becomes a client. Without tracking through to the signed engagement, spend decisions are guesses."
      }
    ],
    "callout": "Winning in tax resolution means a compliant offer, a fast response and screening that protects your team’s time."
  },
  "channels": {
    "title": "How We Bring You Better Tax Resolution Leads",
    "intro": "We start with Facebook because it reaches people while the problem is urgent. Google and SEO then capture people actively searching.",
    "items": [
      {
        "label": "Facebook & Instagram Ads",
        "title": "Direct-Response Ads Built For Urgent Problems",
        "body": "We write ads that name the situation, speak to the anxiety and show a clear next step, within platform rules. An instant form or landing page screens for fit, and fast follow-up reaches the lead before they call someone else.",
        "examples": [
          "IRS notices",
          "Back taxes",
          "Missing returns"
        ],
        "path": "A direct ad leads to an instant form or landing page, then a fast, screened call."
      },
      {
        "label": "Google Ads",
        "title": "Capture People Searching For Help",
        "body": "People who search for IRS help are ready to act. We build Google Ads around high-intent searches with tight targeting, so budget goes to people who are ready to talk, and track every call through to the client.",
        "examples": [
          "IRS help",
          "Back tax filing",
          "Tax notice response"
        ],
        "path": "A high-intent search leads to a dedicated landing page, then a call or form."
      },
      {
        "label": "SEO & AI SEO",
        "title": "Become The Trusted Answer",
        "body": "We build service pages and content that answer the questions people ask when they get a notice, so Google and AI tools can point them to your firm. Trust signals matter more here than anywhere else.",
        "examples": [
          "Service pages",
          "Helpful guides",
          "AI search visibility"
        ],
        "path": "Search and AI answers send informed prospects to your site."
      }
    ]
  },
  "whyTitle": "Why Tax Resolution Firms Choose Shorecrest",
  "callTitle": "See What Better Tax Resolution Leads Could Look Like For Your Firm",
  "callText": "Book a free strategy call. We’ll map out the clients you want more of, which channel fits your firm best, and what a realistic first 90 days would look like.",
  "callCard": "Tax Resolution Firm Strategy Call",
  "faqTitle": "Tax Resolution Firm Marketing FAQs",
  "faqs": [
    [
      "Can tax resolution services be advertised on Facebook?",
      "Yes, but the wording matters. Meta restricts certain claims and phrasing in financial and tax ads. We write offers that stay within the rules and focus on helping people file and understand their options."
    ],
    [
      "Why start with Facebook Ads instead of Google?",
      "Urgent tax keywords on Google are expensive and the pool of searchers is limited. Facebook lets you reach people earlier and speak to their situation. Google Ads and SEO then capture the people actively searching, so the channels work together."
    ],
    [
      "How do you handle low-quality and price-shopper leads?",
      "Every lead goes through screening questions and fast follow-up before it reaches your team. Fake numbers, affordability-only inquiries and people who don’t remember filling out a form get filtered out first."
    ],
    [
      "Do you promise a number of leads or clients?",
      "No. We don’t promise specific results, because they depend on your offer, your market and how fast your team follows up. We track every lead through to the signed engagement so you see exactly what you’re getting."
    ],
    [
      "Do I need to be on camera?",
      "Not always. Urgent services often work well with direct-response ads and a form. We write the scripts and copy, so you only record when video helps."
    ],
    [
      "How will I know it’s working?",
      "We track every lead from ad click to signed engagement, so you can see leads, screened leads, consultations booked, cost per consultation and cost per client. You get a weekly report and a monthly call."
    ],
    [
      "How fast can campaigns launch?",
      "Ads can launch within weeks of kickoff, and we optimize from there. SEO and AI SEO take several months to build, so we treat them as a long-term channel next to ads."
    ],
    [
      "Do you work with other types of firms too?",
      "Yes. We also work with CPA firms, Enrolled Agents, tax preparation firms, cross-border firms and tax planning firms."
    ]
  ],
  "hero": { kind: "lead", lead: {"initials": "DW", "name": "New lead: Dana W.", "source": "Called from your ad", "channel": "call", "answers": [["Situation", "Balance owed to the IRS"], ["Notices received", "Yes"], ["Unfiled years", "2"]], "booked": "Qualified · consult booked", "when": "Today, 4:00 PM", "pill": "Follow-up within minutes"} },
  "testimonial": wajahat,
  "steps": defaultSteps
};

const data = withCopy(base, "tax-resolution-firms");

const DESCRIPTION = "Client acquisition for tax resolution firms. We bring in screened leads through compliant Facebook Ads, Google Ads and SEO.";

export const Route = createFileRoute("/industries/tax-resolution-firms")({
  head: () =>
    pageHead({
      title: "Marketing for Tax Resolution Firms | Shorecrest Digital",
      description: DESCRIPTION,
      path: "/industries/tax-resolution-firms",
      jsonLd: [
        serviceJsonLd({
          name: "Marketing for Tax Resolution Firms",
          serviceType: "Client acquisition marketing",
          description: DESCRIPTION,
          path: "/industries/tax-resolution-firms",
        }),
        breadcrumbJsonLd([["Tax Resolution Firms", "/industries/tax-resolution-firms"]]),
        faqJsonLd(data.faqs),
      ],
    }),
  component: Page,
});

function Page() {
  return <PersonaPage data={data} />;
}
