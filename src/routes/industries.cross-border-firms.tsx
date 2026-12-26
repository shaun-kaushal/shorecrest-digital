import { createFileRoute } from "@tanstack/react-router";
import { breadcrumbJsonLd, faqJsonLd, pageHead, serviceJsonLd } from "@/lib/seo";
import { withCopy } from "@/components/persona-copy";
import {
  PersonaPage,
  ada,
  defaultSteps,
  type PersonaData,
} from "@/components/persona-page";

const base: PersonaData = {
  "eyebrow": "Client Acquisition For Cross-Border Tax Firms",
  "title": "Reach The People Who Don’t Know They Have A Cross-Border Tax Problem",
  "lede": "Cross-border tax is high value and complicated, and most prospects don’t realize they have a filing obligation until it’s urgent. We build the marketing that finds them, explains the risk of waiting, and brings qualified consultations to your calendar.",
  "badges": [
    "Facebook & Instagram Ads",
    "Google Ads",
    "SEO & AI SEO"
  ],
  "whyFacebook": {
    "title": "Why Facebook Ads Fit Cross-Border Firms",
    "intro": "Google can only reach people who already know to search for cross-border help, and that’s a small group. Facebook lets you reach expats, non-residents and cross-border owners directly, and explain why waiting costs them.",
    "reasons": [
      {
        "title": "Find people who don’t know to search",
        "body": "Most cross-border clients don’t know the term. We reach them by situation, location and interest."
      },
      {
        "title": "Educate before you sell",
        "body": "Video explains the filing obligation and the cost of waiting, which builds trust on a complex service."
      },
      {
        "title": "Reach specific audiences",
        "body": "Target expats, non-residents and owners with ties to both countries, instead of paying for broad search clicks."
      },
      {
        "title": "Create urgency honestly",
        "body": "Show what delays can cost, so there’s a reason to act now instead of next year."
      }
    ],
    "ad": {
      "firm": "Your Cross-Border Firm",
      "copy": "Living in one country and earning in another? Missing a cross-border filing can get expensive. Here’s what to check before the next deadline.",
      "headline": "Earning across borders?",
      "sub": "Make sure both countries are covered.",
      "offer": "Free cross-border tax review"
    }
  },
  "problems": {
    "title": "Why Cross-Border Firms Struggle To Get Found",
    "intro": "Cross-border work is valuable, but the audience is small and hard to reach. Here’s where it usually breaks down.",
    "items": [
      {
        "title": "Prospects Don’t Know They Need You",
        "body": "Most people only learn they have a filing obligation after something goes wrong. If they don’t search for it, they never find you."
      },
      {
        "title": "Search Volume Is Small And Competitive",
        "body": "The keywords that matter have limited volume, and the firms that bid on them pay a lot per click for a narrow pool of searchers."
      },
      {
        "title": "The Service Takes Explaining",
        "body": "Treaties, foreign income and reporting rules aren’t obvious. A generic ad or one-line pitch can’t build enough trust for a high-value engagement."
      },
      {
        "title": "Trust And Fit Matter More Than Volume",
        "body": "A wrong-fit lead costs the same call time as a good one. Without screening, partners spend hours on people who aren’t a match."
      },
      {
        "title": "Hard To Prove What’s Working",
        "body": "A long sales cycle makes it difficult to see which campaign produced which client, so budget decisions become guesses."
      }
    ],
    "callout": "Cross-border firms win by reaching the right people early and explaining the problem better than anyone else."
  },
  "channels": {
    "title": "How We Bring Cross-Border Clients To Your Calendar",
    "intro": "Facebook finds and educates the people who don’t know to search. Google and SEO capture those who do.",
    "items": [
      {
        "label": "Facebook & Instagram Ads",
        "title": "Find And Educate Cross-Border Prospects",
        "body": "We run video-led ads that explain the obligation and the cost of waiting, aimed at expats, non-residents and owners with ties to both countries. A short education step leads into a screened consultation, so the people who book already understand the problem.",
        "examples": [
          "Expat tax",
          "Non-resident returns",
          "Foreign income reporting"
        ],
        "path": "A video ad leads to a landing page with a clear offer, then a screened consultation."
      },
      {
        "label": "Google Ads",
        "title": "Capture The People Already Searching",
        "body": "Some prospects do search for non-resident and international tax help. We build Google Ads around those specific searches, send them to dedicated pages, and track every call and form through to the consultation.",
        "examples": [
          "Non-resident tax",
          "US Canada cross-border",
          "International tax"
        ],
        "path": "A high-intent search leads to a dedicated landing page, then a call or form."
      },
      {
        "label": "SEO & AI SEO",
        "title": "Be Easy To Find For Complex Questions",
        "body": "Cross-border questions are exactly what people now ask AI tools. We build detailed service pages and content so Google and AI tools can recommend your firm for the situations you handle best.",
        "examples": [
          "Service pages",
          "Educational content",
          "AI search visibility"
        ],
        "path": "Search and AI answers send informed prospects to your site."
      }
    ]
  },
  "whyTitle": "Why Cross-Border Firms Choose Shorecrest",
  "callTitle": "See What A Cross-Border Client Pipeline Could Look Like For Your Firm",
  "callText": "Book a free strategy call. We’ll map out the clients you want more of, which channel fits your firm best, and what a realistic first 90 days would look like.",
  "callCard": "Cross-Border Firm Strategy Call",
  "faqTitle": "Cross-Border Firm Marketing FAQs",
  "faqs": [
    [
      "Have you worked with cross-border firms before?",
      "Yes. Hoang Dieu CPA, a BC cross-border tax firm, got 12 consultation requests in its first 45 days of Google Ads by targeting non-resident and international tax searches. You can read the full case study on our results page."
    ],
    [
      "Why start with Facebook Ads instead of Google?",
      "Cross-border search volume is small, and most prospects don’t know the term to search. Facebook lets you reach them by situation and explain the problem. Google Ads and SEO then capture the people who do search, so the channels work together."
    ],
    [
      "Which countries do you cover?",
      "We work with firms across the United States and Canada, including firms handling both US and Canadian filings."
    ],
    [
      "Do I need to produce video?",
      "Cross-border services need more education, so video usually performs best. We write the scripts word for word, so all you do is read and record."
    ],
    [
      "How do you make sure leads are a fit?",
      "Survey questions and fast follow-up screen every lead before it reaches your calendar, so partners speak mostly to people who match the services you want."
    ],
    [
      "How will I know it’s working?",
      "We track every lead from ad click to signed engagement, so you can see leads, consultations booked, cost per consultation and cost per client. You get a weekly report and a monthly call."
    ],
    [
      "How long until we see results?",
      "Ads can start producing consultations within the first weeks of launch. Cross-border sales cycles can be longer, and SEO takes several months, so we track results over a longer window."
    ],
    [
      "Do you work with other types of firms too?",
      "Yes. We also work with CPA firms, Enrolled Agents, tax preparation firms, tax resolution firms and tax planning firms."
    ]
  ],
  "hero": { kind: "lead", lead: {"initials": "AT", "name": "New lead: Alex T.", "source": "From Google search", "channel": "search", "answers": [["Situation", "US citizen in Canada"], ["Filings needed", "1040 + T1"], ["Foreign accounts", "Yes, FBAR"]], "booked": "Qualified · consult booked", "when": "Thursday, 1:00 PM", "pill": "12 consults in 45 days"} },
  "testimonial": ada,
  "steps": defaultSteps
};

const data = withCopy(base, "cross-border-firms");

const DESCRIPTION = "Client acquisition for cross-border tax firms. We reach expats, non-residents and cross-border owners through Facebook Ads, Google Ads and SEO.";

export const Route = createFileRoute("/industries/cross-border-firms")({
  head: () =>
    pageHead({
      title: "Marketing for Cross-Border Tax Firms | Shorecrest Digital",
      description: DESCRIPTION,
      path: "/industries/cross-border-firms",
      jsonLd: [
        serviceJsonLd({
          name: "Marketing for Cross-Border Tax Firms",
          serviceType: "Client acquisition marketing",
          description: DESCRIPTION,
          path: "/industries/cross-border-firms",
        }),
        breadcrumbJsonLd([["Cross-Border Firms", "/industries/cross-border-firms"]]),
        faqJsonLd(data.faqs),
      ],
    }),
  component: Page,
});

function Page() {
  return <PersonaPage data={data} />;
}
