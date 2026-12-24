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
  "eyebrow": "Client Acquisition For Corporate Tax Services",
  "title": "Win More Incorporated Clients Who Pay For Ongoing Work",
  "lede": "Corporate tax clients are some of the most valuable in the practice, with recurring work and room to grow. We reach owners of incorporated businesses who need better tax support, and screen every lead before it reaches your calendar.",
  "badges": [
    "Facebook & Instagram Ads",
    "Google Ads",
    "SEO & AI SEO"
  ],
  "whyFacebook": {
    "title": "Why Facebook Ads Fit Corporate Tax Services",
    "intro": "Business owners rarely search for a new accountant until something goes wrong. Facebook lets you reach incorporated owners before then, and show them why the right corporate tax partner matters.",
    "reasons": [
      {
        "title": "Move from personal to corporate clients",
        "body": "Reach owners who are incorporated or about to be, and offer the work that pays."
      },
      {
        "title": "Target by business type and size",
        "body": "Reach owners by industry, role and company size instead of paying for broad clicks."
      },
      {
        "title": "Show the value of better advice",
        "body": "Short video walks through what proactive corporate tax support changes."
      },
      {
        "title": "Pre-sell the relationship",
        "body": "Prospects arrive understanding that you offer ongoing support, not a once-a-year return."
      }
    ],
    "ad": {
      "firm": "Your Firm",
      "copy": "Incorporated and still treated like a once-a-year filing? Here's what a corporate tax partner does differently throughout the year.",
      "headline": "Own an incorporated business?",
      "sub": "Get a tax partner, not just a filer.",
      "offer": "Free corporate tax review"
    }
  },
  "problems": {
    "title": "Why Corporate Tax Clients Are Hard To Attract",
    "intro": "They are valuable, but they stay with their current accountant until there's a reason to leave. Here's where it usually breaks down.",
    "items": [
      {
        "title": "Owners Stay Put Until Something Breaks",
        "body": "Most business owners don't shop for an accountant until a problem or an unexpected bill."
      },
      {
        "title": "Firms Look The Same To Prospects",
        "body": "Every firm claims corporate expertise. Without a clear angle, prospects compare on fee."
      },
      {
        "title": "Referrals Cap Growth",
        "body": "Referrals bring a few corporate clients a year, but not a steady pipeline."
      },
      {
        "title": "Personal Returns Crowd Out The Work",
        "body": "Firms heavy on personal returns have little time or visibility for corporate marketing."
      },
      {
        "title": "Hard To Reach The Decision Maker",
        "body": "The owner or finance lead decides. Broad marketing reaches the wrong people."
      }
    ],
    "callout": "Corporate tax firms win by being visible to owners before they decide to switch."
  },
  "channels": {
    "title": "How We Bring You Corporate Tax Clients",
    "intro": "Facebook reaches owners before they decide to switch. Google and SEO capture owners already comparing firms.",
    "items": [
      {
        "label": "Facebook & Instagram Ads",
        "title": "Reach Owners Before They Decide",
        "body": "We run ads and short videos aimed at incorporated business owners, with offers tied to ongoing corporate tax support. A short survey screens for business type and size before the lead reaches your calendar.",
        "examples": [
          "Incorporated owners",
          "Ongoing tax support",
          "Year-end planning"
        ],
        "path": "A targeted ad leads to a landing page or instant form, then a screened consultation."
      },
      {
        "label": "Google Ads",
        "title": "Capture Owners Comparing Firms",
        "body": "Owners who search for a corporate accountant are close to a decision. We build Google Ads around those searches and track every call and form through to the consultation.",
        "examples": [
          "Corporate tax accountant",
          "Small business accountant",
          "Incorporated business taxes"
        ],
        "path": "A high-intent search leads to a dedicated landing page, then a call or form."
      },
      {
        "label": "SEO & AI SEO",
        "title": "Become The Firm They Find First",
        "body": "We build service pages and guides on the questions owners ask about corporate tax, so Google and AI tools can recommend your firm when they compare options.",
        "examples": [
          "Service pages",
          "Owner guides",
          "AI search visibility"
        ],
        "path": "Search and AI answers send informed prospects to your site."
      }
    ]
  },
  "whyTitle": "Why Corporate Tax Firms Choose Shorecrest",
  "callTitle": "See What A Corporate Client Pipeline Could Look Like",
  "callText": "Book a free strategy call. We'll map out the clients you want more of, which channel fits your firm best, and what a realistic first 90 days would look like.",
  "callCard": "Corporate Tax Strategy Call",
  "faqTitle": "Corporate Tax Marketing FAQs",
  "faqs": [
    [
      "Is this for firms that mostly do personal returns?",
      "It's a strong fit. Many firms heavy on personal returns want to add incorporated clients, and we build campaigns aimed at those owners specifically."
    ],
    [
      "Who is the target audience?",
      "Typically owners and finance leads of incorporated small and mid-sized businesses. We refine the industries and size range with you on the strategy call."
    ],
    [
      "Why start with Facebook Ads instead of Google?",
      "Most people don't search for corporate tax services until the problem is urgent, and many never search at all. Facebook lets you reach them earlier and explain why your firm is the right fit. Google Ads and SEO then capture the people who are already searching, so the channels work together."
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
  "hero": { kind: "steps", title: "How A Corporate Lead Becomes A Client", steps: ["Ad speaks to incorporated owners", "Prospect fills a short survey", "Lead is screened for fit", "Follow-up shows ongoing value", "Consultation on your calendar"] },
  "testimonial": wajahat,
  "steps": defaultSteps
};

const data = withCopy(base, "corporate-tax");

const DESCRIPTION = "Client acquisition for firms offering corporate tax services. We bring in screened consultations from incorporated business owners through Facebook Ads, Google Ads and SEO.";

export const Route = createFileRoute("/tax-services/corporate-tax")({
  head: () =>
    pageHead({
      title: "Marketing for Corporate Tax Services | Shorecrest Digital",
      description: DESCRIPTION,
      path: "/tax-services/corporate-tax",
      jsonLd: [
        serviceJsonLd({
          name: "Marketing for Corporate Tax Services",
          serviceType: "Client acquisition marketing",
          description: DESCRIPTION,
          path: "/tax-services/corporate-tax",
        }),
        breadcrumbJsonLd([["Corporate Tax", "/tax-services/corporate-tax"]]),
        faqJsonLd(data.faqs),
      ],
    }),
  component: Page,
});

function Page() {
  return <PersonaPage data={data} />;
}
