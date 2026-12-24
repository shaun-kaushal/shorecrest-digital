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
  "eyebrow": "Client Acquisition For R&D Tax Credit Services",
  "title": "Find The Companies Leaving R&D Tax Credits Unclaimed",
  "lede": "Many companies doing real development work never claim the credits available to them, because they don't know they qualify. We reach founders, engineers and finance leads who may be eligible, explain the opportunity, and book screened consultations for your firm.",
  "badges": [
    "Facebook & Instagram Ads",
    "Google Ads",
    "SEO & AI SEO"
  ],
  "whyFacebook": {
    "title": "Why Facebook Ads Fit R&D Tax Credit Services",
    "intro": "Few companies search for R&D credits until someone tells them they exist. Facebook lets you reach eligible company owners directly and explain what qualifies, which is the education step this service needs.",
    "reasons": [
      {
        "title": "Reach companies that don't know they qualify",
        "body": "Most eligible companies never search for the credit. Ads put the opportunity in front of them."
      },
      {
        "title": "Explain what counts as R&D",
        "body": "Short video shows examples of qualifying work, which is hard to convey in a text ad."
      },
      {
        "title": "Target the right industries",
        "body": "Reach owners in software, manufacturing, engineering and similar fields by industry and role."
      },
      {
        "title": "Pre-sell before the call",
        "body": "Prospects who understand the basics arrive informed, so calls start further along."
      }
    ],
    "ad": {
      "firm": "Your Firm",
      "copy": "If your team builds or improves products, you may qualify for R&D tax credits and not know it. Here's a quick look at what counts.",
      "headline": "Building something new?",
      "sub": "You may qualify for tax credits.",
      "offer": "Free eligibility check"
    }
  },
  "problems": {
    "title": "Why R&D Credit Services Are Hard To Sell",
    "intro": "The credits are valuable, but awareness is low and the service takes explaining. Here's where it usually breaks down.",
    "items": [
      {
        "title": "Prospects Don't Know They Qualify",
        "body": "Many owners assume R&D credits are only for labs. Without education, they never reach out."
      },
      {
        "title": "Low Search Demand",
        "body": "Few people search for the credit by name, so a search-only strategy reaches a small slice of the market."
      },
      {
        "title": "Eligibility Is Hard To Explain",
        "body": "Qualification rules take time to explain. A one-line pitch can't build enough trust."
      },
      {
        "title": "Seasonal Deadlines",
        "body": "Claims follow tax filing cycles, so interest bunches up and quiet periods follow."
      },
      {
        "title": "Hard To Prove Which Marketing Worked",
        "body": "Long sales cycles make it difficult to see which campaign produced which client."
      }
    ],
    "callout": "R&D credit firms win by making eligibility easy to understand."
  },
  "channels": {
    "title": "How We Bring You Eligible Companies",
    "intro": "Facebook creates awareness and education. Google and SEO capture companies already researching the credit.",
    "items": [
      {
        "label": "Facebook & Instagram Ads",
        "title": "Show Companies What They May Be Missing",
        "body": "We run education-first ads and short videos with examples of qualifying work, aimed at owners in industries where R&D is common. A short survey screens for company size and activity before the lead reaches your calendar.",
        "examples": [
          "SR&ED claims",
          "US R&D credit",
          "Eligibility reviews"
        ],
        "path": "A video ad leads to a landing page with a clear offer, then a screened consultation."
      },
      {
        "label": "Google Ads",
        "title": "Capture Companies Already Researching",
        "body": "Some companies do search for the credit. We build Google Ads around those searches and send them to dedicated pages, then track every call and form through to the consultation.",
        "examples": [
          "SR&ED tax credit",
          "R&D tax credit",
          "SR&ED consultant"
        ],
        "path": "A high-intent search leads to a dedicated landing page, then a call or form."
      },
      {
        "label": "SEO & AI SEO",
        "title": "Be The Answer To Eligibility Questions",
        "body": "We build detailed pages and guides that explain what qualifies, so Google and AI tools can recommend your firm when owners ask whether their work counts.",
        "examples": [
          "Eligibility guides",
          "Industry examples",
          "AI search visibility"
        ],
        "path": "Search and AI answers send informed prospects to your site."
      }
    ]
  },
  "whyTitle": "Why R&D Credit Firms Choose Shorecrest",
  "callTitle": "See What An R&D Credit Pipeline Could Look Like",
  "callText": "Book a free strategy call. We'll map out the clients you want more of, which channel fits your firm best, and what a realistic first 90 days would look like.",
  "callCard": "R&D Tax Credits Strategy Call",
  "faqTitle": "R&D Tax Credit Marketing FAQs",
  "faqs": [
    [
      "Do you cover SR&ED and the US R&D credit?",
      "Yes. We work with firms across the United States and Canada, so we can tailor the education and offer to SR&ED in Canada or the R&D credit in the US."
    ],
    [
      "Who is the target audience?",
      "Usually owners and finance leads at companies that build or improve products or processes, such as software, manufacturing and engineering firms. We refine this with you on the strategy call."
    ],
    [
      "Why start with Facebook Ads instead of Google?",
      "Most people don't search for R&D tax credits until the problem is urgent, and many never search at all. Facebook lets you reach them earlier and explain why your firm is the right fit. Google Ads and SEO then capture the people who are already searching, so the channels work together."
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
  "hero": { kind: "steps", title: "How An R&D Lead Becomes A Client", steps: ["Video shows what counts as R&D", "Prospect opts in with a short survey", "Lead is screened for fit", "Follow-up builds trust", "Eligibility consultation booked"] },
  "testimonial": wajahat,
  "steps": defaultSteps
};

const data = withCopy(base, "rd-tax-credits");

const DESCRIPTION = "Client acquisition for firms offering R&D tax credit services, including SR&ED in Canada and the R&D credit in the US. We bring in screened consultations through Facebook Ads, Google Ads and SEO.";

export const Route = createFileRoute("/tax-services/rd-tax-credits")({
  head: () =>
    pageHead({
      title: "Marketing for R&D Tax Credit Services | Shorecrest Digital",
      description: DESCRIPTION,
      path: "/tax-services/rd-tax-credits",
      jsonLd: [
        serviceJsonLd({
          name: "Marketing for R&D Tax Credit Services",
          serviceType: "Client acquisition marketing",
          description: DESCRIPTION,
          path: "/tax-services/rd-tax-credits",
        }),
        breadcrumbJsonLd([["R&D Tax Credits", "/tax-services/rd-tax-credits"]]),
        faqJsonLd(data.faqs),
      ],
    }),
  component: Page,
});

function Page() {
  return <PersonaPage data={data} />;
}
