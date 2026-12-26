import { createFileRoute } from "@tanstack/react-router";
import { breadcrumbJsonLd, faqJsonLd, pageHead, serviceJsonLd } from "@/lib/seo";
import { withCopy } from "@/components/persona-copy";
import {
  PersonaPage,
  danny,
  defaultSteps,
  type PersonaData,
} from "@/components/persona-page";

const base: PersonaData = {
  "eyebrow": "Client Acquisition For Tax Planning Firms",
  "title": "Show Business Owners What They’re Overpaying, Then Book The Call",
  "lede": "Tax planning is high value, but nobody wakes up wanting it, so most firms wait for clients to come to them. We build video-led campaigns that show owners the cost of not planning and bring qualified consultations to your calendar.",
  "badges": [
    "Facebook & Instagram Ads",
    "Google Ads",
    "SEO & AI SEO"
  ],
  "whyFacebook": {
    "title": "Why Facebook Ads Fit Tax Planning Firms",
    "intro": "Almost nobody searches for tax planning until the bill arrives, so Google can only reach a small slice of your market. Facebook lets you reach business owners directly, show them what they’re overpaying and build trust before the first call.",
    "reasons": [
      {
        "title": "Reach owners who aren’t searching",
        "body": "Most owners don’t know planning exists. Ads put it in front of them at the right moment."
      },
      {
        "title": "Video shows the value",
        "body": "A short video can walk through what planning changes in a way a text ad can’t."
      },
      {
        "title": "Create a reason to act now",
        "body": "Show the cost of waiting a year, so planning feels like a decision for today."
      },
      {
        "title": "Pre-sell before the consultation",
        "body": "Prospects who have watched your video arrive informed, which shortens the sales call."
      }
    ],
    "ad": {
      "firm": "Your Planning Firm",
      "copy": "Most business owners overpay on taxes every year because nobody planned ahead. Here’s a 3-minute look at what proactive planning actually changes.",
      "headline": "Overpaying on taxes?",
      "sub": "See what planning could change.",
      "offer": "Free tax planning review"
    }
  },
  "problems": {
    "title": "Why Tax Planning Is Hard To Sell",
    "intro": "Planning has a high return, but it’s a low-urgency purchase. Here’s where it usually breaks down.",
    "items": [
      {
        "title": "Nobody Searches For It Until It’s Too Late",
        "body": "Owners only look for planning help after a large bill or a missed deadline. By then, the year they could have saved is gone."
      },
      {
        "title": "The Value Is Hard To See",
        "body": "Savings happen in the future and depend on decisions, so prospects can’t picture what they’re buying. A one-line pitch doesn’t land."
      },
      {
        "title": "Long, Slow Sales Cycles",
        "body": "Prospects need education, time and trust. Without a system to nurture them, interested owners drift away."
      },
      {
        "title": "Advisory Clients Compare On Price",
        "body": "If prospects can’t see the difference between planning and compliance work, they choose on fee, not value."
      },
      {
        "title": "Hard To Attribute Results",
        "body": "Planning engagements start from many touchpoints. Without tracking, it’s unclear which marketing actually produced the client."
      }
    ],
    "callout": "Tax planning firms win by making the cost of waiting obvious, and the value of acting clear."
  },
  "channels": {
    "title": "How We Fill Your Calendar With Planning Clients",
    "intro": "Facebook builds the education and urgency planning needs. Google and SEO capture owners who are already looking.",
    "items": [
      {
        "label": "Facebook & Instagram Ads",
        "title": "Educate First, Then Book The Call",
        "body": "We use short videos to show owners what they’re likely overpaying and what planning changes, then guide them into a screened consultation. Prospects arrive already understanding the value, so the call starts further along.",
        "examples": [
          "Business tax planning",
          "Entity structure",
          "Proactive tax strategy"
        ],
        "path": "A video ad leads to a video page with a clear offer, then a screened consultation."
      },
      {
        "label": "Google Ads",
        "title": "Capture Owners Already Looking",
        "body": "Some owners do search for tax planning and advisory help. We build Google Ads around those searches and send them to dedicated pages, then track every call and form through to the client.",
        "examples": [
          "Tax planning for small business",
          "Tax strategy",
          "Business tax advisor"
        ],
        "path": "A high-intent search leads to a dedicated landing page, then a call or form."
      },
      {
        "label": "SEO & AI SEO",
        "title": "Be The Advisor Google And ChatGPT Recommend",
        "body": "Planning questions are exactly what owners ask AI tools. We build detailed service pages and educational content so Google and AI tools can recommend your firm for the situations you handle best.",
        "examples": [
          "Service pages",
          "Educational content",
          "AI search visibility"
        ],
        "path": "Search and AI answers send informed prospects to your site."
      }
    ]
  },
  "whyTitle": "Why Tax Planning Firms Choose Shorecrest",
  "callTitle": "See What A Planning Client Pipeline Could Look Like For Your Firm",
  "callText": "Book a free strategy call. We’ll map out the clients you want more of, which channel fits your firm best, and what a realistic first 90 days would look like.",
  "callCard": "Tax Planning Firm Strategy Call",
  "faqTitle": "Tax Planning Firm Marketing FAQs",
  "faqs": [
    [
      "Why is tax planning harder to market than other tax services?",
      "Because there’s no urgency. People don’t search for planning until a problem appears. The marketing has to educate first and create a reason to act, which is why video-led campaigns work best."
    ],
    [
      "Why start with Facebook Ads instead of Google?",
      "Few owners search for tax planning, so Google reaches a small slice of your market. Facebook lets you reach owners directly and explain the value. Google Ads and SEO then capture the people who do search, so the channels work together."
    ],
    [
      "Do I need to be on camera?",
      "Planning is an education-heavy service, so video usually performs best. We write the scripts word for word, so all you do is read and record."
    ],
    [
      "How do you qualify planning leads?",
      "Survey questions and fast follow-up screen every lead for business type, size and fit before they reach your calendar."
    ],
    [
      "Is there a minimum client size that makes sense?",
      "It depends on the fees you charge and what a client is worth over time. On the strategy call we look at your numbers and tell you honestly whether it makes sense."
    ],
    [
      "How will I know it’s working?",
      "We track every lead from ad click to signed engagement, so you can see leads, consultations booked, cost per consultation and cost per client. You get a weekly report and a monthly call."
    ],
    [
      "How long until we see results?",
      "Ads can start producing consultations within the first weeks of launch. Planning sales cycles can be longer, and SEO takes several months, so we track results over a longer window."
    ],
    [
      "Do you work with other types of firms too?",
      "Yes. We also work with CPA firms, Enrolled Agents, tax preparation firms, cross-border firms and tax resolution firms."
    ]
  ],
  "hero": { kind: "lead", lead: {"initials": "RP", "name": "New lead: Raj P.", "source": "Watched your planning video", "channel": "form", "answers": [["Entity", "S corp"], ["Net profit", "$400K+"], ["Goal", "Lower next year's tax"]], "booked": "Qualified · planning call booked", "when": "Tuesday, 10:30 AM", "pill": "Screened before your calendar"} },
  "testimonial": danny,
  "steps": defaultSteps
};

const data = withCopy(base, "tax-planning-firms");

const DESCRIPTION = "Client acquisition for tax planning firms. We use video-led Facebook Ads, Google Ads and SEO to bring in qualified planning consultations.";

export const Route = createFileRoute("/industries/tax-planning-firms")({
  head: () =>
    pageHead({
      title: "Marketing for Tax Planning Firms | Shorecrest Digital",
      description: DESCRIPTION,
      path: "/industries/tax-planning-firms",
      jsonLd: [
        serviceJsonLd({
          name: "Marketing for Tax Planning Firms",
          serviceType: "Client acquisition marketing",
          description: DESCRIPTION,
          path: "/industries/tax-planning-firms",
        }),
        breadcrumbJsonLd([["Tax Planning Firms", "/industries/tax-planning-firms"]]),
        faqJsonLd(data.faqs),
      ],
    }),
  component: Page,
});

function Page() {
  return <PersonaPage data={data} />;
}
