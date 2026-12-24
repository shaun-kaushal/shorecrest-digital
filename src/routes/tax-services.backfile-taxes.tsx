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
  "eyebrow": "Client Acquisition For Backfile Tax Services",
  "title": "Reach Business Owners Who Are Behind On Their Tax Filings",
  "lede": "Many business owners are behind on filings and stuck in avoidance. They want help but don't know where to start, so they wait. We reach them with clear, calm messaging, and screen every lead before it reaches your calendar.",
  "badges": [
    "Facebook & Instagram Ads",
    "Google Ads",
    "SEO & AI SEO"
  ],
  "whyFacebook": {
    "title": "Why Facebook Ads Fit Backfile Tax Services",
    "intro": "People behind on filings rarely search until they get a letter or a deadline. Facebook lets you reach them while they are still avoiding it, and show them there is a clear way to catch up.",
    "reasons": [
      {
        "title": "Reach people stuck in avoidance",
        "body": "Most owners who are behind don't search. Ads meet them where they scroll."
      },
      {
        "title": "Lower the fear",
        "body": "A calm, plain-language message makes the first step feel manageable."
      },
      {
        "title": "Qualify before the call",
        "body": "Survey questions capture which years are missing and the type of filing before the lead reaches you."
      },
      {
        "title": "Follow up in minutes",
        "body": "Fast follow-up reaches people while they are motivated to act."
      }
    ],
    "ad": {
      "firm": "Your Firm",
      "copy": "Behind on your business tax filings? You're not alone, and getting caught up is simpler than most owners expect.",
      "headline": "Behind on your taxes?",
      "sub": "Get every missing year filed.",
      "offer": "Free backfile review"
    }
  },
  "problems": {
    "title": "Why Backfile Marketing Needs A Different Approach",
    "intro": "The demand is real, but the audience is anxious and hard to reach. Here's where it usually breaks down.",
    "items": [
      {
        "title": "Prospects Avoid The Problem",
        "body": "Owners who are behind delay for months or years. They don't search until something forces them."
      },
      {
        "title": "Messaging Has To Be Careful",
        "body": "Ad platforms restrict some tax wording. The message must be calm, clear and within the rules."
      },
      {
        "title": "Shame And Fear Slow Replies",
        "body": "Anxious prospects ignore calls and texts. Tone in follow-up matters as much as the ad."
      },
      {
        "title": "Scope Is Unclear At First",
        "body": "How many years, which entities and what documents are missing changes the work. Screening saves time."
      },
      {
        "title": "Cheap Leads Often Don't Convert",
        "body": "A low cost per lead means little if most never become clients. Tracking has to run through to signed work."
      }
    ],
    "callout": "Backfile firms win by lowering the fear of the first conversation."
  },
  "channels": {
    "title": "How We Bring You Backfile Clients",
    "intro": "We run backfile campaigns on Facebook first, because they reach people who aren't searching yet. Google and SEO capture those who are.",
    "items": [
      {
        "label": "Facebook & Instagram Ads",
        "title": "Meet Owners Before They Hit A Wall",
        "body": "We run direct-response ads that name the situation, speak to the fear and show a clear next step. A short survey captures how many years are missing, then fast follow-up reaches the lead before they lose motivation.",
        "examples": [
          "Missing tax returns",
          "Overdue business filings",
          "Catching up"
        ],
        "path": "A direct ad leads to an instant form or landing page, then a fast, screened call."
      },
      {
        "label": "Google Ads",
        "title": "Capture People Searching For Help",
        "body": "Some owners do search once a deadline or letter arrives. We build Google Ads around those searches and track every call and form through to the signed engagement.",
        "examples": [
          "File back taxes",
          "Overdue tax returns",
          "Catch up on tax filing"
        ],
        "path": "A high-intent search leads to a dedicated landing page, then a call or form."
      },
      {
        "label": "SEO & AI SEO",
        "title": "Be The Reassuring Answer",
        "body": "We build service pages and guides that answer what happens when you are behind, so Google and AI tools can send anxious owners to your firm.",
        "examples": [
          "Service pages",
          "Calm, plain guides",
          "AI search visibility"
        ],
        "path": "Search and AI answers send informed prospects to your site."
      }
    ]
  },
  "whyTitle": "Why Backfile Firms Choose Shorecrest",
  "callTitle": "See What A Backfile Client Pipeline Could Look Like",
  "callText": "Book a free strategy call. We'll map out the clients you want more of, which channel fits your firm best, and what a realistic first 90 days would look like.",
  "callCard": "Backfile Taxes Strategy Call",
  "faqTitle": "Backfile Tax Marketing FAQs",
  "faqs": [
    [
      "Does this work for firms that mostly file overdue returns?",
      "Yes. Backfile filing is a core use case for us. T-Ledger Accounting runs overdue tax Facebook Ads with us, and you can read their results on our results page."
    ],
    [
      "Can backfile services be advertised on Facebook?",
      "Yes, but the wording matters. Meta restricts certain phrases in tax ads. We write offers that stay within the rules and focus on helping people get caught up."
    ],
    [
      "Why start with Facebook Ads instead of Google?",
      "Most people don't search for backfile tax services until the problem is urgent, and many never search at all. Facebook lets you reach them earlier and explain why your firm is the right fit. Google Ads and SEO then capture the people who are already searching, so the channels work together."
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
  "hero": { kind: "photo", image: { src: "/wajahat-t-ledger.webp", alt: "Wajahat Ajmal, Owner of T-Ledger Accounting", width: 300, height: 300, caption: "T-Ledger Accounting", subcaption: "Wajahat Ajmal, Owner", stat: "4.1x", statLabel: "Return in 90 days" } },
  "testimonial": wajahat,
  "steps": defaultSteps
};

const data = withCopy(base, "backfile-taxes");

const DESCRIPTION = "Client acquisition for firms that file overdue and backfile tax returns. We bring in screened consultations through Facebook Ads, Google Ads and SEO.";

export const Route = createFileRoute("/tax-services/backfile-taxes")({
  head: () =>
    pageHead({
      title: "Marketing for Backfile Tax Services | Shorecrest Digital",
      description: DESCRIPTION,
      path: "/tax-services/backfile-taxes",
      jsonLd: [
        serviceJsonLd({
          name: "Marketing for Backfile Tax Services",
          serviceType: "Client acquisition marketing",
          description: DESCRIPTION,
          path: "/tax-services/backfile-taxes",
        }),
        breadcrumbJsonLd([["Backfile Taxes", "/tax-services/backfile-taxes"]]),
        faqJsonLd(data.faqs),
      ],
    }),
  component: Page,
});

function Page() {
  return <PersonaPage data={data} />;
}
