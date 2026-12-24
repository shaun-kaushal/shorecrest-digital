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
  "eyebrow": "Client Acquisition For CRA & IRS Audit Work",
  "title": "Reach Business Owners The Moment An Audit Letter Lands",
  "lede": "A letter from the CRA or IRS is a stressful, time-sensitive event, and the person holding it needs a professional fast. We put your firm in front of business owners facing a review, an HST question or an IRS notice, and screen every lead before it reaches your calendar.",
  "badges": [
    "Facebook & Instagram Ads",
    "Google Ads",
    "SEO & AI SEO"
  ],
  "whyFacebook": {
    "title": "Why Facebook Ads Fit Audit Work",
    "intro": "Audit clients are stressed and short on time, and they rarely know which kind of professional to call. Facebook lets you reach business owners early, explain what an audit or review involves, and become the firm they think of first.",
    "reasons": [
      {
        "title": "Reach owners before the letter arrives",
        "body": "Educational ads about HST, payroll and sales tax reviews put your firm in mind before anyone is under pressure."
      },
      {
        "title": "Calm the fear with clear answers",
        "body": "Short video explains what a CRA or IRS review actually involves, which builds trust quickly."
      },
      {
        "title": "Speak to the exact situation",
        "body": "Target business owners by industry and size, then lead with the review type you handle, such as HST, payroll or income tax."
      },
      {
        "title": "Follow up in minutes",
        "body": "Fast text and email follow-up reaches people while the letter is still on the desk, before they call the next firm."
      }
    ],
    "ad": {
      "firm": "Your Firm",
      "copy": "Got a letter from the CRA about your HST filings? Here's what a review usually involves and what to do before the deadline.",
      "headline": "Got a CRA review letter?",
      "sub": "Talk to a pro before you reply.",
      "offer": "Free audit letter review"
    }
  },
  "problems": {
    "title": "Why Audit Marketing Is Harder Than It Looks",
    "intro": "Audit and review work has real demand, but the clients are hard to reach and quick to leave. Here's where it usually breaks down.",
    "items": [
      {
        "title": "Clients Only Search Once It's Urgent",
        "body": "Most owners don't think about audit support until a letter arrives, then they call the first firm that answers."
      },
      {
        "title": "Speed Decides Who Gets The Call",
        "body": "Prospects contact several firms. The firm that responds first and sounds most confident usually wins."
      },
      {
        "title": "Fear Makes Prospects Hard To Reach",
        "body": "Anxious owners delay, ignore calls or look for the cheapest option. Generic ads don't build enough trust."
      },
      {
        "title": "Wide Range Of Audit Types",
        "body": "HST, payroll, income tax and IRS correspondence audits are different services. One broad ad speaks to none of them."
      },
      {
        "title": "Platform Rules Limit The Messaging",
        "body": "Meta and Google restrict some tax wording. The offer has to be written carefully to stay approved."
      }
    ],
    "callout": "Firms that win audit work are the ones who answer clearly and respond quickly."
  },
  "channels": {
    "title": "How We Bring You Audit And Review Clients",
    "intro": "We start with Facebook because it builds familiarity before the letter arrives. Google and SEO capture the people searching at the moment of need.",
    "items": [
      {
        "label": "Facebook & Instagram Ads",
        "title": "Be Known Before The Letter Arrives",
        "body": "We run educational ads and short videos about the reviews your firm handles, such as HST or GST/HST reviews in Canada and IRS correspondence audits in the US. Every lead is screened with survey questions and fast follow-up before it reaches your calendar.",
        "examples": [
          "HST reviews",
          "Payroll audits",
          "IRS notices"
        ],
        "path": "A targeted ad leads to a landing page or instant form, then a screened consultation."
      },
      {
        "label": "Google Ads",
        "title": "Capture People Searching In The Moment",
        "body": "When someone searches for audit help they are ready to talk. We build Google Ads around high-intent searches and track every call and form through to the consultation.",
        "examples": [
          "CRA audit help",
          "HST audit",
          "IRS audit representation"
        ],
        "path": "A high-intent search leads to a dedicated landing page, then a call or form."
      },
      {
        "label": "SEO & AI SEO",
        "title": "Become The Firm Google And AI Recommend",
        "body": "We build service pages that answer the questions people ask when a letter arrives, so Google and AI tools can recommend your firm for the review types you handle best.",
        "examples": [
          "Audit service pages",
          "Helpful guides",
          "AI search visibility"
        ],
        "path": "Search and AI answers send informed prospects to your site."
      }
    ]
  },
  "whyTitle": "Why Firms Choose Shorecrest For Audit Marketing",
  "callTitle": "See What A Steady Audit Client Pipeline Could Look Like",
  "callText": "Book a free strategy call. We'll map out the clients you want more of, which channel fits your firm best, and what a realistic first 90 days would look like.",
  "callCard": "CRA & IRS Audit Services Strategy Call",
  "faqTitle": "CRA & IRS Audit Marketing FAQs",
  "faqs": [
    [
      "Do you cover both CRA and IRS audit work?",
      "Yes. We work with firms across the United States and Canada, and we tailor the offer to the review type, such as HST or GST/HST reviews in Canada and IRS audit representation in the US."
    ],
    [
      "Can audit services be advertised on Facebook?",
      "Yes, but the wording matters. Meta restricts certain claims and phrasing in tax ads. We write offers that stay within the rules and focus on helping people understand their situation and options."
    ],
    [
      "Why start with Facebook Ads instead of Google?",
      "Most people don't search for CRA and IRS audit support until the problem is urgent, and many never search at all. Facebook lets you reach them earlier and explain why your firm is the right fit. Google Ads and SEO then capture the people who are already searching, so the channels work together."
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
  "hero": { kind: "steps", title: "How An Audit Lead Becomes A Client", steps: ["Ad names the review type", "Prospect fills a short survey", "Lead is screened for fit", "Fast follow-up within minutes", "Consultation on your calendar"] },
  "testimonial": danny,
  "steps": defaultSteps
};

const data = withCopy(base, "cra-irs-audit");

const DESCRIPTION = "Client acquisition for firms that handle CRA and IRS audits, including HST and GST/HST reviews. We bring in screened consultations through Facebook Ads, Google Ads and SEO.";

export const Route = createFileRoute("/tax-services/cra-irs-audit")({
  head: () =>
    pageHead({
      title: "Marketing for CRA & IRS Audit Services | Shorecrest Digital",
      description: DESCRIPTION,
      path: "/tax-services/cra-irs-audit",
      jsonLd: [
        serviceJsonLd({
          name: "Marketing for CRA & IRS Audit Services",
          serviceType: "Client acquisition marketing",
          description: DESCRIPTION,
          path: "/tax-services/cra-irs-audit",
        }),
        breadcrumbJsonLd([["CRA & IRS Audit Services", "/tax-services/cra-irs-audit"]]),
        faqJsonLd(data.faqs),
      ],
    }),
  component: Page,
});

function Page() {
  return <PersonaPage data={data} />;
}
