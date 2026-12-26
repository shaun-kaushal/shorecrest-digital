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
  "eyebrow": "Client Acquisition For Enrolled Agents",
  "title": "More Of The Tax Clients You Want, Without Waiting On Word Of Mouth",
  "lede": "Enrolled Agents are authorized to represent taxpayers before the IRS, but most people don’t know what an EA is, so they never search for one. We put your practice in front of business owners and individuals who need your help, and screen every lead before it reaches your calendar.",
  "badges": [
    "Facebook & Instagram Ads",
    "Google Ads",
    "SEO & AI SEO"
  ],
  "whyFacebook": {
    "title": "Why Facebook Ads Fit Enrolled Agents",
    "intro": "Google Ads and SEO capture people who already know to search for tax help. Facebook reaches the much larger group who have a tax problem but haven’t started looking, and it lets you explain why an EA is the right person to fix it.",
    "reasons": [
      {
        "title": "Reach people before the panic search",
        "body": "Show up before someone is staring at an IRS letter and picking the first result."
      },
      {
        "title": "Explain what an EA is",
        "body": "Short video lets prospects hear why your credential matters, without a cold sales call."
      },
      {
        "title": "Target the clients you want",
        "body": "Reach business owners and self-employed people by interests, behaviours and lookalikes of your best clients."
      },
      {
        "title": "Less crowded than search",
        "body": "Plenty of firms bid on tax keywords on Google. Far fewer run a clear, problem-first offer on Facebook."
      }
    ],
    "ad": {
      "firm": "Your Firm EA",
      "copy": "Behind on your business taxes? As an Enrolled Agent I can represent you before the IRS and get every missing year filed.",
      "headline": "Behind on your taxes?",
      "sub": "Get every missing year filed in one plan.",
      "offer": "Free backfile tax review"
    }
  },
  "problems": {
    "title": "Why Growing An EA Practice Is Harder Than It Should Be",
    "intro": "EAs rarely have an expertise problem. They have a visibility problem. Here’s where it usually breaks down.",
    "items": [
      {
        "title": "Most People Don’t Know What An EA Is",
        "body": "Prospects search for an accountant or a tax preparer, not an Enrolled Agent. Your credential is a strength, but it only helps once someone understands it."
      },
      {
        "title": "Feast Or Famine Around Tax Season",
        "body": "Work floods in around deadlines and dries up the rest of the year. Without steady marketing, off-season months leave the calendar thin."
      },
      {
        "title": "Competing With Software And Big-Box Chains",
        "body": "When the comparison is price, a solo practice or small firm loses. Your value is judgment and representation, which a price comparison never shows."
      },
      {
        "title": "Referrals Only Go So Far",
        "body": "Word of mouth is your best source, but you can’t schedule it. Growth stalls when the same few referral sources are all you rely on."
      },
      {
        "title": "Past Marketing Brought In Tire-Kickers",
        "body": "Boosted posts and generic ads bring in people shopping for the cheapest return, not the clients who need real help and will pay for it."
      }
    ],
    "callout": "EAs who grow don’t shout louder. They explain the problem clearly and make it easy to book a call."
  },
  "channels": {
    "title": "How We Fill Your Calendar With The Right Clients",
    "intro": "Facebook is where we start for most EAs, because it creates demand instead of waiting for it. Google and SEO then capture the people already searching.",
    "items": [
      {
        "label": "Facebook & Instagram Ads",
        "title": "Reach The People Who Need You Before They Search",
        "body": "Most people with unfiled returns or an IRS notice put it off, then panic. We run problem-first ads and short videos that name their situation and explain how an EA can help. Every lead is screened with survey questions and fast follow-up before it reaches you.",
        "examples": [
          "Backfile taxes",
          "Business tax returns",
          "IRS notices"
        ],
        "path": "A direct ad leads to a landing page or instant form, then a screened consultation."
      },
      {
        "label": "Google Ads",
        "title": "Capture People Searching For Help Right Now",
        "body": "When someone searches for IRS help or a tax professional near them, they’re ready to talk. We build Google Ads around high-intent searches and track every call and form through to the consultation.",
        "examples": [
          "IRS help near me",
          "Tax professional",
          "Back taxes"
        ],
        "path": "A high-intent search leads to a dedicated landing page, then a call or form."
      },
      {
        "label": "SEO & AI SEO",
        "title": "Be The Practice Google And ChatGPT Recommend",
        "body": "We build your footprint around your strengths through service pages, content and local presence, so Google and AI tools have a reason to recommend your practice. It takes longer than ads, but it keeps working after the budget stops.",
        "examples": [
          "Service pages",
          "Local presence",
          "AI search visibility"
        ],
        "path": "Search and AI answers send ready-to-buy clients to your site."
      }
    ]
  },
  "whyTitle": "Why Enrolled Agents Choose Shorecrest",
  "callTitle": "See What A Steady Client Pipeline Could Look Like For Your Practice",
  "callText": "Book a free strategy call. We’ll map out the clients you want more of, which channel fits your practice best, and what a realistic first 90 days would look like.",
  "callCard": "Enrolled Agent Strategy Call",
  "faqTitle": "Enrolled Agent Marketing FAQs",
  "faqs": [
    [
      "Do you work with Enrolled Agents specifically?",
      "Yes. We work with Enrolled Agents, CPA firms and tax firms across the United States and Canada. We know how to explain an EA’s value to people who have never heard of the credential."
    ],
    [
      "Why start with Facebook Ads instead of Google?",
      "Most people don’t search for an Enrolled Agent by name. They search when a problem is already urgent, or not at all. Facebook lets you reach them earlier and explain why you’re the right fit. Google Ads and SEO then capture the people already searching, so the channels work together."
    ],
    [
      "Will I have to be on camera?",
      "Not always. Urgent services like backfile taxes often work with direct-response ads and a simple form. Services that need more education perform best with video. We write the scripts word for word, so all you do is read and record."
    ],
    [
      "How do you keep out price shoppers?",
      "Every lead goes through screening questions and fast follow-up before it reaches your calendar. Fake numbers, price shoppers and people who don’t remember filling out a form get filtered out first."
    ],
    [
      "Can a solo EA practice afford this?",
      "It depends on the services you want to grow and what a new client is worth to you. On the strategy call we look at your numbers and tell you honestly whether it makes sense and where to start."
    ],
    [
      "How will I know it’s working?",
      "We track every lead from ad click to signed engagement, so you can see leads, screened leads, consultations booked, cost per consultation and cost per client. You get a weekly report and a monthly call."
    ],
    [
      "How long until we see results?",
      "Ads can start producing consultations within the first weeks of launch, and we optimize from there. SEO and AI SEO take several months to build, so we treat them as a long-term channel next to ads."
    ],
    [
      "Do you work with other types of firms too?",
      "Yes. We also work with CPA firms, tax preparation firms, cross-border firms, tax resolution firms and tax planning firms."
    ]
  ],
  "hero": { kind: "lead", lead: {"initials": "JM", "name": "New lead: James M.", "source": "From Google search", "channel": "search", "answers": [["Situation", "IRS notice received"], ["Unfiled years", "3"], ["Business owner", "Yes, self-employed"]], "booked": "Qualified · consult booked", "when": "Monday, 11:00 AM", "pill": "4.1x return in 90 days"} },
  "testimonial": wajahat,
  "steps": defaultSteps
};

const data = withCopy(base, "enrolled-agents");

const DESCRIPTION = "Client acquisition for Enrolled Agents. We bring in tax clients through Facebook Ads, Google Ads and SEO, with every lead screened before it reaches your calendar.";

export const Route = createFileRoute("/industries/enrolled-agents")({
  head: () =>
    pageHead({
      title: "Marketing for Enrolled Agents (EAs) | Shorecrest Digital",
      description: DESCRIPTION,
      path: "/industries/enrolled-agents",
      jsonLd: [
        serviceJsonLd({
          name: "Marketing for Enrolled Agents (EAs)",
          serviceType: "Client acquisition marketing",
          description: DESCRIPTION,
          path: "/industries/enrolled-agents",
        }),
        breadcrumbJsonLd([["Enrolled Agents (EAs)", "/industries/enrolled-agents"]]),
        faqJsonLd(data.faqs),
      ],
    }),
  component: Page,
});

function Page() {
  return <PersonaPage data={data} />;
}
