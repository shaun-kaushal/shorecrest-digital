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
  "eyebrow": "Client Acquisition For Tax Preparation Firms",
  "title": "Turn A Seasonal Rush Into A Year-Round Client Pipeline",
  "lede": "Most tax preparation firms get busy in the spring and quiet the rest of the year. We build the marketing that brings in steady, higher-value clients across all twelve months, including business owners who need more than a once-a-year return.",
  "badges": [
    "Facebook & Instagram Ads",
    "Google Ads",
    "SEO & AI SEO"
  ],
  "whyFacebook": {
    "title": "Why Facebook Ads Fit Tax Preparation Firms",
    "intro": "Google Ads and SEO catch people searching for a preparer, and most of them search in a short window before the deadline. Facebook lets you reach the people you want all year, including business owners who haven’t thought about their taxes yet.",
    "reasons": [
      {
        "title": "Not limited to tax season",
        "body": "You can run campaigns for business clients, catch-up filings and bookkeeping in the months when search demand is low."
      },
      {
        "title": "Move up from personal returns",
        "body": "Target business owners and self-employed people directly instead of hoping they find you."
      },
      {
        "title": "Build trust before the first call",
        "body": "Short video lets prospects get to know your firm before they ever book."
      },
      {
        "title": "Stand out from price-led competitors",
        "body": "Lead with a clear problem and offer rather than another low-price return."
      }
    ],
    "ad": {
      "firm": "Your Tax Firm",
      "copy": "Self-employed and not sure what you owe? We’ll sort your books and your taxes in one place so there are no surprises in April.",
      "headline": "No more tax surprises",
      "sub": "Books and taxes handled year-round.",
      "offer": "Free tax planning review"
    }
  },
  "problems": {
    "title": "Why Tax Season Isn’t Enough To Grow A Firm",
    "intro": "Tax preparers rarely lack skill. They lack a steady stream of the right clients. Here’s where it usually breaks down.",
    "items": [
      {
        "title": "The Calendar Is Packed Then Empty",
        "body": "Spring is overwhelming, summer and fall are quiet. Revenue and staffing swing with the season, which makes it hard to plan or hire."
      },
      {
        "title": "Mostly Personal Returns At Low Prices",
        "body": "A calendar full of simple returns keeps the lights on but doesn’t grow the firm. The profit is in business clients with ongoing needs."
      },
      {
        "title": "Competing With Software And Chains",
        "body": "Online software and large chains set the price expectation. Competing on price is a race you can’t win."
      },
      {
        "title": "Marketing Stops When The Rush Starts",
        "body": "You’re too busy to market in season, so the pipeline dries up right when you need it for next quarter."
      },
      {
        "title": "No Clear Path From Return To Relationship",
        "body": "Clients file once a year and disappear. Without follow-up and an offer for what comes next, you lose them to the next preparer."
      }
    ],
    "callout": "The firms that smooth out the year don’t work harder in the off-season. They run a steady system that fills it."
  },
  "channels": {
    "title": "How We Build A Year-Round Pipeline",
    "intro": "We start with Facebook because it creates demand all year. Google and SEO then capture the seasonal searches.",
    "items": [
      {
        "label": "Facebook & Instagram Ads",
        "title": "Reach Business Clients All Year",
        "body": "We run ads aimed at business owners and self-employed people, with offers for catch-up filings, tax planning and ongoing bookkeeping. Every lead is screened before it reaches your calendar, so the busy season doesn’t get clogged with price shoppers.",
        "examples": [
          "Business returns",
          "Catch-up filings",
          "Tax planning"
        ],
        "path": "A targeted ad leads to a landing page or instant form, then a screened consultation."
      },
      {
        "label": "Google Ads",
        "title": "Win The Seasonal Searches",
        "body": "Every spring people search for a tax preparer near them. We run Google Ads built around your city and the services you want, and track every call and form through to the client.",
        "examples": [
          "Tax preparer near me",
          "Small business tax",
          "Self-employed taxes"
        ],
        "path": "A high-intent search leads to a dedicated landing page, then a call or form."
      },
      {
        "label": "SEO & AI SEO",
        "title": "Own Your Local Search And AI Answers",
        "body": "We build your firm’s footprint through service pages, a strong Google Business Profile and content, so Google and AI tools recommend you when people ask for a tax preparer in your area.",
        "examples": [
          "Local SEO",
          "Google Business Profile",
          "AI search visibility"
        ],
        "path": "Local and AI search send ready-to-buy clients to your site."
      }
    ]
  },
  "whyTitle": "Why Tax Preparation Firms Choose Shorecrest",
  "callTitle": "See What A Year-Round Client Pipeline Could Look Like For Your Firm",
  "callText": "Book a free strategy call. We’ll map out the clients you want more of, which channel fits your firm best, and what a realistic first 90 days would look like.",
  "callCard": "Tax Preparation Firm Strategy Call",
  "faqTitle": "Tax Preparation Firm Marketing FAQs",
  "faqs": [
    [
      "Can marketing really help outside of tax season?",
      "Yes. Facebook Ads let you reach business owners all year with offers like catch-up filings, tax planning and bookkeeping, so you’re not relying on the spring search rush."
    ],
    [
      "Why start with Facebook Ads instead of Google?",
      "Google captures people already searching, and most of them search just before deadlines. Facebook reaches the people you want any time of year and lets you explain your offer. We then add Google Ads and SEO to capture the seasonal searches."
    ],
    [
      "How do you avoid attracting price shoppers?",
      "We lead with a clear problem and offer, then screen every lead with survey questions and fast follow-up before it reaches your calendar."
    ],
    [
      "Will this work for a small firm?",
      "It depends on the services you want to grow and what a new client is worth to you. On the strategy call we look at your numbers and tell you honestly where to start."
    ],
    [
      "Do I have to be on camera?",
      "Not always. Simple offers often work with direct-response ads and a form. Offers that need more education perform best with video, and we write the scripts word for word."
    ],
    [
      "How will I know it’s working?",
      "We track every lead from ad click to signed engagement, so you can see leads, consultations booked, cost per consultation and cost per client. You get a weekly report and a monthly call."
    ],
    [
      "How long until we see results?",
      "Ads can start producing consultations within the first weeks of launch. SEO and AI SEO take several months to build, so we treat them as a long-term channel next to ads."
    ],
    [
      "Do you work with other types of firms too?",
      "Yes. We also work with CPA firms, Enrolled Agents, cross-border firms, tax resolution firms and tax planning firms."
    ]
  ],
  "hero": { kind: "lead", lead: {"initials": "SL", "name": "New lead: Sarah L.", "source": "From your Facebook ad", "channel": "form", "answers": [["Return type", "Business + personal"], ["Current preparer", "Looking to switch"], ["Entity", "LLC, 2 owners"]], "booked": "Qualified · consult booked", "when": "Wednesday, 3:30 PM", "pill": "4.2x return in 90 days"} },
  "testimonial": danny,
  "steps": defaultSteps
};

const data = withCopy(base, "tax-preparation-firms");

const DESCRIPTION = "Client acquisition for tax preparation firms. We build a year-round pipeline of business tax clients through Facebook Ads, Google Ads and SEO.";

export const Route = createFileRoute("/industries/tax-preparation-firms")({
  head: () =>
    pageHead({
      title: "Marketing for Tax Preparation Firms | Shorecrest Digital",
      description: DESCRIPTION,
      path: "/industries/tax-preparation-firms",
      jsonLd: [
        serviceJsonLd({
          name: "Marketing for Tax Preparation Firms",
          serviceType: "Client acquisition marketing",
          description: DESCRIPTION,
          path: "/industries/tax-preparation-firms",
        }),
        breadcrumbJsonLd([["Tax Preparation Firms", "/industries/tax-preparation-firms"]]),
        faqJsonLd(data.faqs),
      ],
    }),
  component: Page,
});

function Page() {
  return <PersonaPage data={data} />;
}
