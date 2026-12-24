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
  "eyebrow": "Client Acquisition For Real Estate Tax Services",
  "title": "Reach Real Estate Investors Who Need Specialist Tax Help",
  "lede": "Real estate investors, landlords and developers have tax needs that general preparers often miss. We put your firm in front of owners who buy, hold and sell property, and screen every lead before it reaches your calendar.",
  "badges": [
    "Facebook & Instagram Ads",
    "Google Ads",
    "SEO & AI SEO"
  ],
  "whyFacebook": {
    "title": "Why Facebook Ads Fit Real Estate Tax Services",
    "intro": "Investors spend time in real estate communities, not searching for tax help. Facebook lets you reach landlords, investors and developers where they already are, and show them what specialist tax planning changes.",
    "reasons": [
      {
        "title": "Reach investors where they already are",
        "body": "Target people interested in rental property, flipping and development."
      },
      {
        "title": "Show the cost of generic advice",
        "body": "Short video explains what a specialist spots that a general preparer misses."
      },
      {
        "title": "Speak to each type of owner",
        "body": "Landlords, flippers and developers have different needs. Separate ads speak to each."
      },
      {
        "title": "Build trust before the call",
        "body": "Educational content positions your firm as the one that understands real estate."
      }
    ],
    "ad": {
      "firm": "Your Firm",
      "copy": "Own rental property? A lot of landlords overpay on taxes because nobody walks them through their options before year end.",
      "headline": "Own rental property?",
      "sub": "See what you may be missing.",
      "offer": "Free real estate tax review"
    }
  },
  "problems": {
    "title": "Why Real Estate Tax Clients Are Hard To Win",
    "intro": "These clients are valuable and well networked, but they are also skeptical. Here's where it usually breaks down.",
    "items": [
      {
        "title": "Investors Ask Other Investors",
        "body": "Referrals dominate. Without visibility, your firm is invisible to owners who haven't met you."
      },
      {
        "title": "Generalists Are Everywhere",
        "body": "Many preparers claim real estate experience. Prospects can't tell who actually specializes."
      },
      {
        "title": "Different Owners, Different Needs",
        "body": "Landlords, flippers, developers and agents each need something different. A generic message fits none."
      },
      {
        "title": "Low Awareness Of Planning",
        "body": "Many owners only think about tax when they sell or file. By then, options are limited."
      },
      {
        "title": "Hard To Prove The Value Up Front",
        "body": "Savings come later, so prospects compare on fee instead of expertise."
      }
    ],
    "callout": "Real estate tax firms win by proving specialization before the first call."
  },
  "channels": {
    "title": "How We Bring You Real Estate Clients",
    "intro": "Facebook reaches investors in the communities they already follow. Google and SEO capture owners searching for specialist help.",
    "items": [
      {
        "label": "Facebook & Instagram Ads",
        "title": "Reach Owners Before They Hire A Generalist",
        "body": "We run ads and short videos aimed at landlords, investors and developers, with offers tied to what each group needs. A short survey screens for portfolio size and goals before the lead reaches your calendar.",
        "examples": [
          "Rental property owners",
          "Investors and flippers",
          "Developers"
        ],
        "path": "A targeted ad leads to a landing page or instant form, then a screened consultation."
      },
      {
        "label": "Google Ads",
        "title": "Capture Owners Searching For A Specialist",
        "body": "Owners who search for a real estate accountant are ready to talk. We build Google Ads around those searches and track every call and form through to the consultation.",
        "examples": [
          "Real estate accountant",
          "Rental property tax",
          "Real estate investor tax"
        ],
        "path": "A high-intent search leads to a dedicated landing page, then a call or form."
      },
      {
        "label": "SEO & AI SEO",
        "title": "Be Known As The Real Estate Specialist",
        "body": "We build service pages and guides on the tax questions investors ask, so Google and AI tools can recommend your firm as the specialist.",
        "examples": [
          "Service pages",
          "Investor guides",
          "AI search visibility"
        ],
        "path": "Search and AI answers send informed prospects to your site."
      }
    ]
  },
  "whyTitle": "Why Real Estate Tax Firms Choose Shorecrest",
  "callTitle": "See What A Real Estate Client Pipeline Could Look Like",
  "callText": "Book a free strategy call. We'll map out the clients you want more of, which channel fits your firm best, and what a realistic first 90 days would look like.",
  "callCard": "Real Estate Tax Strategy Call",
  "faqTitle": "Real Estate Tax Marketing FAQs",
  "faqs": [
    [
      "Which real estate clients do you target?",
      "Typically landlords, investors, flippers, developers and agents. We choose the groups that fit your firm and the services you want to grow."
    ],
    [
      "Do you work in both the US and Canada?",
      "Yes. We work with firms across the United States and Canada and tailor the offer to your market."
    ],
    [
      "Why start with Facebook Ads instead of Google?",
      "Most people don't search for real estate tax services until the problem is urgent, and many never search at all. Facebook lets you reach them earlier and explain why your firm is the right fit. Google Ads and SEO then capture the people who are already searching, so the channels work together."
    ],
    [
      "How do you keep out low-quality leads?",
      "Every lead goes through screening questions and fast follow-up before it reaches your calendar. Fake numbers, price shoppers and people who don't remember filling out a form get filtered out first."
    ],
    [
      "Do I need to be on camera?",
      "Not always. Some offers work with direct-response ads and a simple form. Offers that need more education perform best with video, and we write the scripts word for word so all you do is read and record."
    ],
    [
      "How will I know it's working?",
      "We track every lead from ad click to signed engagement, so you can see leads, consultations booked, cost per consultation and cost per client. You get a weekly report and a monthly call."
    ],
    [
      "How long until we see results?",
      "Ads can start producing consultations within the first weeks of launch, and we optimize from there. SEO and AI SEO take several months to build, so we treat them as a long-term channel next to ads."
    ],
    [
      "Do you promise a number of leads or clients?",
      "No. Results depend on your offer, your market and how fast your team follows up. We track everything through to the signed engagement so you can see exactly what you're getting."
    ],
    [
      "Do you work with other types of firms too?",
      "Yes. We also work with CPA firms, Enrolled Agents, tax preparation firms and tax resolution firms."
    ]
  ],
  "hero": { kind: "steps", title: "How A Real Estate Lead Becomes A Client", steps: ["Ad speaks to the type of owner", "Prospect fills a short survey", "Lead is screened for fit", "Follow-up shows your specialty", "Consultation on your calendar"] },
  "testimonial": danny,
  "steps": defaultSteps
};

const data = withCopy(base, "real-estate-tax");

const DESCRIPTION = "Client acquisition for firms serving real estate investors, developers and agents. We bring in screened consultations through Facebook Ads, Google Ads and SEO.";

export const Route = createFileRoute("/tax-services/real-estate-tax")({
  head: () =>
    pageHead({
      title: "Marketing for Real Estate Tax Services | Shorecrest Digital",
      description: DESCRIPTION,
      path: "/tax-services/real-estate-tax",
      jsonLd: [
        serviceJsonLd({
          name: "Marketing for Real Estate Tax Services",
          serviceType: "Client acquisition marketing",
          description: DESCRIPTION,
          path: "/tax-services/real-estate-tax",
        }),
        breadcrumbJsonLd([["Real Estate Tax", "/tax-services/real-estate-tax"]]),
        faqJsonLd(data.faqs),
      ],
    }),
  component: Page,
});

function Page() {
  return <PersonaPage data={data} />;
}
