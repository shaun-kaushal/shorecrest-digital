import corporateTax from "@/assets/blog/corporate-tax-clients.webp";
import firmAgency from "@/assets/blog/firm-marketing-agency.webp";
import sellTax from "@/assets/blog/sell-tax-services.webp";
import sellBookkeeping from "@/assets/blog/sell-bookkeeping-services.webp";
import phoneCalls from "@/assets/blog/generate-firm-phone-calls.webp";

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[] }
  | { type: "olist"; items: [string, string][] }
  | { type: "checklist"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "dials" }
  /** Image floated to the right; the next paragraphs wrap around it on desktop. */
  | { type: "image"; src: string; alt: string; width: number; height: number }
  | { type: "faq"; items: [string, string][] }
  | { type: "cta"; title: string; text: string; label: string; to: string };

/** Marketing topics used to tag and filter articles on the blog page. */
export const BLOG_TAGS = [
  "SEO/AEO",
  "GEO (AI SEO)",
  "Google Ads",
  "Facebook Ads",
  "Website",
  "Conversions",
  "Sales",
  "Strategy",
] as const;
export type BlogTag = (typeof BLOG_TAGS)[number];

export interface BlogPost {
  slug: string;
  tag: BlogTag;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  /** Optional search-result title and description; fall back to title/excerpt. */
  metaTitle?: string;
  metaDescription?: string;
  /** Key takeaways shown in the summary card; falls back to the excerpt. */
  summary?: string[];
  content: BlogBlock[];
}

export const AUTHOR = {
  name: "Shaun Kaushal",
  path: "/author/shaun-kaushal",
  role: "Growth Partner @ Shorecrest Digital",
} as const;

/** "The 5% vs. the 95%" -> "the-5-vs-the-95" (used for heading anchors). */
export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[’'"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Table of contents built from the article's h2 headings. */
export function getToc(post: BlogPost) {
  return post.content
    .filter((b): b is { type: "h2"; text: string } => b.type === "h2")
    .map((b) => ({ id: slugify(b.text), text: b.text }));
}

/** Inline links in article text use markdown syntax: [anchor text](/path). */
export const INLINE_LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Bold text in articles uses markdown syntax: **bold**. */
export const INLINE_BOLD = /\*\*([^*]+)\*\*/g;

/**
 * External links can be marked nofollow by prefixing the URL:
 * [Tool](nofollow:https://example.com).
 */
export const NOFOLLOW_PREFIX = "nofollow:";

/** Article text with link and bold markup removed, for word counts and schema. */
export function stripLinks(text: string) {
  return text.replace(INLINE_LINK, "$1").replace(INLINE_BOLD, "$1");
}

/** Rough reading time at ~230 words per minute. */
export function readingTime(post: BlogPost) {
  const text = post.content
    .map((b) => {
      if (b.type === "p" || b.type === "h2" || b.type === "h3") return b.text;
      if (b.type === "list" || b.type === "checklist") return b.items.join(" ");
      if (b.type === "olist") return b.items.flat().join(" ");
      if (b.type === "faq") return b.items.flat().join(" ");
      if (b.type === "table") return b.rows.flat().join(" ");
      if (b.type === "cta") return b.text;
      return "";
    })
    .join(" ");
  return Math.max(1, Math.round(stripLinks(text).split(/\s+/).length / 230));
}

export const blogPosts: BlogPost[] = [
  {
    slug: "chatgpt-ads-for-accountants",
    tag: "Strategy",
    title: "ChatGPT Ads for Accountants: The Complete Guide",
    date: "December 21, 2026",
    excerpt: "Everything accounting, tax and bookkeeping firms need to know about advertising in ChatGPT: who sees the ads, what's allowed, targeting, costs, tracking and whether it's worth testing yet.",
    metaTitle: "ChatGPT Ads for Accountants: The Complete Guide",
    metaDescription: "How accounting firms can advertise in ChatGPT: who sees ads, OpenAI's rules for financial services, targeting, costs, tracking and how to run a first test.",
    image: "/blog-chatgpt-ads-for-accountants.webp",
    imageAlt: "ChatGPT ads for accountants: the complete guide",
    summary: [
      "ChatGPT ads show below answers to people on the Free and Go plans. Any US business can buy them in OpenAI's self-serve Ads Manager, from $25 a day.",
      "OpenAI restricts financial services ads, bans debt assistance and doesn't list accounting as a category. Tax prep and bookkeeping may run as local services, but expect manual review, and avoid anything that sounds like tax debt relief.",
      "Targeting uses \"context hints\", not keywords, and there are no published benchmarks yet. Treat it as a small, well-tracked test alongside Google and Facebook, not a replacement.",
    ],
    content: [
      {
        type: "p",
        text: "A lot of your future clients now ask ChatGPT before they ask Google. \"Do I need an accountant for my LLC?\" \"How do I catch up on years of unfiled taxes?\" \"What does a bookkeeper cost?\" And since 2026, ChatGPT can show an ad right under the answer.",
      },
      {
        type: "p",
        text: "So should your firm be there? This guide covers how ChatGPT ads work, what OpenAI allows for accounting and tax firms (this part matters more than anything else), how targeting and bidding work, what it costs, how to track it and how to run a sensible first test.",
      },
      {
        type: "p",
        text: "One note up front. Our Facebook and [Google Ads](/blog/google-ads-for-accountants) guides are built on our own account data. This one isn't yet, because the platform is new and OpenAI hasn't published performance benchmarks. Everything here comes from OpenAI's own documentation and published reports, and we'll update it as real numbers come in. The rules also change often, so check OpenAI's current policies before you launch.",
      },
      {
        type: "h2",
        text: "What are ChatGPT ads?",
      },
      {
        type: "p",
        text: "ChatGPT ads are sponsored placements that appear below ChatGPT's answers. They're labeled as sponsored and kept separate from the answer itself. OpenAI says ads don't influence what ChatGPT says and that conversations aren't shared with advertisers.",
      },
      {
        type: "p",
        text: "Here's how it got here:",
      },
      {
        type: "table",
        head: [
          "Date",
          "What happened",
        ],
        rows: [
          [
            "January 16, 2026",
            "OpenAI announces it will test ads in the US for the Free and Go plans",
          ],
          [
            "February 9, 2026",
            "The US test starts with selected advertisers",
          ],
          [
            "May 5, 2026",
            "A self-serve Ads Manager opens in beta to US businesses, with cost-per-click bidding and no minimum commitment",
          ],
          [
            "October 21, 2026",
            "Self-serve is available in 89 countries, and OpenAI says over 100,000 advertisers have run campaigns",
          ],
        ],
      },
      {
        type: "h2",
        text: "Who sees ChatGPT ads",
      },
      {
        type: "p",
        text: "This is the first thing to understand, because it shapes who you'll reach. According to OpenAI's help center, ads show to people on the Free and Go plans. They don't show to people on Plus, Pro or any Business plan, or to accounts identified as under 18.",
      },
      {
        type: "p",
        text: "Think about what that means for an accounting firm. Plenty of business owners use the free version. But the most engaged, highest-earning users are often the ones paying for Plus or a Business plan, and they'll never see your ad. So ChatGPT ads may reach more individuals and small business owners than established companies.",
      },
      {
        type: "h2",
        text: "The rules: can accounting firms even advertise?",
      },
      {
        type: "p",
        text: "This is where most guides skip ahead, and where accounting firms can waste time. OpenAI's [ad policies](https://openai.com/policies/ad-policies/) put financial services in a restricted category:",
      },
      {
        type: "list",
        items: [
          "In the US, OpenAI may approve financial advertisers case by case for categories like credit cards, insurance, mortgages, investment services, financial planning and payment services, and may ask for proof of licensure.",
          "Credit repair, debt settlement and debt assistance are not allowed.",
          "Financial services ads outside the US are prohibited unless OpenAI approves them.",
          "Ads must be truthful and not misleading, including about pricing and outcomes, and the landing page must accurately represent the advertiser and the offer.",
        ],
      },
      {
        type: "p",
        text: "Accounting, bookkeeping and tax preparation aren't named anywhere in the policy as of December 2026. Local services are one of the supported consumer categories, and OpenAI's placement rules mention that everyday questions like how to file a tax return can be eligible for ads.",
      },
      {
        type: "p",
        text: "So here's our honest read:",
      },
      {
        type: "table",
        head: [
          "Service",
          "How it's likely treated",
        ],
        rows: [
          [
            "Tax preparation and bookkeeping",
            "Probably reviewable as a local or professional service. Expect a manual review.",
          ],
          [
            "Financial planning or wealth management",
            "Restricted. Needs approval and possibly proof of licensure.",
          ],
          [
            "Tax debt relief, IRS or CRA settlements, \"resolve your tax debt\"",
            "High risk. Debt assistance and debt settlement are disallowed.",
          ],
          [
            "Anything for firms outside the US",
            "Financial ads are prohibited outside the US unless approved, so Canadian firms should expect extra hurdles.",
          ],
        ],
      },
      {
        type: "p",
        text: "That third row matters. In our Facebook ads for overdue tax filing guide, we recommend leading with catch-up filing rather than debt. The same applies here, but more strictly. Advertise the filing service, not debt relief.",
      },
      {
        type: "p",
        text: "And remember that your professional rules still apply. IRS Circular 230 and your state board or provincial CPA body all have rules about advertising, so no promised outcomes and no misleading claims.",
      },
      {
        type: "h2",
        text: "How targeting works",
      },
      {
        type: "p",
        text: "This is the biggest difference from Google Ads. There are no keywords. Instead, you add \"context hints\" to each ad group: short descriptions of the conversations, topics or phrases your ad is relevant to. OpenAI's help center is clear that these aren't exact-match keywords and don't guarantee your ad will show in specific conversations.",
      },
      {
        type: "p",
        text: "You can also target by location (countries, regions, cities and postal codes where available), by device (Android, iOS or desktop) and with custom audiences of 25,000 or more matched people, according to third-party guides that summarize OpenAI's help center.",
      },
      {
        type: "h3",
        text: "Context hints for accounting firms",
      },
      {
        type: "p",
        text: "Write hints around the problems your clients ask ChatGPT about, not around your firm:",
      },
      {
        type: "list",
        items: [
          "Small business owners asking whether they need an accountant",
          "Questions about catching up on several years of unfiled tax returns",
          "Choosing between an LLC and an S corp for taxes",
          "Questions about the cost of monthly bookkeeping for a small business",
          "Self-employed people asking how to pay quarterly estimated taxes",
          "Rental property owners asking about tax deductions",
        ],
      },
      {
        type: "p",
        text: "Group hints by service, one ad group per service, just like you'd structure a Google campaign. Then pair each group with a location so you only pay for people you can actually serve.",
      },
      {
        type: "h2",
        text: "Ad formats and specs",
      },
      {
        type: "table",
        head: [
          "Format",
          "Specs",
        ],
        rows: [
          [
            "Single image",
            "Square 1:1 (1200 x 1200 px) or wide 16:9 (1200 x 675 px)",
          ],
          [
            "Carousel",
            "4 to 6 square images",
          ],
          [
            "Headline",
            "Up to 50 characters. OpenAI suggests 16 to 24.",
          ],
          [
            "Description",
            "Up to 100 characters. OpenAI suggests 32 to 48.",
          ],
        ],
      },
      {
        type: "p",
        text: "Source: [OpenAI help center](https://help.openai.com/en/articles/20001207). That's not much space, so every word has to work. The ad appears right after an answer, so it should feel like the obvious next step from that answer, not an interruption.",
      },
      {
        type: "h3",
        text: "Example ads",
      },
      {
        type: "table",
        head: [
          "Context",
          "Headline",
          "Description",
        ],
        rows: [
          [
            "Unfiled returns",
            "Years Behind on Taxes?",
            "Flat-fee catch-up filing for small business owners. No lecture.",
          ],
          [
            "LLC vs S corp",
            "Ask a CPA About Your S Corp",
            "Free 15-minute call to see if an S corp election saves you money.",
          ],
          [
            "Bookkeeping cost",
            "Bookkeeping From $400/Month",
            "Clean books every month, done by a real bookkeeper.",
          ],
        ],
      },
      {
        type: "p",
        text: "Notice there's no \"guaranteed\", no \"settle your tax debt\" and no claim about the reader's money. Avoid prices you can't stand behind too. OpenAI's policy calls out unfounded claims about pricing. For more on writing compliant ad copy for regulated topics, see our guide to Meta ads compliance. Most of the same principles apply.",
      },
      {
        type: "h2",
        text: "Bidding and budgets",
      },
      {
        type: "p",
        text: "You pick a campaign objective, and that decides how you pay:",
      },
      {
        type: "table",
        head: [
          "Objective",
          "How you pay",
          "Good for",
        ],
        rows: [
          [
            "Views",
            "Per 1,000 impressions (CPM)",
            "Getting your firm's name seen",
          ],
          [
            "Clicks",
            "Per click (CPC)",
            "Most firms starting out",
          ],
          [
            "Conversions",
            "Optimized toward a conversion you track",
            "Once you have tracking and steady leads",
          ],
        ],
      },
      {
        type: "p",
        text: "For manual cost-per-click bidding, OpenAI's help center suggests starting with a maximum bid of $3 to $5 per click. Some accounts can also use Target CPC or Target CPA. The minimum daily budget is $25 for US-billed accounts, or CAD 25 for Canadian accounts.",
      },
      {
        type: "h3",
        text: "What it actually costs",
      },
      {
        type: "p",
        text: "OpenAI hasn't published average costs or benchmarks by industry. What we have are reports:",
      },
      {
        type: "list",
        items: [
          "Search Engine Journal reported in September 2026 that CPCs ranged from $3 to $22 across the advertisers it reviewed.",
          "Several agencies report CPMs between $25 and $60 per 1,000 impressions, down from around $60 when ads first launched.",
          "One agency reported that its ChatGPT clicks cost about the same as Google Search clicks for business services, but behaved more like social media traffic.",
        ],
      },
      {
        type: "p",
        text: "Compare that with Google, where \"small business accountant\" averages about $86 CAD per click in the US. ChatGPT clicks can be much cheaper. The question is whether they turn into clients as often.",
      },
      {
        type: "h2",
        text: "ChatGPT ads vs. Google Ads vs. Facebook ads",
      },
      {
        type: "table",
        head: [
          "",
          "Google Ads",
          "ChatGPT ads",
          "Facebook ads",
        ],
        rows: [
          [
            "Intent",
            "High. They're searching for a provider.",
            "Medium. They're asking a question.",
            "Low to medium. They're scrolling.",
          ],
          [
            "Targeting",
            "Keywords",
            "Context hints",
            "Audiences and creative",
          ],
          [
            "Maturity",
            "Over 20 years of data",
            "Less than a year",
            "Mature",
          ],
          [
            "Rules for accountants",
            "Some financial restrictions",
            "Financial services restricted, debt assistance banned",
            "Special Ad Category for financial services",
          ],
          [
            "Best use",
            "Capturing people ready to hire",
            "Reaching people researching a problem",
            "Interrupting people with an urgent problem",
          ],
        ],
      },
      {
        type: "p",
        text: "Our view: ChatGPT ads sit somewhere between Google and Facebook. The person is actively thinking about the problem, which is better than Facebook. But they asked a question, not \"find me an accountant\", which is weaker than Google. One published same-advertiser test from WebFX found a much lower conversion rate on ChatGPT than on Google Search. That's one test, not a rule, but it's a good reason to start small.",
      },
      {
        type: "p",
        text: "If you're not already running Google Ads well, do that first. Our [complete guide to Google Ads for accountants](/blog/google-ads-for-accountants) covers it.",
      },
      {
        type: "h2",
        text: "Tracking: don't launch without it",
      },
      {
        type: "p",
        text: "Without tracking, ChatGPT traffic tends to show up as \"direct\" in your analytics, and you'll have no idea if it's working. Set up three things before you spend a dollar:",
      },
      {
        type: "checklist",
        items: [
          "The OpenAI Pixel on your website, or the Conversions API, so ChatGPT can see form fills and bookings. Conversion campaigns need one of them sending real events.",
          "UTM tags on every ad URL, like utm_source=chatgpt and utm_medium=paid, so your CRM records where each lead came from.",
          "Call tracking, with a separate number for ChatGPT traffic, since many accounting leads will call.",
        ],
      },
      {
        type: "p",
        text: "Then match leads to signed clients in your CRM. Leads to clients doesn't paint the full picture otherwise, and on a new platform that's the only number you can trust. Also note that spend data in Ads Manager can lag by 7 to 8 hours, so don't panic over same-day numbers.",
      },
      {
        type: "h2",
        text: "The landing page",
      },
      {
        type: "p",
        text: "Someone clicking from ChatGPT has just read a detailed answer. They're in research mode. So the landing page should continue the conversation, not restart it:",
      },
      {
        type: "list",
        items: [
          "Match the question. If the ad ran next to an LLC vs S corp question, the page should be about that decision.",
          "Lead with a clear, low-pressure next step, like a free 15-minute call or a short checklist.",
          "Explain who it's for and how pricing works.",
          "Show credentials and reviews. People coming from an AI answer want proof that a real, qualified person is behind the firm.",
          "Don't link to Instagram or a messaging app. OpenAI's policy doesn't allow those as destinations.",
        ],
      },
      {
        type: "p",
        text: "If you get a lot of clicks but few leads, your page is probably talking only to people ready to book today. We explain how to reach the rest in your accounting website only talks to the 5% ready to buy.",
      },
      {
        type: "h2",
        text: "How to run your first test",
      },
      {
        type: "olist",
        items: [
          [
            "Pick one service and one area.",
            "Choose something people ask ChatGPT about and that's worth a lot to you, like catch-up filing or S corp advice.",
          ],
          [
            "Check it's allowed.",
            "Read OpenAI's current ad policies and stay away from anything that sounds like debt relief.",
          ],
          [
            "Set up tracking first.",
            "Pixel or Conversions API, UTM tags and call tracking.",
          ],
          [
            "Build one campaign with 2 or 3 ad groups.",
            "One set of context hints each, all tied to the same service.",
          ],
          [
            "Start with Clicks and a $3 to $5 max CPC.",
            "Use a budget you can afford to lose, like $25 to $50 a day.",
          ],
          [
            "Run it for 4 to 6 weeks.",
            "Then judge it on cost per booked call and cost per signed client, not clicks.",
          ],
          [
            "Compare it with Google and Facebook.",
            "Same service, same follow-up, same scorecard.",
          ],
        ],
      },
      {
        type: "p",
        text: "And the same rule we give for every channel: call new leads within the hour. A lead from ChatGPT is still a person who's probably talking to two or three firms.",
      },
      {
        type: "h2",
        text: "Ads vs. showing up for free",
      },
      {
        type: "p",
        text: "Ads aren't the only way to appear in ChatGPT. Its answers often recommend firms based on what it finds across the web: your Google Business Profile, reviews, website and mentions on other sites. OpenAI also lets businesses claim a profile. We walk through it in how to claim your ChatGPT business profile, and our complete guide to SEO for accountants covers the rest. Do the free work first. It helps your ads too.",
      },
      {
        type: "h2",
        text: "Is it worth it for accountants right now?",
      },
      {
        type: "p",
        text: "Here's the honest answer. ChatGPT ads are worth a small, well-tracked test for firms that already have Google working, sell a service people research before buying, and are based in the US. For everyone else, especially firms selling tax debt relief or based outside the US, the rules make it a hard place to start today.",
      },
      {
        type: "p",
        text: "It's early. Formats, rules and bidding options changed several times in 2026 alone. The firms that test carefully now will know what works when it matures, and they won't have bet the budget on it to find out.",
      },
      {
        type: "faq",
        items: [
          [
            "Can accounting firms advertise on ChatGPT?",
            "Possibly. OpenAI restricts financial services ads and doesn't name accounting as a category, but local services are supported. Tax prep and bookkeeping may be approved after review. Debt assistance and debt settlement ads are not allowed.",
          ],
          [
            "How much do ChatGPT ads cost?",
            "OpenAI hasn't published benchmarks. It suggests a $3 to $5 starting max bid per click, and reported CPCs have ranged from $3 to $22. The minimum daily budget is $25 in the US.",
          ],
          [
            "Who sees ChatGPT ads?",
            "People on the Free and Go plans. Plus, Pro and Business users don't see ads, and neither do accounts identified as under 18.",
          ],
          [
            "Do ChatGPT ads use keywords?",
            "No. You add context hints that describe relevant conversations. They aren't exact-match keywords and don't guarantee your ad shows in specific conversations.",
          ],
          [
            "Are ChatGPT ads available in Canada?",
            "Self-serve ads are available in 89 countries, but OpenAI prohibits financial services ads outside the US unless it approves them, so Canadian accounting firms should expect a harder review.",
          ],
          [
            "Should accountants use ChatGPT ads or Google Ads?",
            "Start with Google Ads, which reaches people already searching for a provider. Test ChatGPT ads once Google is working and your tracking is solid.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Thinking about testing ChatGPT ads?",
        text: "We'll help you decide whether it fits your firm, set up the tracking and run a careful first test. Book a call and I'll walk you through it.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "chatgpt-seo-for-accountants",
    tag: "GEO (AI SEO)",
    title: "ChatGPT SEO for Accountants: How to Get Recommended (GEO Guide)",
    date: "December 14, 2026",
    excerpt: "How accounting, tax and bookkeeping firms get recommended by ChatGPT and other AI assistants: the technical setup, content, reviews and mentions that matter, and how to track it.",
    metaTitle: "ChatGPT SEO for Accountants: The GEO Guide",
    metaDescription: "How accounting firms get recommended by ChatGPT: technical setup, Bing, quotable content, reviews, mentions on other sites and tracking AI traffic.",
    image: "/blog-chatgpt-seo-for-accountants.webp",
    imageAlt: "ChatGPT SEO for accountants: how to get recommended",
    summary: [
      "GEO (generative engine optimization) means making your firm the one ChatGPT and other AI tools find, trust and recommend. It builds on SEO rather than replacing it.",
      "The technical basics are quick: let OpenAI's search crawler in, get set up on Bing, and make sure your pages show real text without JavaScript.",
      "What moves recommendations most is outside your website: consistent listings, reviews and being mentioned on other trusted sites. In studies, brand mentions track AI visibility far more closely than backlinks.",
    ],
    content: [
      {
        type: "p",
        text: "Ask ChatGPT \"Who's a good accountant for small businesses in Austin?\" and it will name a few firms. Ask \"How do I catch up on unfiled taxes?\" and it might suggest talking to a specific firm, with a link. If your firm isn't one of them, a potential client just moved on without ever seeing your website.",
      },
      {
        type: "p",
        text: "Getting into those answers is what people now call GEO, generative engine optimization, or ChatGPT SEO. This guide covers what it is, how ChatGPT picks which businesses to mention, and the practical steps an accounting firm can take: technical setup, content, reviews, mentions and tracking. If you're new to SEO in general, start with our complete guide to SEO for accountants, because GEO builds on it.",
      },
      {
        type: "h2",
        text: "What GEO actually is",
      },
      {
        type: "p",
        text: "SEO is about ranking in Google's results. GEO is about being the business an AI assistant mentions, quotes or recommends when someone asks a question. The assistants include ChatGPT, Google's AI Overviews and AI Mode, Perplexity, Gemini and Copilot.",
      },
      {
        type: "p",
        text: "Here's the important part: it's not a separate world. AI assistants look things up on the web, and they lean on the same signals Google does: clear websites, trusted listings, reviews and what other sites say about you. So GEO is mostly SEO done well, plus a few extra steps. Anyone selling you a secret GEO trick is selling you something.",
      },
      {
        type: "p",
        text: "People are searching for this. In the US, \"generative engine optimization\" gets about 4,400 searches a month and \"chatgpt seo\" about 390, according to Google Keyword Planner. The firms that get this right early will be the ones AI keeps recommending.",
      },
      {
        type: "h2",
        text: "How ChatGPT decides which firms to mention",
      },
      {
        type: "p",
        text: "Nobody outside OpenAI knows the exact formula. But we know a lot about the inputs:",
      },
      {
        type: "list",
        items: [
          "Web search. When ChatGPT searches the web, it reads pages and cites them. Its search has drawn heavily on Bing's index, so being well indexed in Bing matters.",
          "Local data. For local questions, ChatGPT shows maps and business details built from local data providers. In 2026, Yelp started licensing its reviews, photos and business details to OpenAI.",
          "Your website. In a BrightLocal study of local searches in ChatGPT, business websites made up 58% of the sources ChatGPT listed, business mentions on other sites 27% and directories 15%.",
          "Mentions across the web. What other sites, forums and videos say about your firm.",
        ],
      },
      {
        type: "p",
        text: "And not many businesses make it. In one study of 2,373 home-service businesses listed on Google Maps, ChatGPT named only 11% of them at least once. Being listed isn't enough. You have to stand out.",
      },
      {
        type: "h2",
        text: "Step 1: The technical setup",
      },
      {
        type: "p",
        text: "These are quick, and if they're wrong, nothing else matters.",
      },
      {
        type: "checklist",
        items: [
          "Let OpenAI's search crawler in. OpenAI says that for your content to be included in ChatGPT's search summaries and snippets, you must not block OAI-SearchBot in your robots.txt file.",
          "Make sure your pages show real text without JavaScript. Most AI crawlers don't run JavaScript, so a site that builds its pages in the browser can look empty to them. Ask your developer, or view your page source and check your text is there.",
          "Verify your site in Bing Webmaster Tools and submit your sitemap. Many firms have never done this.",
          "Claim Bing Places and Apple Business Connect, with the same details as your Google Business Profile.",
          "Add structured data (schema) for your firm: AccountingService or LocalBusiness on your home page, and FAQPage on pages with FAQs.",
          "Keep your site fast and secure (HTTPS). The basics still count.",
        ],
      },
      {
        type: "p",
        text: "A quick note on llms.txt, a file some sites add to summarize themselves for AI tools. It doesn't hurt, but none of the major AI companies have confirmed they use it. Don't count on it.",
      },
      {
        type: "p",
        text: "If your site needs work, our guide to designing an accounting website for SEO covers structure, speed and schema.",
      },
      {
        type: "h2",
        text: "Step 2: Write pages AI can quote",
      },
      {
        type: "p",
        text: "AI assistants pull short, clear statements they can trust. Most accounting websites are full of vague lines like \"comprehensive solutions tailored to your needs\". There's nothing in that to quote.",
      },
      {
        type: "p",
        text: "Write the way you'd answer a client on the phone:",
      },
      {
        type: "list",
        items: [
          "Say what you do, for whom and where in the first two sentences of every service page. \"We help self-employed people and small businesses in Austin catch up on unfiled federal and state tax returns.\"",
          "Answer the question first, then explain. AI tools favor content that gets to the point.",
          "Use specifics: how your pricing works, how long the process takes, which situations you handle and which you don't.",
          "Add an FAQ to each service page with the exact questions clients ask you.",
          "Show who's behind it: the accountant's name, credentials and a short bio on every article.",
          "Keep it current. Put a date on articles and update them when rules change.",
        ],
      },
      {
        type: "p",
        text: "Think about the questions your clients would ask ChatGPT before they'd ever call you. \"Do I need a CPA or a bookkeeper?\" \"What happens if I haven't filed taxes in three years?\" \"How much does an accountant cost for an LLC?\" Write the best, most honest answer to each, on your site, in your words.",
      },
      {
        type: "h2",
        text: "Step 3: Get your listings and reviews right",
      },
      {
        type: "p",
        text: "For \"accountant near me\" type questions, AI tools rely heavily on business listings and reviews. This is the same work as local SEO, and it pays off twice.",
      },
      {
        type: "checklist",
        items: [
          "A complete Google Business Profile with the right categories, services, hours and photos.",
          "Identical name, address and phone number on every listing: Google, Bing, Apple Maps, Yelp, BBB and your professional associations.",
          "A Yelp profile, now that Yelp licenses its data to OpenAI. Claim it and keep it accurate, even if few clients use Yelp.",
          "A steady flow of reviews on Google and other sites, with replies to every one.",
          "Reviews that mention the service, like \"they helped me catch up on four years of taxes\". Never script or incentivize them, but you can ask clients to mention what you helped with.",
        ],
      },
      {
        type: "p",
        text: "Never filter who you ask for reviews based on whether they're happy. That's review gating, and it breaks Google's rules. Our local SEO guide for accounting firms covers the full process.",
      },
      {
        type: "h2",
        text: "Step 4: Get mentioned on other sites",
      },
      {
        type: "p",
        text: "This is the step most firms skip, and the data suggests it matters most.",
      },
      {
        type: "p",
        text: "Ahrefs studied 75,000 brands and found that brand mentions across the web correlated with AI Overview visibility at 0.664, compared with 0.218 for backlinks. In a separate analysis of 260 million AI prompts, mentions in Reddit threads that rank in Google correlated with AI visibility at about 0.75, and Reddit was the second most cited source in AI answers, behind Wikipedia. Ahrefs also found YouTube mentions had the strongest correlation of any factor it tested, about 0.737.",
      },
      {
        type: "p",
        text: "Two caveats. Correlation isn't causation, and Ahrefs says so itself. And these are mostly big brands, not local firms. But the direction is clear: AI tools recommend businesses that other people talk about.",
      },
      {
        type: "p",
        text: "Where accounting firms can earn mentions:",
      },
      {
        type: "list",
        items: [
          "Professional associations, chambers of commerce and local business groups.",
          "Local news, as the tax expert quoted during tax season or when rules change.",
          "Podcasts and YouTube channels your clients watch, like small business, real estate or trades channels.",
          "Partner websites: lawyers, financial planners, mortgage brokers.",
          "Industry publications for the niches you serve.",
          "Genuine answers in online communities where your clients ask questions.",
        ],
      },
      {
        type: "p",
        text: "On that last one, be careful. Answer helpfully, say who you are, and follow each community's rules. Fake accounts and self-promotion get spotted fast, and they can hurt your reputation. Our guide to earning backlinks as an accountant covers more ways to get your firm mentioned the right way.",
      },
      {
        type: "h2",
        text: "Step 5: Claim your ChatGPT business profile",
      },
      {
        type: "p",
        text: "OpenAI lets businesses claim and manage a profile that ChatGPT can show for their business. It's a direct way to make sure the details ChatGPT shows about your firm are right. We walk through every step in [how to claim your ChatGPT business profile](/blog/chatgpt-business-profile-accounting-firms).",
      },
      {
        type: "h2",
        text: "Step 6: Track what AI sends you",
      },
      {
        type: "p",
        text: "You can't manage what you can't see. A few ways to track GEO:",
      },
      {
        type: "table",
        head: [
          "What",
          "How",
        ],
        rows: [
          [
            "Visits from ChatGPT",
            "ChatGPT adds utm_source=chatgpt.com to links it sends, so you can see these visits in Google Analytics 4.",
          ],
          [
            "Visits from other AI tools",
            "In GA4, look for referrals from perplexity.ai, gemini.google.com and copilot.microsoft.com.",
          ],
          [
            "Leads from AI",
            "Add \"How did you hear about us?\" to your forms and intake calls, with ChatGPT as an option.",
          ],
          [
            "Whether you get mentioned",
            "Once a month, ask ChatGPT, Gemini and Perplexity the same 10 questions your clients would ask, and note who gets named.",
          ],
          [
            "Signed clients",
            "Track AI-sourced leads through to signed clients in your CRM.",
          ],
        ],
      },
      {
        type: "p",
        text: "Keep your question list consistent so you can compare month to month. Ask from a logged-out or fresh session, and include your city. Answers vary from person to person and day to day, so look for trends, not one result.",
      },
      {
        type: "h2",
        text: "What not to do",
      },
      {
        type: "list",
        items: [
          "Don't publish hundreds of AI-written pages. Google's spam policy on scaled content abuse applies, and AI tools learn from what ranks.",
          "Don't buy fake reviews. The FTC's rule on fake reviews allows penalties in the US.",
          "Don't create fake forum accounts or astroturf Reddit.",
          "Don't stuff \"best accountant in [city]\" everywhere. AI tools read for meaning, not repetition.",
          "Don't block AI crawlers by accident. Some website firewalls and plugins block them by default, so check.",
        ],
      },
      {
        type: "h2",
        text: "Should you pay for ChatGPT visibility instead?",
      },
      {
        type: "p",
        text: "ChatGPT now shows ads below some answers. That's a different channel, with its own rules, and OpenAI restricts financial services ads. We cover it in our guide to ChatGPT ads for accountants. Our advice: do the free work in this guide first. It makes any ads you run later work better, because the firm behind the ad looks more trustworthy.",
      },
      {
        type: "h2",
        text: "A 60-day GEO plan",
      },
      {
        type: "checklist",
        items: [
          "Week 1: Check robots.txt allows OAI-SearchBot, verify Bing Webmaster Tools and claim Bing Places.",
          "Week 1: Make your name, address and phone identical on your top 10 listings, including Yelp.",
          "Week 2: Claim your ChatGPT business profile.",
          "Weeks 2 to 4: Rewrite your top service pages so the first two sentences say what you do, for whom and where. Add an FAQ.",
          "Weeks 3 to 6: Start asking every client for a review, the same way every time.",
          "Weeks 4 to 8: Earn three new mentions: an association listing, a partner page and one media or podcast appearance.",
          "Every month: Ask AI tools your 10 client questions, check GA4 for AI referrals and track AI leads in your CRM.",
        ],
      },
      {
        type: "faq",
        items: [
          [
            "What is GEO for accountants?",
            "GEO, or generative engine optimization, is the work of getting your firm mentioned and recommended by AI assistants like ChatGPT, Gemini and Google's AI Overviews. It builds on SEO, with extra focus on clear content, listings, reviews and mentions on other sites.",
          ],
          [
            "How do I get my accounting firm recommended by ChatGPT?",
            "Make sure OpenAI's search crawler can access your site, get set up on Bing, write clear service pages, keep your listings consistent, earn reviews and get mentioned on other trusted sites. Claiming your ChatGPT business profile helps too.",
          ],
          [
            "Is ChatGPT SEO different from regular SEO?",
            "Mostly no. AI assistants rely on many of the same signals. The biggest differences are the importance of Bing, mentions on other sites and content written in clear, quotable statements.",
          ],
          [
            "How can I tell if ChatGPT sends my firm traffic?",
            "ChatGPT adds utm_source=chatgpt.com to the links it sends, so you can see those visits in Google Analytics 4. Also ask new clients how they found you.",
          ],
          [
            "Does llms.txt help accountants show up in ChatGPT?",
            "It doesn't hurt, but no major AI company has confirmed it uses the file. Focus on crawler access, Bing, content, listings and mentions first.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Want your firm recommended by ChatGPT?",
        text: "We'll check how AI tools see your firm today and fix what's holding you back. Book a call and I'll walk you through it.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "google-ads-for-accountants",
    tag: "Google Ads",
    title: "Google Ads for Accountants: The Complete Guide (With Real Data)",
    date: "December 7, 2026",
    excerpt: "Everything an accounting, tax or bookkeeping firm needs to run Google Ads that bring in clients, with 12 months of real data from the accounts we manage.",
    metaTitle: "Google Ads for Accountants: The Complete Guide",
    metaDescription: "How accounting firms run Google Ads that bring in clients: what to advertise, keywords, budgets, tracking and landing pages, with 12 months of real data.",
    image: "/blog-google-ads-for-accountants.webp",
    imageAlt: "Google Ads for accountants: the complete guide with real data",
    summary: [
      "Google Ads works for accounting firms because people are already searching. Across six firms we manage, about C$42,800 in spend brought in 432 calls and form fills over 12 months, about $99 each.",
      "Advertise services and situations, not industries. Corporate tax, back taxes and active trader campaigns cost $71 to $86 per conversion. Industry campaigns like dentists and clinics cost over $1,100.",
      "Most of the waste comes from loose keywords, inflated conversion tracking and budgets spread too thin. Fix those three before you spend another dollar.",
    ],
    content: [
      {
        type: "p",
        text: "Most guides on Google Ads for accountants tell you to \"pick the right keywords\" and \"track your conversions\". That's true, but it doesn't help you decide what to actually do on Monday.",
      },
      {
        type: "p",
        text: "So this guide is built on real numbers. We pulled 12 months of data (December 2025 to November 2026) from the Google Ads accounts of six accounting, tax and bookkeeping firms we manage, plus the CRM of one of them. You'll see what worked, what wasted money, and what we'd do if we were starting your account from scratch. The firms are anonymized and the numbers are in Canadian dollars, but the lessons apply just as much to firms in the US.",
      },
      {
        type: "h2",
        text: "Does Google Ads work for accounting firms?",
      },
      {
        type: "p",
        text: "Yes, and the reason being is simple. On Google, people are already looking for you. Nobody types \"corporate tax accountant\" for fun. Compare that to Facebook, where you're interrupting people who weren't thinking about taxes. Both can work, and we cover the other side in our guide to Facebook ads for accountants, but Google is usually where we start a firm.",
      },
      {
        type: "p",
        text: "Here's what the last 12 months looked like across the six firms:",
      },
      {
        type: "table",
        head: [
          "Metric",
          "Total",
        ],
        rows: [
          [
            "Ad spend",
            "C$42,774",
          ],
          [
            "Clicks",
            "6,433",
          ],
          [
            "Average cost per click",
            "$6.65",
          ],
          [
            "Click-through rate",
            "5.0%",
          ],
          [
            "Calls and form fills (conversions)",
            "432",
          ],
          [
            "Cost per conversion",
            "$99",
          ],
        ],
      },
      {
        type: "p",
        text: "Source: the firms' Google Ads accounts. Now, a conversion here is a phone call or a form fill, not a signed client. That difference matters a lot, and we'll come back to it.",
      },
      {
        type: "p",
        text: "There's also plenty of demand. In the US, \"cpa near me\" gets about 90,500 searches a month and \"tax preparation near me\" about 135,000, with big peaks in tax season (Google Keyword Planner, December 2025 to November 2026).",
      },
      {
        type: "h2",
        text: "Google Ads vs. Local Services Ads",
      },
      {
        type: "p",
        text: "When someone searches \"accountant near me\", the first thing they might see isn't a normal ad. It's a Local Services Ad, with your reviews and a \"Google Screened\" badge, where you pay per lead instead of per click. Not every type of firm is eligible, and reviews matter a lot. If you're deciding between the two, we break it down in [Google Local Services Ads for accounting firms](/blog/google-local-services-ads-accounting-firms). Most firms we work with run regular search ads, and some run both.",
      },
      {
        type: "h2",
        text: "What to advertise (this is where most firms go wrong)",
      },
      {
        type: "p",
        text: "The biggest decision you'll make isn't your bid or your budget. It's which service you put in front of people.",
      },
      {
        type: "p",
        text: "Here's why. A personal tax return and a corporate tax client cost about the same to get on Google. But they're not worth the same. In one firm's CRM, clients who came from Google for corporate tax were worth about $2,000 each in fees. Personal tax clients from Google were worth about $200 to $300. Same channel, same cost to acquire, roughly 9x the value.",
      },
      {
        type: "p",
        text: "So lead with services where one client covers your ad spend many times over: corporate tax, back taxes and catch-up filing, tax planning for business owners, cross-border and non-resident tax, and niches like active traders or crypto. Personal tax can fill the calendar in March and April, but it rarely pays for itself on its own.",
      },
      {
        type: "h3",
        text: "Services beat industries",
      },
      {
        type: "p",
        text: "A lot of firms want to run ads like \"accountant for dentists\" or \"CPA for contractors\". It makes sense on paper. In practice, very few people search that way, and the ones who do are expensive.",
      },
      {
        type: "image",
        src: "/blog-google-ads-cost-per-conversion-by-campaign.webp",
        alt: "Bar chart of Google Ads cost per conversion by campaign type across four firms: accountant in one city $50, corporate tax in one city $71, back taxes in one city $77, active traders province-wide $86, non-resident tax $140, final tax returns $159, and six industry niche campaigns $1,110",
        width: 800,
        height: 960,
      },
      {
        type: "p",
        text: "Across four of the firms, campaigns built around a service or situation cost $50 to $159 per conversion. Six campaigns built around an industry (dentists, therapists, clinics, healthcare and auto dealerships) spent about $3,330 together and brought in 3 conversions. That's about $1,110 each. The clicks cost $21 to $33 each, and there just weren't enough people searching.",
      },
      {
        type: "p",
        text: "Industry niches still work. Just not on Google. They work on Facebook, where you can talk to dentists without waiting for dentists to search. On Google, go after the problem people actually type: \"corporate tax return\", \"behind on taxes\", \"non-resident tax return\", \"day trader taxes\".",
      },
      {
        type: "h2",
        text: "Keywords: be very particular",
      },
      {
        type: "p",
        text: "Google Ads still works, but you have to be very particular about the keywords. Everyone's bidding on the same broad terms, and Google is happy to spend your budget on searches that will never become clients.",
      },
      {
        type: "h3",
        text: "What keywords cost",
      },
      {
        type: "p",
        text: "Here's what some common keywords cost per click in the US, according to Google's Keyword Planner:",
      },
      {
        type: "table",
        head: [
          "Keyword (US)",
          "Monthly searches",
          "Average cost per click (CAD)",
        ],
        rows: [
          [
            "tax preparation near me",
            "135,000",
            "$13",
          ],
          [
            "cpa near me",
            "90,500",
            "$16",
          ],
          [
            "accountant near me",
            "40,500",
            "$18",
          ],
          [
            "tax accountant",
            "12,100",
            "$24",
          ],
          [
            "unfiled tax returns",
            "480",
            "$31",
          ],
          [
            "bookkeeping services",
            "18,100",
            "$62",
          ],
          [
            "small business accountant",
            "6,600",
            "$86",
          ],
          [
            "back taxes help",
            "1,600",
            "$105",
          ],
          [
            "tax planning services",
            "2,400",
            "$121",
          ],
        ],
      },
      {
        type: "p",
        text: "Source: Google Keyword Planner, US searches, December 2025 to November 2026, reported in Canadian dollars. Notice the pattern. \"Near me\" terms are cheap because most of those people want a quick personal return. Business terms like \"small business accountant\" and \"bookkeeping services\" are expensive because software companies and national firms bid on them too.",
      },
      {
        type: "p",
        text: "Your local numbers will be lower. In the firms we manage, \"tax accountant [city]\" type keywords cost about $3 to $6 a click. That's why a well-built local campaign can get conversions for $50 to $80 while a national one pays $100 a click.",
      },
      {
        type: "h3",
        text: "Match types and AI Max",
      },
      {
        type: "p",
        text: "Use exact and phrase match for your core keywords. Broad match and Google's newer AI Max feature let Google decide what your keyword \"means\", and it can be creative. Here are real searches that triggered one tax firm's ads over the past year:",
      },
      {
        type: "table",
        head: [
          "What someone searched",
          "What it cost",
        ],
        rows: [
          [
            "\"taxi kanata ontario\"",
            "$59.83 for one click",
          ],
          [
            "\"where to do your taxes for free\"",
            "$44.06 for one click",
          ],
          [
            "Other firms' names, from H&R Block to local competitors",
            "Over $700 across the year",
          ],
          [
            "Tax software names",
            "$23.16 for one click",
          ],
          [
            "\"t2 tax form\" (do-it-yourselfers)",
            "$66.89 for one click",
          ],
        ],
      },
      {
        type: "p",
        text: "Almost none of those were going to hire this firm. A few people searching for other firms do convert, but most were looking for that firm, not you. That's why you check your search terms report every week and add negative keywords. We go much deeper on this, including the payroll keyword trap, in [PPC for accountants: why broad keywords eat your budget](/blog/ppc-for-accountants).",
      },
      {
        type: "h3",
        text: "A starter negative keyword list",
      },
      {
        type: "list",
        items: [
          "Free, cheap, DIY, \"how to\", form, template, software, app",
          "Jobs, salary, careers, course, certification, exam, degree",
          "Competitor and big-brand names you don't want to pay for",
          "Government searches, like \"IRS phone number\" or \"CRA login\"",
          "Services you don't offer, like payroll if you don't do payroll",
        ],
      },
      {
        type: "h2",
        text: "How to structure your campaigns",
      },
      {
        type: "p",
        text: "Keep it simple. One campaign per service, so each one has its own budget and you can see what each service costs. Inside each campaign, group keywords by how people search.",
      },
      {
        type: "list",
        items: [
          "Campaign: Corporate tax. Ad groups: corporate tax return, corporate tax accountant, T2 or 1120 filing.",
          "Campaign: Back taxes. Ad groups: unfiled returns, behind on taxes, tax notices.",
          "Campaign: Local. Ad groups: accountant [city], tax accountant [city], CPA near me.",
        ],
      },
      {
        type: "h3",
        text: "Location",
      },
      {
        type: "p",
        text: "Target where your clients actually are. City size changes the plan. In a major city like Toronto, New York or Chicago, general \"accountant [city]\" terms can eat a small budget in days, so lead with specific services. In a mid-size or small city, local keywords are often the cheapest conversions you'll get. One firm's \"accountant\" campaign in a mid-size city cost $2.93 a click and $50 per conversion, the lowest in our data.",
      },
      {
        type: "p",
        text: "For services that aren't location-bound, like non-resident tax or active traders, target the whole state or province. One firm's active trader campaign ran province-wide and brought in 146 conversions at $86 each.",
      },
      {
        type: "h3",
        text: "Bidding",
      },
      {
        type: "p",
        text: "Start with Maximize Clicks and a maximum cost per click, so you control what you pay while you learn what works. Once a campaign gets a steady flow of real conversions (calls and forms you'd actually want, around 30 a month), test Maximize Conversions. Switch too early, or with bad conversion tracking, and Google will chase cheap conversions that don't matter.",
      },
      {
        type: "p",
        text: "In one firm's account, an older campaign on Maximize Conversions with generic corporate tax keywords cost $671 per conversion. The rebuilt campaigns, with tighter keywords and capped bids, cost $71 to $77. That wasn't only the bidding, but it shows what happens when Google is left to decide on its own.",
      },
      {
        type: "h2",
        text: "Writing ads that get the right clicks",
      },
      {
        type: "p",
        text: "Your ad has two jobs: get the right people to click, and put off the wrong people. A click from someone who wants a free return costs the same as one from a business owner who's three years behind.",
      },
      {
        type: "list",
        items: [
          "Put the service and location in the headline: \"Corporate Tax Accountant in Ottawa\".",
          "Name the problem in their words: \"Behind on Your Business Taxes?\"",
          "Filter with specifics: \"For incorporated businesses\", \"Flat-fee catch-up filing\".",
          "Add proof: reviews, years in business, credentials.",
          "Use assets: a call asset with your number, sitelinks to each service, callouts like \"Same-week appointments\".",
        ],
      },
      {
        type: "p",
        text: "Avoid promises like \"guaranteed refund\" or \"we'll make your tax debt disappear\". Google restricts some financial claims, and so do your professional rules.",
      },
      {
        type: "h2",
        text: "Conversion tracking: the part almost everyone gets wrong",
      },
      {
        type: "p",
        text: "When I audit accounting firm accounts, this is the most common problem. Google can only optimize for what you tell it is a conversion. If you count the wrong things, Google gets very good at finding the wrong things.",
      },
      {
        type: "p",
        text: "Here's what we found in two of the accounts:",
      },
      {
        type: "list",
        items: [
          "About two thirds of all conversions were phone calls. In one account, 136 of 183. In the other, 109 of 187. If you only track forms, you're missing most of your results.",
          "One account was counting \"get directions\" clicks as conversions. 28 of them. Someone tapping for directions isn't a lead.",
          "The same account was still counting button clicks set up by a previous agency. A click on a \"submit\" button isn't a submitted form.",
          "Google's \"all conversions\" column showed 1,601 in one account, compared with 187 real ones. If someone shows you the big number, ask what's in it.",
        ],
      },
      {
        type: "h3",
        text: "What to track",
      },
      {
        type: "checklist",
        items: [
          "Phone calls from ads, with a minimum call length (60 seconds is a good start).",
          "Calls from your website, using a Google forwarding number or call tracking.",
          "Form submissions, counted on the thank-you page or by your CRM, not on button clicks.",
          "Booked consultations, if you use an online calendar.",
          "Remove or set to \"secondary\" anything that isn't a real lead: directions, page views, button clicks.",
        ],
      },
      {
        type: "p",
        text: "Then go one step further and send signed clients back to Google. With offline conversion imports, your CRM tells Google which leads actually became clients, so it can find more like them. It's the single biggest upgrade for most firms, because leads to clients doesn't paint the full picture otherwise.",
      },
      {
        type: "h2",
        text: "Landing pages",
      },
      {
        type: "p",
        text: "Don't send ads to your home page. Send each campaign to a page about that one service, so the person who searched \"corporate tax accountant\" lands on a page about corporate tax.",
      },
      {
        type: "checklist",
        items: [
          "The headline matches the ad.",
          "Your phone number is at the top and tap-to-call on mobile. Most of these leads will call.",
          "A short form: name, email, phone and one or two questions about what they need.",
          "Proof: reviews, credentials, the types of clients you work with.",
          "What happens next: \"We'll call you within one business day\" or a booking calendar.",
          "Fast on mobile. Most searches for local accountants happen on phones.",
        ],
      },
      {
        type: "h2",
        text: "How much should you spend?",
      },
      {
        type: "p",
        text: "Start with the math, not a round number. If your local clicks cost about $6 and around 1 in 15 clicks becomes a call or form, that's about $90 per lead. If 1 in 4 leads becomes a client, you're paying about $360 per client. For a corporate tax client worth $2,000 a year, that's a great deal. For a $250 personal return, it isn't.",
      },
      {
        type: "p",
        text: "Then make sure the budget is enough to actually show up. Google reports \"impression share\", which is how often your ads showed when they could have. Across the campaigns in our data, most showed for only 15% to 35% of eligible searches. They lost 20% to 48% of searches to budget and another 32% to 52% to rank (bids and ad quality).",
      },
      {
        type: "p",
        text: "The fix isn't always more money. Often it's fewer campaigns. Five campaigns sharing $1,500 a month will all run out of budget by lunchtime. Two campaigns with $750 each have a real chance. As a rough guide:",
      },
      {
        type: "table",
        head: [
          "Situation",
          "Starting budget",
        ],
        rows: [
          [
            "Small city, local keywords plus one or two services",
            "About $750 to $1,000 a month",
          ],
          [
            "Major city or competitive services",
            "About $1,500 to $3,000 a month",
          ],
          [
            "State- or province-wide niche services",
            "About $1,000 to $2,000 a month",
          ],
        ],
      },
      {
        type: "p",
        text: "Give a new campaign at least 60 to 90 days, and judge it on cost per signed client, not cost per click.",
      },
      {
        type: "h2",
        text: "The phone has to get answered",
      },
      {
        type: "p",
        text: "Since most of your Google leads will be phone calls, the cheapest way to improve your results is to answer them. A missed call from an ad is a click you paid for that went to your competitor. If you can't answer during busy season, use an answering service or call back within minutes. And track how many calls you missed.",
      },
      {
        type: "p",
        text: "The same goes for forms. Call them within the hour. Someone searching for an accountant is usually calling two or three firms the same day.",
      },
      {
        type: "h2",
        text: "What to check every week",
      },
      {
        type: "checklist",
        items: [
          "Search terms: add negatives for anything irrelevant.",
          "Spend by campaign: is anything spending without conversions?",
          "Cost per conversion by campaign, compared with last week.",
          "Impression share lost to budget and rank.",
          "Calls: were they answered, and were they real leads?",
          "Any new conversions that look wrong (a sudden spike usually means broken tracking).",
        ],
      },
      {
        type: "p",
        text: "And once a month, match your Google leads to signed clients in your CRM. That's the number that tells you if it's working.",
      },
      {
        type: "h2",
        text: "Common mistakes",
      },
      {
        type: "olist",
        items: [
          [
            "Advertising everything.",
            "Lead with your most valuable services, not your full service list.",
          ],
          [
            "Running industry campaigns on Google.",
            "In our data they cost over 10x more per conversion than service campaigns.",
          ],
          [
            "Letting broad match and AI Max run unchecked.",
            "Check search terms every week.",
          ],
          [
            "Counting fake conversions.",
            "Directions, button clicks and page views aren't leads.",
          ],
          [
            "Spreading the budget too thin.",
            "Fewer campaigns with enough budget beat many starved ones.",
          ],
          [
            "Judging on cost per click.",
            "Judge on cost per signed client.",
          ],
          [
            "Missing calls.",
            "Most of your leads will be phone calls.",
          ],
        ],
      },
      {
        type: "h2",
        text: "Benchmarks from our accounts",
      },
      {
        type: "table",
        head: [
          "Metric",
          "What we saw",
        ],
        rows: [
          [
            "Click-through rate",
            "4% to 6% for most firms",
          ],
          [
            "Cost per click",
            "$5 to $11 on average, $2 to $3 for some local terms",
          ],
          [
            "Cost per conversion",
            "$50 to $185 for service campaigns",
          ],
          [
            "Share of conversions that were calls",
            "About two thirds",
          ],
          [
            "Corporate tax client value (Google, one firm)",
            "About $2,000 in fees",
          ],
        ],
      },
      {
        type: "p",
        text: "Canadian dollars, December 2025 to November 2026. Your numbers will vary with your city, services and follow-up.",
      },
      {
        type: "h2",
        text: "Your 30-day plan",
      },
      {
        type: "checklist",
        items: [
          "Pick one or two high-value services to lead with.",
          "Build one campaign per service with exact and phrase match keywords.",
          "Add a starter negative keyword list.",
          "Set up call tracking and form tracking, and remove fake conversions.",
          "Build a landing page for each service.",
          "Start on Maximize Clicks with a cost-per-click cap.",
          "Check search terms twice a week for the first month.",
          "Answer every call, and call every form within the hour.",
          "At day 30, match leads to clients in your CRM and adjust.",
        ],
      },
      {
        type: "faq",
        items: [
          [
            "Is Google Ads worth it for accountants?",
            "Usually, yes, if you advertise high-value services. Across six firms we manage, calls and form fills cost about $99 each, and a single corporate tax client was worth about $2,000 in fees.",
          ],
          [
            "How much does Google Ads cost for an accounting firm?",
            "Most firms start between $750 and $3,000 a month in ad spend, depending on city size and services. Local clicks often cost $3 to $10, while terms like \"small business accountant\" can cost over $80.",
          ],
          [
            "What keywords should accountants bid on?",
            "Specific services and situations, like corporate tax return, unfiled tax returns or non-resident tax, plus local terms like tax accountant in your city. Avoid broad and do-it-yourself terms.",
          ],
          [
            "Should accountants use Google Ads or Facebook ads?",
            "Google captures people already searching, so it's usually the place to start. Facebook works well for urgent problems and industry niches that people don't search for.",
          ],
          [
            "How long does Google Ads take to work for an accounting firm?",
            "You can get calls in the first week, but give a campaign 60 to 90 days to learn and to see which leads become clients.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Want a second opinion on your Google Ads?",
        text: "We'll look at your keywords, tracking and budget and show you where the money is going. Book a call and I'll walk you through it.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "facebook-ads-for-accountants",
    tag: "Facebook Ads",
    title: "Facebook Ads for Accountants: The Complete Guide (With Real Data)",
    date: "December 4, 2026",
    excerpt: "Everything we've learned running Facebook and Instagram ads for accounting, tax and bookkeeping firms, backed by real numbers: close to $100,000 in ad spend and 3,394 leads from one firm alone.",
    metaTitle: "Facebook Ads for Accountants: The Complete Guide",
    metaDescription: "How accounting firms get clients from Facebook ads: what to sell, Meta's financial ad rules, setup, creative, follow-up and real cost-per-lead data.",
    image: "/blog-facebook-ads-for-accountants.webp",
    imageAlt: "Facebook ads for accountants: the complete guide",
    summary: [
      "Facebook ads work for accounting firms when you sell an urgent problem, like unfiled returns or a tax notice. In our data, urgent angles cost $13 to $30 a lead while tax-savings angles cost $48 to $111.",
      "If your ads count as financial services, Meta's Special Ad Category limits your targeting, so the creative has to do the targeting. Keep promises and personal-situation language out of your copy.",
      "Judge the ads by cost per signed client, not cost per lead. In one firm's CRM, half the leads never moved past \"New Lead\".",
    ],
    content: [
      {
        type: "p",
        text: "Facebook ads work for accounting firms when three things line up: the ad sells an urgent problem the business owner already has, it follows Meta's rules for financial services ads, and someone calls the lead back within minutes. Get those right and Facebook and Instagram can bring in signed clients every month. Miss one and you either burn the budget or end up with your ads rejected.",
      },
      {
        type: "p",
        text: "This guide isn't theory. I pulled the numbers straight from the ad accounts and CRMs of the accounting firms we run ads for, so you can see what actually happened: what it cost, which ads worked, which ones flopped, and how many leads turned into clients. Where a number comes from our own accounts, I'll say so. And I've kept the firms anonymous.",
      },
      {
        type: "h2",
        text: "Do Facebook ads work for accounting firms?",
      },
      {
        type: "p",
        text: "Yes, but not the way most firms run them. Here's the clearest example I have. One Canadian tax and bookkeeping firm we work with has run Meta lead ads since 2024. These are the account totals.",
      },
      {
        type: "table",
        head: [
          "Metric",
          "Result",
        ],
        rows: [
          [
            "Ad spend",
            "$97,746 CAD",
          ],
          [
            "Impressions",
            "5.2 million",
          ],
          [
            "Leads",
            "3,394",
          ],
          [
            "Average cost per lead",
            "$28.80",
          ],
          [
            "Return on ad spend (first engagement only)",
            "About 3.5x",
          ],
        ],
      },
      {
        type: "p",
        text: "Source: the firm's Meta Ads account and GoHighLevel CRM, 2024 to December 2026. Figures are in Canadian dollars. Client values are what the firm recorded for the first engagement, so they don't include repeat years. And the CRM only counts clients it could trace back to an ad, so the real number is likely higher.",
      },
      {
        type: "p",
        text: "So a very simple way to read that: every dollar they put into Facebook ads came back about three and a half times in first-engagement fees alone. That's a good trade, and it gets better every year a client stays.",
      },
      {
        type: "p",
        text: "Now, the part nobody shows you: plenty of their campaigns lost money. Some ad angles cost five to eight times more per lead than others. The rest of this guide is about the difference.",
      },
      {
        type: "h2",
        text: "Facebook vs. Google: when each one fits",
      },
      {
        type: "p",
        text: "Google captures demand. Someone types \"tax accountant near me\" and you show up. Facebook creates demand. Nobody opens Instagram looking for an accountant, so your ad has to interrupt them and make them think, \"Wait, that's me.\"",
      },
      {
        type: "table",
        head: [
          "",
          "Facebook and Instagram ads",
          "Google Search ads",
        ],
        rows: [
          [
            "How people find you",
            "Your ad interrupts their scroll",
            "They search for you",
          ],
          [
            "Best for",
            "Urgent problems people put off: unfiled returns, tax notices, messy books",
            "People ready to hire now: \"CPA near me\", specific services",
          ],
          [
            "Targeting",
            "Mostly done by the ad itself",
            "Done by keywords",
          ],
          [
            "Cost per lead in our accounts",
            "Often $15 to $40 CAD for urgent offers",
            "Higher per lead, but higher intent",
          ],
          [
            "Biggest risk",
            "Cheap leads that never pick up the phone",
            "Broad keywords that eat the budget",
          ],
        ],
      },
      {
        type: "p",
        text: "The reason this is important is because almost every Facebook mistake I see comes from treating it like Google. Running a \"we do taxes\" ad on Facebook is like putting a billboard on the highway that just says \"Accountant\". In my experience, most firms end up wanting both: Google for people already searching, and Facebook for the much bigger group that knows they have a problem but hasn't started looking.",
      },
      {
        type: "h2",
        text: "What to sell on Facebook",
      },
      {
        type: "image",
        src: "/blog-facebook-ads-cost-per-lead-by-angle.webp",
        alt: "Bar chart of cost per lead by ad angle for one firm: behind on taxes $13, no matter what $20, ignoring a tax notice $23, too many CRA notices $30, overpaying in taxes $48, pay less in taxes $93, six-figure earners $111",
        width: 800,
        height: 960,
      },
      {
        type: "p",
        text: "This is the single biggest lever, and most firms get it wrong. On Facebook, urgent problems sell. Nice-to-haves don't.",
      },
      {
        type: "p",
        text: "The chart shows cost per lead for different ad angles at the same firm. Ads about being behind on filing or dealing with a tax notice cost $13 to $30 per lead. Ads about paying less tax cost $48 to $93. And an ad aimed at six-figure earners cost $111 per lead.",
      },
      {
        type: "p",
        text: "That surprises firm owners, because tax planning is the higher-value service. But think about it from the scroller's side. \"You might be overpaying\" is a maybe. \"You have five years of unfiled returns and the CRA (or IRS) is starting to notice\" is a problem keeping them up at night.",
      },
      {
        type: "p",
        text: "The services that tend to work best on Facebook:",
      },
      {
        type: "list",
        items: [
          "Back tax filing and catch-up for people who are behind on their returns.",
          "IRS or CRA notice response for people who got a letter and don't know what to do.",
          "Catch-up bookkeeping for owners whose books are months or years behind.",
          "Switching accountants for owners frustrated with slow responses or surprise bills.",
          "Niche offers for a specific industry, like tax and accounting for day traders or contractors.",
        ],
      },
      {
        type: "p",
        text: "Tax planning and advisory can still work, but they usually need more education first: a guide, a video or a webinar before the consultation. Lead with the urgent problem, then grow the relationship.",
      },
      {
        type: "p",
        text: "And you don't need to advertise everything you do. Pick one problem, one type of client and one clear next step.",
      },
      {
        type: "h2",
        text: "Meta's rules for financial services ads",
      },
      {
        type: "p",
        text: "This section can save your ad account, so don't skip it.",
      },
      {
        type: "h3",
        text: "The Special Ad Category for financial products and services",
      },
      {
        type: "p",
        text: "In January 2025, Meta replaced its old Credit category with a broader one called financial products and services. It's required for financial services campaigns from advertisers based in the US or showing ads to people in the US. Meta's ad standards also say advertisers targeting Canada and parts of Europe must self-identify as the requirement rolls out there.",
      },
      {
        type: "p",
        text: "Meta's examples are credit, insurance, bank accounts, investment services and payment services. Tax and bookkeeping services aren't on that list, but Meta reviews and classifies ads itself, and an ad that talks about taxes, debt or money can get flagged. In our accounts, we turn the category on for US campaigns and for any campaign that touches money problems, so it doesn't get rejected later.",
      },
      {
        type: "p",
        text: "When the category is on, your targeting is limited:",
      },
      {
        type: "list",
        items: [
          "No lookalike audiences or saved audiences.",
          "Age is fixed at 18 to 65+, and all genders must be included.",
          "No ZIP or postal code targeting. Locations must cover at least a 15-mile (25 km) radius.",
          "Fewer detailed targeting options, and some customer lists can't be used.",
        ],
      },
      {
        type: "p",
        text: "Meta updates these rules often, so check the current version in Ads Manager when you set up the campaign. The lesson doesn't change, though: you can't rely on narrow targeting to find the right people. Your ad has to do that job.",
      },
      {
        type: "h3",
        text: "Copy that gets ads rejected or accounts restricted",
      },
      {
        type: "p",
        text: "Meta doesn't allow ads that assert or imply things about a person's financial situation, and it pushes back hard on promises. I've seen a firm's ad account restricted over an ad that implied a guarantee. Here's the practical version:",
      },
      {
        type: "table",
        head: [
          "Risky",
          "Safer",
        ],
        rows: [
          [
            "\"Are you drowning in tax debt?\"",
            "\"Most owners we help are 2 to 4 years behind on filing.\"",
          ],
          [
            "\"We'll make your tax problems disappear.\"",
            "\"Here's what the first 7 days of catching up look like.\"",
          ],
          [
            "\"Guaranteed refund\" or \"guaranteed results\"",
            "\"Flat-rate catch-up filing. No surprise hourly bills.\"",
          ],
          [
            "\"Get the IRS off your back.\"",
            "\"Got a letter from the IRS or CRA? Here's what to do next.\"",
          ],
        ],
      },
      {
        type: "p",
        text: "Full transparency: some of our best-performing ads opened with a direct question like \"Years behind on your business taxes?\" They ran and they worked. But that phrasing sits in a gray area, and Meta can reject it at any time. If you use it, keep a safer version ready to swap in.",
      },
      {
        type: "h3",
        text: "Your professional advertising rules still apply",
      },
      {
        type: "p",
        text: "Your ads are advertising under your professional rules too. In the US, that means IRS Circular 230 and your state board of accountancy. In Canada, it's your provincial CPA body. So no promised outcomes, no titles or credentials you don't hold, and no claims about other firms.",
      },
      {
        type: "h2",
        text: "How to set up the campaign",
      },
      {
        type: "p",
        text: "Here's the setup we use as a starting point for most accounting firms. It's simple on purpose.",
      },
      {
        type: "olist",
        items: [
          [
            "Objective: Leads.",
            "Not Traffic, not Awareness. In one account, traffic campaigns got clicks for 13 to 45 cents each and produced zero leads. Awareness campaigns reached people for about a dollar per thousand views, with almost no clicks. Cheap, and useless for signing clients.",
          ],
          [
            "Declare the Special Ad Category",
            "if it applies to you, before you build anything. It changes which targeting options you'll see.",
          ],
          [
            "Lead form: start with Meta's instant form.",
            "In our accounts, instant forms usually bring in more leads at a lower cost than sending people to a website. Use the \"higher intent\" form type, which adds a review screen before people submit, and add 2 or 3 qualifying questions.",
          ],
          [
            "One campaign, one or two ad sets.",
            "Small budgets don't need ten ad sets. Fewer ad sets give Meta more data to learn from.",
          ],
          [
            "Broad targeting",
            "in your service area. Let the ads do the targeting (more on that below).",
          ],
          [
            "Automatic placements.",
            "Let Meta show ads on Facebook, Instagram, Reels and Stories, and make sure your creative has vertical versions.",
          ],
          [
            "3 to 6 genuinely different ads to start.",
            "Different angles, not five versions of the same image.",
          ],
          [
            "Connect the form to your CRM",
            "so leads land in your pipeline instantly and trigger a text and email.",
          ],
        ],
      },
      {
        type: "h3",
        text: "Instant form or landing page?",
      },
      {
        type: "p",
        text: "Instant forms are faster and cheaper per lead because people never leave Facebook. The trade-off is quality: it's easy to submit a form with pre-filled details without really thinking. Landing pages bring fewer leads, but people who make it through a page and a short survey are usually more serious.",
      },
      {
        type: "p",
        text: "For a comparison, a US fractional CFO firm we worked with sent ads to a website form under the Special Ad Category. They paid $136 USD per lead, with a cost of $120 per thousand impressions. A Canadian firm running an overdue-filing instant form with the category turned on paid $26 CAD per lead. Different offers and markets, so it's not an apples-to-apples test, but it shows the range.",
      },
      {
        type: "p",
        text: "My recommendation: start with an instant form that has qualifying questions, and make the follow-up fast. If lead quality becomes the problem, test a landing page with a survey. We go through every option in [how to improve Facebook lead quality](/blog/improve-facebook-lead-quality).",
      },
      {
        type: "h3",
        text: "Questions to put on the form",
      },
      {
        type: "p",
        text: "Keep it to 2 or 3 questions, written in plain language, with one that screens out people you can't help:",
      },
      {
        type: "list",
        items: [
          "\"Roughly how many years are unfiled? No judgment.\" Options: 1, 2 to 3, 4 or more, and \"I'm not sure, that's fine\".",
          "\"Is this for a business or personal return?\"",
          "\"What's your business's yearly revenue?\" Use ranges, so you can prioritize who to call first.",
          "\"What's the best time to reach you?\"",
        ],
      },
      {
        type: "h2",
        text: "Targeting: let the ad do the work",
      },
      {
        type: "p",
        text: "A lot of firms spend hours building the perfect interest audience: business owners, small business, QuickBooks, entrepreneurship. Then they wonder why it doesn't work.",
      },
      {
        type: "p",
        text: "Our data shows why. When one firm targeted \"six-figure earners\" and specific industries, it paid $63 to $72 per thousand impressions. Broad campaigns for the same firm in 2025 and 2026 paid $12 to $27. Narrow audiences cost more to reach, and the people in them didn't convert better.",
      },
      {
        type: "p",
        text: "Here's what works better. Go broad, and write ads for a specific person. An ad about catching up on three years of unfiled returns finds people with that problem. An ad about messy books for contractors finds contractors. Meta's system learns who responds and goes after more people like them.",
      },
      {
        type: "p",
        text: "If you aren't under the Special Ad Category and want to test interests, run them against a broad ad set at the same budget for about two weeks and let the numbers decide.",
      },
      {
        type: "h2",
        text: "Creative: what actually works",
      },
      {
        type: "p",
        text: "Since 2025, Meta's ad system has leaned even harder on the ad itself to decide who sees it. Meta's own guidance is to give it a range of genuinely different ads, not small variations of one, so it can match the right ad to the right person. Creative is targeting now.",
      },
      {
        type: "p",
        text: "And creative makes a huge difference. In one campaign for the same firm, with the same audience and the same offer, one ad cost $20 per lead and another cost $113. Different hook, nearly six times the cost. That's why you never judge an offer on one ad.",
      },
      {
        type: "h3",
        text: "Hooks that work for accounting firms",
      },
      {
        type: "p",
        text: "The best hooks name the problem in the first line, the way the client would say it to a friend. These are drawn from ads that worked in our accounts and from over 200 sales calls with people who were behind on their taxes:",
      },
      {
        type: "list",
        items: [
          "\"Years behind on your taxes? Here's how catching up actually works.\"",
          "\"The IRS (or CRA) doesn't always call first.\"",
          "\"Got a tax letter you haven't opened yet?\"",
          "\"Most owners we help are 2 to 4 years behind. No lecture.\"",
          "\"Flat-rate catch-up filing. No surprise hourly bills.\"",
          "\"Your books are a mess and tax season is coming. Here's the fix.\"",
        ],
      },
      {
        type: "p",
        text: "From those sales calls, the feelings that came up most were shame, dread and avoidance. The most common fears were being judged, \"is it too late\", \"will you contact the IRS or CRA\" and cost. Good ads answer those fast.",
      },
      {
        type: "h3",
        text: "Formats to test",
      },
      {
        type: "list",
        items: [
          "A partner or accountant talking to their phone camera for 20 to 40 seconds. People don't trust companies, people trust people.",
          "A simple image with one clear line of text, like a sealed tax envelope or a shoebox of receipts.",
          "A plain text-style post that looks like a normal update, not an ad.",
          "A short before-and-after client story, with the client's permission and no promised outcomes.",
        ],
      },
      {
        type: "p",
        text: "Glossy stock photos and over-polished AI graphics tend to get scrolled past. Accounting is a high-trust vertical, and ads that look real do better.",
      },
      {
        type: "h3",
        text: "A simple ad copy formula",
      },
      {
        type: "olist",
        items: [
          [
            "Hook:",
            "name the problem in one line.",
          ],
          [
            "Remove the shame:",
            "\"You're not the only one, and it's fixable.\"",
          ],
          [
            "Explain what happens:",
            "\"We pull your records, file what's missing and set up a plan.\"",
          ],
          [
            "Remove the cost fear:",
            "flat rate, payment plan or a clear first step.",
          ],
          [
            "One call to action:",
            "\"Book a call\" or \"See if we can help\".",
          ],
        ],
      },
      {
        type: "p",
        text: "Here's a real example that worked for one firm, with details changed slightly: \"Years behind on your business taxes? The CRA doesn't always call first. Unfiled returns show up through tax slips, sales tax filings and third-party data long before you hear from them. We step in before that turns into action: account reviews, transcript pulls, catch-up filing and a complete records update. Flat-rate, no surprise hourly bills. Book your consultation today.\" For US firms, swap in the IRS, 1099s and W-2s.",
      },
      {
        type: "h2",
        text: "Follow-up: where most of the money is lost",
      },
      {
        type: "p",
        text: "Here's the stat that should worry every firm owner. In that same firm's CRM, 1,475 of 2,907 leads, about half, never moved past the \"New Lead\" stage. Some of that is the CRM not being updated. But a lot of it is leads that never got a real conversation.",
      },
      {
        type: "p",
        text: "Leads from Facebook go cold fast. People often fill out a form for two or three firms the same day, and the first one to call usually wins. So the follow-up matters as much as the ad.",
      },
      {
        type: "checklist",
        items: [
          "Text within 5 minutes of the form coming in, even after hours.",
          "Call within the hour during business hours. Have one person own this, not \"the partners\".",
          "Follow up on days 1, 2, 4 and 7, with each message answering one worry: cost, being judged, how long it takes.",
          "Give an easy next step, like \"reply with a number\" or a booking link.",
          "Send a short video from the accountant before booked calls to cut down on no-shows.",
          "Move every lead to the right stage in your CRM, so you can see what's working.",
        ],
      },
      {
        type: "p",
        text: "If you're using GoHighLevel or a similar CRM, set this up as an automation before you spend a dollar on ads. It's the difference between a campaign that loses money and one that pays for itself.",
      },
      {
        type: "h2",
        text: "Tracking: measure signed clients, not leads",
      },
      {
        type: "p",
        text: "Leads are a vanity metric. A $15 lead that never picks up the phone is more expensive than a $60 lead that signs. These are the numbers to watch every week:",
      },
      {
        type: "table",
        head: [
          "Metric",
          "What it tells you",
          "Where to find it",
        ],
        rows: [
          [
            "Cost per lead",
            "Whether the ad is getting attention",
            "Meta Ads Manager",
          ],
          [
            "Contact rate",
            "Whether your follow-up is reaching people",
            "Your CRM",
          ],
          [
            "Booked consultations",
            "Whether leads are serious",
            "Your calendar or CRM",
          ],
          [
            "Cost per signed client",
            "Whether the ads are profitable",
            "Ad spend divided by new clients",
          ],
          [
            "Value per client",
            "Whether you're attracting the right clients",
            "Your billing",
          ],
        ],
      },
      {
        type: "h3",
        text: "Teach Meta what a good lead looks like",
      },
      {
        type: "p",
        text: "By default, Meta looks for more people who fill out forms. Not clients, just form-fillers. You can fix that with Meta's Conversion Leads performance goal: your CRM sends updates back to Meta, like \"qualified\" or \"signed\", and Meta looks for more people like the ones who actually became clients. It only works with instant forms, and it works best when the stage you optimize for converts somewhere between 1% and 40% of leads.",
      },
      {
        type: "p",
        text: "In an A/B test of more than 1,000 advertisers using this setup, reported by Make, one of Meta's integration partners, cost per quality lead came in 21% lower than with the standard Leads goal. But be ready for what the numbers look like. When one of our firms optimized for qualified leads, raw leads cost $17 each, but qualified leads cost $109. That's the real number. It was just hidden before.",
      },
      {
        type: "p",
        text: "Ask every new client how they found you, too. Some people see your ad, search your name on Google and call. The ad gets no credit in Ads Manager, but it did the work.",
      },
      {
        type: "h2",
        text: "Budget: how much to spend",
      },
      {
        type: "p",
        text: "Work backward from what a client is worth. So a very simple example: let's say a new business client is worth $3,000 a year and stays about three years. That's $9,000. I'd want the cost to sign that client to stay under about a third of that, so $3,000. If one in three consultations becomes a client, you can afford up to $1,000 per consultation.",
      },
      {
        type: "p",
        text: "Now, of course, your real cost is higher than what Ads Manager shows. Your team's time, the follow-up and the tools all add to it. Plan for real costs to run well above what the platform reports.",
      },
      {
        type: "p",
        text: "For a minimum, most firms need at least $1,500 a month in ad spend to get enough leads for Meta to learn and for you to judge results. Less than that and you're guessing. Give a new campaign 4 to 6 weeks before deciding whether it works.",
      },
      {
        type: "table",
        head: [
          "Benchmark from our accounts (CAD)",
          "Typical range",
        ],
        rows: [
          [
            "Cost per 1,000 impressions, broad",
            "$12 to $30",
          ],
          [
            "Click-through rate",
            "1% to 2.4%",
          ],
          [
            "Cost per lead, urgent offers",
            "$15 to $40",
          ],
          [
            "Cost per lead, savings or planning offers",
            "$48 to $111",
          ],
        ],
      },
      {
        type: "p",
        text: "These are from our own accounts, mostly Canadian campaigns. US costs are often higher. Your numbers will depend on your market, offer and follow-up.",
      },
      {
        type: "h2",
        text: "Scaling and creative fatigue",
      },
      {
        type: "p",
        text: "Once something works, don't just keep raising the budget forever. There are three ways to scale:",
      },
      {
        type: "olist",
        items: [
          [
            "Vertical:",
            "raise the budget on what's working, in steps, until the same people start seeing your ad too often and cost per lead climbs.",
          ],
          [
            "Horizontal:",
            "add new angles that speak to a different reason to call, like switching accountants or a tax notice.",
          ],
          [
            "Diagonal:",
            "take a winning message and put it in a new format: a video version of an image ad, or a founder-led version of a text ad.",
          ],
        ],
      },
      {
        type: "p",
        text: "Watch frequency, which is how many times the average person has seen your ad. When it climbs past 5 and cost per lead starts rising, it's time for new creative. Our biggest campaign ran at a frequency of about 4 across a full year, and it stayed healthy because new ads kept rotating in.",
      },
      {
        type: "h2",
        text: "Common mistakes",
      },
      {
        type: "list",
        items: [
          "Running Traffic or Awareness campaigns and expecting clients.",
          "Advertising the firm (\"full-service accounting\") instead of a specific problem.",
          "Leading with tax savings when an urgent problem would sell faster.",
          "Building narrow interest audiences instead of letting the ad target.",
          "Skipping the Special Ad Category when it applies, then getting rejected.",
          "Promising outcomes or implying someone's financial situation in the copy.",
          "Judging an offer on one ad.",
          "Letting leads sit for hours, or never moving them out of \"New Lead\".",
          "Measuring cost per lead instead of cost per signed client.",
        ],
      },
      {
        type: "h2",
        text: "Your 30-day launch checklist",
      },
      {
        type: "checklist",
        items: [
          "Pick one urgent problem and one type of client to start.",
          "Write a clear offer: what happens, what it costs or how pricing works, and the next step.",
          "Check whether the Special Ad Category applies, and check your professional advertising rules.",
          "Build an instant form with 2 or 3 qualifying questions.",
          "Connect the form to your CRM with an instant text, an email and a follow-up sequence.",
          "Assign one person to call every lead within the hour.",
          "Create 3 to 6 genuinely different ads, including at least one video of a real person.",
          "Launch one Leads campaign with broad targeting and automatic placements.",
          "Review cost per lead after week one and pause clear losers.",
          "After 30 days, look at booked consultations and signed clients, not just leads.",
        ],
      },
      {
        type: "faq",
        items: [
          [
            "Do Facebook ads work for accountants?",
            "Yes, when the ad leads with an urgent problem like unfiled returns or a tax notice, follows Meta's rules for financial services ads and the firm calls leads back quickly. For one firm we work with, Facebook ads returned about 3.5 times the ad spend in first-engagement fees alone.",
          ],
          [
            "How much do Facebook ads cost for an accounting firm?",
            "In our accounts, urgent offers like catch-up filing usually cost $15 to $40 CAD per lead, while tax-savings angles cost $48 to $111. Most firms need at least $1,500 a month in ad spend to get useful data.",
          ],
          [
            "Do accounting firms have to use Meta's Special Ad Category?",
            "It's required for financial products and services ads from advertisers based in or targeting the US, and Meta says it applies to Canada and parts of Europe as it rolls out. Tax and bookkeeping aren't on Meta's example list, but ads about money problems can get classified that way, so check your campaign settings.",
          ],
          [
            "Are instant forms or landing pages better for accountants?",
            "Instant forms usually bring more leads at a lower cost. Landing pages with a short survey bring fewer but often more serious leads. Start with an instant form that has qualifying questions, then test a landing page if lead quality is the problem.",
          ],
          [
            "Can I target business owners on Facebook?",
            "Only in a limited way, especially under the Special Ad Category. It usually works better to target broadly and let the ad's message speak to the business owners you want.",
          ],
          [
            "What should accounting firms advertise on Facebook?",
            "Urgent problems sell best: back tax filing, IRS or CRA notice response, catch-up bookkeeping and switching accountants. Tax planning can work too, but usually needs more education before the consultation.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Want Facebook ads that bring in clients, not just leads?",
        text: "We run Facebook and Instagram ads for accounting, tax and bookkeeping firms, with problem-led ads, lead screening and fast follow-up. Book a call and I'll show you what a campaign would look like for your firm.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "seo-for-accountants",
    tag: "SEO/AEO",
    title: "SEO for Accountants: The Complete Guide",
    date: "December 1, 2026",
    excerpt: "How accounting, tax and bookkeeping firms get found on Google and in AI search: keywords, local SEO, your website, content, backlinks and how to measure it, with real search data.",
    metaTitle: "SEO for Accountants: The Complete Guide",
    metaDescription: "How accounting firms get found on Google and AI search: keywords, local SEO and your Google Business Profile, website, content, backlinks and tracking.",
    image: "/blog-seo-for-accountants.webp",
    imageAlt: "SEO for accountants: the complete guide",
    summary: [
      "SEO for an accounting firm has two parts: local SEO (your Google Business Profile and the map results) and your website ranking for the services you sell. Most firms should start with local.",
      "Target services and situations people actually search, like \"tax accountant\" plus your city or \"unfiled tax returns\". Industry terms get almost no searches at the city level, though a few, like \"dental cpa\", have real national volume.",
      "Fewer people click on Google results than a year ago, especially when an AI Overview shows up. So SEO now means being the firm that Google, AI tools and people all trust: reviews, real expertise and mentions on other sites.",
    ],
    content: [
      {
        type: "p",
        text: "SEO is the slowest way to get clients and, once it works, the cheapest. You don't pay per click. But you also can't switch it on next week. So the firms that win at SEO are the ones that understand what actually moves the needle and stick with it.",
      },
      {
        type: "p",
        text: "This guide covers all of it: how search works for accounting firms right now, what to target, local SEO, your website, content, backlinks, AI search and how to measure results. We use Google Keyword Planner data throughout, and we link out to deeper guides on each piece. The focus is on firms in the US, with notes for Canada where the rules differ.",
      },
      {
        type: "h2",
        text: "Is SEO worth it for accounting firms?",
      },
      {
        type: "p",
        text: "Yes, if you're patient and you pick the right battles. People search for accountants constantly. In the US, \"cpa near me\" gets about 90,500 searches a month, \"tax preparation near me\" about 135,000, and \"accountant near me\" about 40,500, according to Google Keyword Planner. In Canada, \"accountant near me\" gets about 9,900.",
      },
      {
        type: "p",
        text: "And the clicks are valuable. When we look at what firms pay for the same searches on Google Ads, \"accountant near me\" averages about $18 CAD a click in the US, and \"small business accountant\" about $86. Every click you earn from SEO is one you didn't have to buy.",
      },
      {
        type: "p",
        text: "The catch is time. Expect 3 to 6 months before you see real movement in the local results, and 6 to 12 months for competitive website rankings. If you need clients next month, run ads while SEO builds. We compare the options in Facebook ads vs. Google Ads vs. SEO.",
      },
      {
        type: "h2",
        text: "How search has changed (and why it matters)",
      },
      {
        type: "p",
        text: "Google results look different than they did two years ago. For a lot of questions, an AI Overview now answers at the top, and fewer people scroll down to click.",
      },
      {
        type: "p",
        text: "A study by Seer Interactive tracked over 3,000 search terms across 42 organizations. For informational searches with an AI Overview, the share of people clicking an organic result fell 61% between mid-2024 and September 2025. Even on searches without an AI Overview, clicks fell 41%. People are getting answers from Google, ChatGPT and other AI tools without clicking.",
      },
      {
        type: "p",
        text: "There's a bright side in the same study. Brands cited inside the AI Overview got 35% more organic clicks than those that weren't. So the goal isn't just ranking anymore. It's being the source Google and AI tools trust enough to quote.",
      },
      {
        type: "p",
        text: "What does that mean for an accountant? Two things. First, local searches like \"tax accountant near me\" still send people straight to the map results and your Google Business Profile, so local SEO matters more than ever. Second, generic how-to articles (\"what is a T4\") get swallowed by AI answers. The content that still earns clicks is specific, experienced and local.",
      },
      {
        type: "h2",
        text: "The two halves of accounting SEO",
      },
      {
        type: "table",
        head: [
          "",
          "Local SEO",
          "Website SEO",
        ],
        rows: [
          [
            "Where you show up",
            "The map results and Google Maps",
            "The regular results below the map",
          ],
          [
            "What drives it",
            "Google Business Profile, reviews, distance, citations",
            "Service pages, content, backlinks, technical health",
          ],
          [
            "How fast it moves",
            "Weeks to a few months",
            "Several months to a year",
          ],
          [
            "Best for",
            "\"Near me\" and \"[service] in [city]\" searches",
            "Specific services, niches and questions",
          ],
        ],
      },
      {
        type: "p",
        text: "Most firms should start with local SEO. It moves faster, the searches are high intent, and your competition is a handful of firms nearby, not every accounting website in the country.",
      },
      {
        type: "h2",
        text: "Step 1: Pick the right keywords",
      },
      {
        type: "p",
        text: "Everything starts here. If you target the wrong searches, nothing else matters.",
      },
      {
        type: "p",
        text: "The pattern we see again and again: services and situations get searched, industries mostly don't. In our Keyword Planner research, terms like \"accountant for dentists\" or \"CPA for contractors\" get close to zero searches in most cities. Nationally, a few niches do have real volume, like \"dental cpa\" at about 720 searches a month in the US, which matters if you serve that niche remotely. But situation searches have real volume almost everywhere:",
      },
      {
        type: "table",
        head: [
          "Keyword (US)",
          "Monthly searches",
        ],
        rows: [
          [
            "tax accountant",
            "12,100",
          ],
          [
            "bookkeeping services",
            "18,100",
          ],
          [
            "small business accountant",
            "6,600",
          ],
          [
            "tax resolution services",
            "2,400",
          ],
          [
            "back taxes help",
            "1,600",
          ],
          [
            "cpa for small business",
            "1,300",
          ],
          [
            "real estate cpa",
            "1,000",
          ],
          [
            "unfiled tax returns",
            "480",
          ],
          [
            "crypto tax accountant",
            "210",
          ],
        ],
      },
      {
        type: "p",
        text: "Source: Google Keyword Planner, US, 12-month average. For Canadian firms, terms like \"T1134\" (about 1,600 searches a month) and \"section 85 rollover\" (about 880) show that very specific tax topics can be worth a page of their own.",
      },
      {
        type: "p",
        text: "Map each keyword to the page that should rank for it: local terms to your home page or location page, each service to its own service page, and questions to articles. We walk through the whole process in our guide to SEO keyword research for accountants.",
      },
      {
        type: "h2",
        text: "Step 2: Win local SEO and your Google Business Profile",
      },
      {
        type: "p",
        text: "Google says local results are based mainly on three things: relevance (how well your profile matches the search), distance (how far you are from the person searching) and prominence (how well known your firm is, including reviews, links and mentions across the web).",
      },
      {
        type: "p",
        text: "You can't move your office closer to everyone. But you can control relevance and prominence:",
      },
      {
        type: "checklist",
        items: [
          "Choose the most accurate primary category, like Accountant, Certified Public Accountant, Tax Preparation Service or Bookkeeping Service, and add secondary categories for other services.",
          "Fill in every field: services, description, hours (including evenings in tax season), service areas, attributes.",
          "Add real photos of your office and team.",
          "Get a steady stream of Google reviews, and reply to every one.",
          "Make sure your name, address and phone number match everywhere online.",
          "Post updates and answer common questions.",
        ],
      },
      {
        type: "p",
        text: "Reviews deserve special attention, but never filter who gets asked. Sending only happy clients to Google is called review gating and it breaks Google's rules. See [review gating](/blog/review-gating-accounting-firms) for the right way to ask. We cover the rest of local SEO, from categories to citations, in our guide to [local SEO for accounting firms](/blog/local-seo-accounting-firms).",
      },
      {
        type: "h2",
        text: "Step 3: Build a website Google (and people) understand",
      },
      {
        type: "p",
        text: "Your website needs to do two jobs: help Google understand exactly what you do and where, and turn visitors into calls. Most accounting websites fail the first job because they cram every service onto one \"Services\" page.",
      },
      {
        type: "list",
        items: [
          "One page per core service, with its own heading, explanation, pricing approach and FAQ.",
          "One page per office or main service area, if you serve more than one city.",
          "A clear page structure: home, services, about (with real bios and credentials), reviews, contact, articles.",
          "Fast loading on phones. Google's Core Web Vitals give clear targets.",
          "Structured data (schema) that tells Google your firm name, address, services and reviews.",
          "Calls to action for people ready to talk and for people still researching.",
        ],
      },
      {
        type: "p",
        text: "That last point matters more than most firms think. Only a small share of visitors are ready to book today. We explain how to talk to the rest in your accounting website only talks to the 5% ready to buy. We cover the full build, from structure to speed, in our guide to designing an accounting website for SEO.",
      },
      {
        type: "h2",
        text: "Step 4: Create content worth finding",
      },
      {
        type: "p",
        text: "Content is still how you rank for specific services and questions. But the bar is higher now. Google's own guidance says AI tools are fine to use, but publishing lots of pages without adding value can break its spam policy on scaled content abuse. And finance is what Google calls a \"Your Money or Your Life\" topic, where accuracy and real expertise count for more.",
      },
      {
        type: "p",
        text: "So write what only your firm can write:",
      },
      {
        type: "list",
        items: [
          "Answers to the questions clients actually ask you, in your words.",
          "Real examples (anonymized) of problems you've solved.",
          "Local specifics: state or provincial rules, local deadlines, local industries.",
          "Clear authorship, with the accountant's name, credentials and a short bio.",
          "Updates when the rules change, with the date.",
        ],
      },
      {
        type: "p",
        text: "You don't need to publish weekly. Two strong, specific articles a month will beat eight generic ones. AI can help with research, outlines and technical tasks, as long as a qualified person reviews everything. We show exactly how in our guide to using Claude for SEO.",
      },
      {
        type: "h2",
        text: "Step 5: Earn backlinks and mentions",
      },
      {
        type: "p",
        text: "Backlinks (links from other websites to yours) are still one of the strongest signals that your site is trustworthy. Google counts links, articles and directory listings as part of prominence for local results too.",
      },
      {
        type: "p",
        text: "For accounting firms, the best links usually come from relationships you already have: professional associations, local business groups, chambers of commerce, partners like lawyers and financial planners, software directories and local media looking for a tax expert to quote. Never buy links. Google's spam policies treat paid links meant to manipulate rankings as link spam. We cover a full list of ideas in our guide to earning backlinks.",
      },
      {
        type: "h2",
        text: "Step 6: Show up in AI search",
      },
      {
        type: "p",
        text: "More people are asking ChatGPT, Google's AI Mode and other assistants to recommend an accountant. There's no separate trick for this. The same things that build trust with Google build trust with AI tools: a complete Google Business Profile, consistent details across the web, reviews, clear service pages and being mentioned on other reputable sites.",
      },
      {
        type: "p",
        text: "A few specific steps help:",
      },
      {
        type: "list",
        items: [
          "Make sure your service pages state plainly what you do, who for and where. AI tools quote clear sentences.",
          "Add an FAQ to each service page.",
          "Keep your details consistent on directories that AI tools read, like your Google, Bing and Apple Maps listings.",
          "Claim your firm's profiles where you can. We explain one in how to claim your ChatGPT business profile.",
        ],
      },
      {
        type: "h2",
        text: "Step 7: Measure what matters",
      },
      {
        type: "p",
        text: "Rankings are a leading metric, not the goal. Track the full path:",
      },
      {
        type: "table",
        head: [
          "What to track",
          "Where",
          "Why",
        ],
        rows: [
          [
            "Impressions and clicks by page and keyword",
            "Google Search Console",
            "Shows what you rank for and where you're growing",
          ],
          [
            "Calls, direction requests and website clicks",
            "Google Business Profile performance",
            "Shows if local SEO is working",
          ],
          [
            "Form fills and booked calls from organic",
            "Google Analytics 4 and your CRM",
            "Shows leads from SEO",
          ],
          [
            "Signed clients and revenue from organic",
            "Your CRM",
            "The number that actually matters",
          ],
        ],
      },
      {
        type: "p",
        text: "Check monthly, not daily. SEO moves slowly, and a single week tells you almost nothing.",
      },
      {
        type: "h2",
        text: "Common SEO mistakes accounting firms make",
      },
      {
        type: "olist",
        items: [
          [
            "One page for every service.",
            "Google can't rank one page for ten different services.",
          ],
          [
            "Targeting industries nobody searches.",
            "Check search volume before you build a page.",
          ],
          [
            "Generic, AI-written articles.",
            "They don't rank and they don't build trust.",
          ],
          [
            "Inconsistent business details.",
            "Different phone numbers or addresses across directories confuse Google.",
          ],
          [
            "Ignoring reviews.",
            "Reviews are one of the strongest local signals you control.",
          ],
          [
            "Buying cheap backlinks.",
            "It can get your site penalized.",
          ],
          [
            "Judging SEO after a month.",
            "Give it 6 months before you decide.",
          ],
        ],
      },
      {
        type: "h2",
        text: "Your 90-day SEO plan",
      },
      {
        type: "checklist",
        items: [
          "Month 1: Research keywords, fix your Google Business Profile, and make your name, address and phone consistent everywhere.",
          "Month 1: Set up Google Search Console, Google Analytics 4 and call tracking.",
          "Month 2: Build or rewrite one page for each core service, with an FAQ.",
          "Month 2: Start asking every happy client for a Google review, using the same process for everyone.",
          "Month 3: Publish two specific articles that answer real client questions.",
          "Month 3: Get listed on your associations, local chamber and partner sites.",
          "Every month: Check Search Console and your CRM, and adjust.",
        ],
      },
      {
        type: "faq",
        items: [
          [
            "How long does SEO take for an accounting firm?",
            "Local SEO can improve within a few weeks to a few months. Ranking your website for competitive services usually takes 6 to 12 months of steady work.",
          ],
          [
            "Is SEO or Google Ads better for accountants?",
            "Google Ads brings leads in days but you pay for every click. SEO takes months but each click is free once you rank. Most firms run ads while SEO builds.",
          ],
          [
            "What keywords should accountants target for SEO?",
            "Services and situations people actually search, like tax accountant in your city, bookkeeping services or unfiled tax returns. Check search volume before building pages for industries.",
          ],
          [
            "Do accountants still need SEO with AI search?",
            "Yes. AI tools rely on the same signals: a complete Google Business Profile, reviews, clear service pages and mentions on other sites. Firms cited in AI answers also tend to get more clicks.",
          ],
          [
            "How much does SEO cost for an accounting firm?",
            "It depends on whether you do it yourself or hire help. Firms doing it in-house mostly spend time. Agencies typically charge a monthly retainer, and the work should include local SEO, service pages, content and link building.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Want to know where your firm stands on Google?",
        text: "We'll review your Google Business Profile, website and rankings and show you the fastest wins. Book a call and I'll walk you through it.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "accounting-firm-offers",
    tag: "Sales",
    title:
      "Free Consultations Aren't Enough: How Accounting Firms Should Build Offers That Get Leads",
    date: "November 27, 2026",
    excerpt:
      "Every firm offers a free consultation, so it's not an offer anymore. Here's how to build offers around price, speed and risk that match the service you're selling.",
    metaTitle: "Accounting Firm Offers That Get Leads (Beyond Free Consults)",
    metaDescription: "A free consultation isn't an offer anymore. Build offers around price, speed and risk that fit each service and bring in more qualified leads.",
    image: "/blog-accounting-firm-offers.webp",
    imageAlt:
      "Free consultations aren't enough: how accounting firms should build offers that get leads",
    summary: [
      "A free consultation isn’t an offer anymore. Every firm has one, so it gives prospects no reason to pick you.",
      "Build offers on price, speed or risk reduction, matched to the service: price for commoditized work like bookkeeping, speed and risk for urgent work like tax resolution.",
      "Aim for the middle of the offer spectrum, use two calls to action on each service page, and repeat the same offer in your ads, SEO titles and landing pages.",
    ],
    content: [
      {
        type: "p",
        text: 'Go look at ten accounting firm websites in your city. I\'ll bet at least eight of them have the same button: "Book a Free Consultation."',
      },
      {
        type: "p",
        text: "There's nothing wrong with a free consultation. The problem is that it's not an offer anymore. Everyone has one. When every firm says the same thing, the prospect has no reason to pick you, so they pick whoever's cheapest or whoever shows up first.",
      },
      {
        type: "p",
        text: "If you want more leads from your ads and your website, you need to give people a better reason to raise their hand. That means building an offer that's tied directly to the service you're trying to sell.",
      },
      { type: "h2", text: "The three levers of a good offer" },
      {
        type: "p",
        text: "I want to be upfront here. None of this is my original idea. It comes straight from Alex Hormozi's playbook, and I'm not going to take credit for it. What I've done is apply it to accounting firms, because I see the same mistake over and over.",
      },
      {
        type: "p",
        text: "When you strip it down, most strong offers are built on one of three things:",
      },
      {
        type: "olist",
        items: [
          [
            "Price.",
            "A discount, a free trial, or a reduced first year. You lower the cost of saying yes.",
          ],
          [
            "Speed.",
            "A specific timeline. You tell them exactly how fast they'll get results or hear from you.",
          ],
          [
            "Risk reduction.",
            "You take the worry off their plate. If it doesn't work out, they're covered.",
          ],
        ],
      },
      {
        type: "p",
        text: "You don't need all three in every offer. Usually one does the heavy lifting. The trick is knowing which one your service needs.",
      },
      { type: "h2", text: "Match the offer to the service" },
      {
        type: "p",
        text: "The offer has to line up with the actual service you want to promote. A generic offer on a specific service page doesn't land.",
      },
      { type: "h3", text: "Commoditized services: lead with price" },
      {
        type: "p",
        text: "Bookkeeping and corporate tax are highly commoditized. There are thousands of bookkeepers to choose from, and now you're competing with offshore bookkeeping firms too. To the client, most firms look the same. Price is the easiest way to stand out.",
      },
      { type: "p", text: "A few examples:" },
      {
        type: "list",
        items: [
          "Monthly bookkeeping: 60 days of bookkeeping, free.",
          "Corporate tax: 50% off your T2 for the first year.",
        ],
      },
      {
        type: "p",
        text: "Before you launch one of these, run the numbers. If a bookkeeping client stays with you for three or four years, giving away the first two months is cheap. Know what a client is worth to you over time, and you'll know how much you can afford to give up front.",
      },
      { type: "h3", text: "High-urgency services: lead with speed and risk" },
      {
        type: "p",
        text: "With something like tax resolution or tax relief, price still matters, but it's not what the client is worried about. They just got a letter from the CRA or the IRS. They want it handled, fast, and they want the stress gone.",
      },
      {
        type: "p",
        text: 'So the offer should be about speed and taking the headache away. Something like: "We\'ll call the CRA on your behalf within 48 hours." Or: "Your case reviewed and a plan in place within 5 business days." Pick a timeline you can actually hit every time.',
      },
      { type: "h3", text: "Niche services: you might not need much" },
      {
        type: "p",
        text: "If you're one of the few firms that even does a service, like cross-border tax, you don't need an aggressive offer. The scarcity is your offer. People searching for that service don't have many options, so being clear about your expertise is usually enough.",
      },
      {
        type: "p",
        text: "Aggressive offers are for crowded markets. Save them for the services where you're one of a hundred firms saying the same thing.",
      },
      { type: "h2", text: "The offer spectrum" },
      {
        type: "p",
        text: "Think of offers on a spectrum, from conservative to aggressive.",
      },
      {
        type: "table",
        head: ["", "Conservative", "Sweet spot", "Aggressive"],
        rows: [
          [
            "Example",
            "Free consultation",
            "50% off your T2 first year",
            '"We\'ll save you $10,000, guaranteed"',
          ],
          [
            "Stands out?",
            "No, everyone has it",
            "Yes",
            "Yes, it's a no-brainer",
          ],
          [
            "Compliant?",
            "Yes",
            "Yes",
            "Often not, especially for CPAs",
          ],
        ],
      },
      {
        type: "p",
        text: "On the conservative end, you blend in. On the aggressive end, you've probably seen accountants promising guaranteed savings. Of course people opt in. But big guarantees about tax outcomes can land you in trouble with your professional body, and you can't control what someone's return looks like before you've even seen it.",
      },
      {
        type: "p",
        text: "You want to sit somewhere in the middle, leaning a little toward aggressive. Bold enough to stand out from the firm down the street, but still something you can deliver on and defend. If you're a CPA, check your provincial or state body's advertising rules before you launch anything with a guarantee in it.",
      },
      {
        type: "h2",
        text: 'Replace "free consultation" with two calls to action',
      },
      {
        type: "p",
        text: "On each service page, swap the generic button for something that matches what the visitor came for. I like using two calls to action.",
      },
      {
        type: "p",
        text: 'Primary call to action: the offer. On a corporate tax page, that\'s "Get 50% off your T2 for the first year." This is for the person who\'s ready to move.',
      },
      {
        type: "p",
        text: 'Supporting call to action: something useful. Not everyone is ready to book. Give them a lower-commitment option, like "See how much you might be overpaying in taxes." That could be a simple calculator built right into the page.',
      },
      {
        type: "p",
        text: 'Here\'s the important part. Once the calculator shows them a result, put the primary offer right there with it. Something like: "Looks like you could be overpaying. Get 50% off your first T2 and let\'s fix it." The calculator warms them up, and the offer closes the loop.',
      },
      {
        type: "p",
        text: "This way you catch both the people who are ready now and the people who need a nudge first.",
      },
      { type: "h2", text: "Put the offer everywhere they see you" },
      {
        type: "p",
        text: "An offer only works if people actually see it. It needs to show up at every step, not just on one page.",
      },
      {
        type: "olist",
        items: [
          [
            "In your ads.",
            'Whether it\'s a Google ad or a Facebook ad, lead with the offer. "50% off your first T2" in a headline gets a lot more attention than "Experienced Corporate Tax Accountants."',
          ],
          [
            "In your SEO titles.",
            "Your page title is what people see in search results. Putting the offer there can help you get the click over the firm ranking right above you.",
          ],
          [
            "On the page you send traffic to.",
            'Whether it\'s a service page or a landing page, the offer has to be there, front and centre. If someone clicks an ad for 60 days of free bookkeeping and lands on a page that says "Book a free consultation," you\'ve lost them.',
          ],
        ],
      },
      {
        type: "p",
        text: "The message should match from the ad to the page. Same offer, same wording. That consistency is what turns a click into a lead.",
      },
      {
        type: "cta",
        title: "Need help building your offer?",
        text: "Offer creation is one of the first things we work on with every firm we partner with. If your website still says \"Book a free consultation\" on every page, book a call and we'll help you figure out what your offer should be.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "chatgpt-business-profile-accounting-firms",
    tag: "GEO (AI SEO)",
    title: "How to Claim Your Accounting Firm's ChatGPT Business Profile",
    date: "November 20, 2026",
    excerpt:
      "OpenAI now lets businesses claim their profile in ChatGPT. Here's how an accounting firm sets it up, what the data actually means, and how to tell whether ChatGPT is sending you clients.",
    metaTitle: "How to Claim Your Accounting Firm's ChatGPT Profile",
    metaDescription:
      "OpenAI's Business Hub lets accounting firms claim their ChatGPT profile. Here's how to set it up, what the data means and how to track real clients.",
    image: "/blog-chatgpt-business-profile-accounting-firms.webp",
    imageAlt:
      "Claim your firm's ChatGPT profile and track the clients it actually sends you",
    summary: [
      "OpenAI's Business Hub lets your firm claim its ChatGPT profile for free. You verify by phone, email or your domain, then pass an identity check.",
      "Review every field before it goes live, keep client information out of it, and write the description like any other ad under IRS Circular 230 and your board's rules.",
      "Mentions, profile views and clicks aren't clients. Add ChatGPT to your \"How did you hear about us?\" question so you can see who actually signs.",
    ],
    content: [
      {
        type: "p",
        text: "To claim your accounting firm's ChatGPT business profile, open Business Hub in ChatGPT, search for your firm, verify that you own or manage it, and pass an identity check. It's free, and it takes one sitting if you have your details ready.",
      },
      {
        type: "p",
        text: "The bigger question is what it actually does for your firm. So in this article I'll walk through the setup, then the part most guides skip: how to tell whether ChatGPT is sending you clients, not just mentions.",
      },
      { type: "h2", text: "What is a ChatGPT business profile?" },
      {
        type: "p",
        text: "On November 10, 2026, OpenAI launched Businesses in ChatGPT as a beta. Through a tool called Business Hub, a business can claim its profile, update its information and see how people engage with it inside ChatGPT. OpenAI says ChatGPT has about 1.2 billion weekly users.",
      },
      {
        type: "p",
        text: "The easiest way to think about it is Google Business Profile, but for AI answers. When someone asks ChatGPT for a tax accountant or a bookkeeper and your firm comes up, the profile is what they see when they click your name. Before Business Hub, ChatGPT pieced that together from your website and whatever else it could find. Now you can supply the facts yourself, and a verified profile shows a blue checkmark.",
      },
      {
        type: "p",
        text: "Now, one important thing up front. OpenAI hasn't said that claiming your profile makes ChatGPT recommend you more often. Treat it as housekeeping and a new source of data, not a lead source.",
      },
      { type: "h2", text: "What you need before you start" },
      {
        type: "p",
        text: "Have these ready before you open Business Hub. It saves you from stopping halfway through.",
      },
      {
        type: "olist",
        items: [
          [
            "The right person.",
            "The owner or someone authorized to manage the firm. Use a ChatGPT account the firm controls, not a staff member's personal account.",
          ],
          [
            "Your firm details.",
            "Your firm name exactly as it appears on your website and Google Business Profile, plus your website, business email and main phone number.",
          ],
          [
            "Access to your domain.",
            "If you verify through your domain, you'll need whoever manages your website's DNS settings.",
          ],
          [
            "A logo and an approved description.",
            "Keep the description short and factual.",
          ],
          [
            "Services and locations.",
            "Your current services, office addresses and the areas you serve.",
          ],
          [
            "An ID.",
            "The identity check asks for a government-issued ID.",
          ],
        ],
      },
      {
        type: "p",
        text: "And one thing that should never go in: anything about clients. No client names, no case details, nothing from your files. The profile is public.",
      },
      { type: "h2", text: "How to claim your ChatGPT business profile, step by step" },
      {
        type: "olist",
        items: [
          ["Sign in to ChatGPT", "with the account that will own the profile."],
          [
            "Open Business Hub.",
            "It's at chatgpt.com/business-hub, or in the ChatGPT sidebar.",
          ],
          [
            "Search for your firm",
            "by name and select the matching listing. If another firm has a similar name, or you have more than one office, check the website and address carefully before you pick.",
          ],
          [
            "Verify your connection to the firm.",
            "Depending on what's offered, that's by business phone, business email or a DNS TXT record on your domain. If someone else manages your website, send them the record and ask them to add it without changing anything else.",
          ],
          [
            "Pass the identity check.",
            "OpenAI uses Persona to verify who you are, and your claim has to be approved before you can publish changes.",
          ],
          [
            "Review every field before it goes live.",
            "Early users report that a new profile can publish automatically once it's approved and can't simply be unpublished. So read it all first.",
          ],
          [
            "Invite your team",
            "using the invite option instead of sharing a password. Keep a note of who owns the account and who's responsible for keeping it current.",
          ],
        ],
      },
      {
        type: "p",
        text: "A quick tip on step 4. For a firm with several partners, I'd lean toward domain verification, because it ties the profile to the firm rather than one person's phone or inbox. For a solo practitioner, phone or email is usually simpler.",
      },
      {
        type: "p",
        text: "If you have more than one office, check each location separately. Claiming the main firm doesn't necessarily cover every office.",
      },
      { type: "h2", text: "What if someone already claimed it?" },
      {
        type: "p",
        text: "Don't create a duplicate listing. If someone else claimed your firm, look for the option to dispute ownership. If the listing is locked, use Contact support and ask OpenAI for help with access.",
      },
      {
        type: "p",
        text: "It's worth checking even if you're not ready to fill everything in. A former employee, an old agency or a firm with a similar name could claim it first, and then you're sorting out a dispute instead of managing your profile.",
      },
      { type: "h2", text: "Can Canadian firms claim a profile?" },
      {
        type: "p",
        text: "Possibly, but check first. OpenAI says eligible businesses can claim a profile where ChatGPT and its verification are supported. Its setup guide also says local stores and restaurants can currently claim only an existing US listing, and it isn't clear yet how that applies to accounting and tax firms in Canada. The simplest test is to search for your firm in Business Hub and see what options you get.",
      },
      { type: "h2", text: "How to write the description (and stay compliant)" },
      {
        type: "p",
        text: "Keep it plain and factual: who you help, what you do, where you are and how to reach you. For example:",
      },
      {
        type: "p",
        text: "\"[Firm name] helps small business owners in [city or state] with tax preparation, tax planning and bookkeeping. Visit our website to meet our team and book a consultation.\"",
      },
      {
        type: "p",
        text: "Your profile is advertising, so the same rules apply as your website. In the US that means IRS Circular 230 and your state board's advertising rules. In Canada, your provincial CPA body's rules. So no promised outcomes, no titles or credentials you don't hold, and no claims about other firms. If you've already cleaned up your Google Business Profile, start from that copy. The same facts should match everywhere.",
      },
      { type: "h2", text: "What the insights actually tell you" },
      {
        type: "p",
        text: "This is the real reason to claim the profile. For the first time, the data on how often ChatGPT brings up your firm comes from OpenAI itself, not a tracking tool's estimate.",
      },
      { type: "p", text: "Business Hub shows a 28-day view of:" },
      {
        type: "list",
        items: [
          "Mentions: how often your firm came up in ChatGPT answers.",
          "Profile views: how often someone opened your profile.",
          "Website clicks: how often someone clicked through to your site.",
          "Discovery topics: the main themes of the conversations where you came up.",
        ],
      },
      {
        type: "p",
        text: "Keep in mind that smaller firms may see blank numbers at first. OpenAI only reports once there's enough activity, and a blank doesn't always mean zero.",
      },
      { type: "p", text: "Now, here's the problem. None of these numbers are clients." },
      {
        type: "p",
        text: "So a very simple example. Let's say your dashboard shows 30 mentions this month. Five people opened your profile, and one clicked through to your website. In Google Analytics, that click may not even show up as coming from ChatGPT. Meanwhile, two people saw your name in ChatGPT, searched you on Google, and called the office directly. The dashboard shows a mention. It doesn't show those two calls.",
      },
      {
        type: "p",
        text: "From my experience working with firms, this is the same trap as any other channel. Mentions are a vanity metric, just like leads. What matters is how many of those people became signed clients.",
      },
      { type: "h2", text: "How to connect ChatGPT to signed clients" },
      { type: "p", text: "The fix is simple, and most firms still don't do it." },
      {
        type: "olist",
        items: [
          [
            "Add ChatGPT to your intake question.",
            "Wherever you ask \"How did you hear about us?\", on your website form, your booking page and on the phone, add \"ChatGPT or another AI tool\" as an option.",
          ],
          [
            "Make whoever answers the phone ask it.",
            "Record the answer in your CRM for every new consultation.",
          ],
          [
            "Screenshot your baseline",
            "the day you claim, so you have something to compare against.",
          ],
          [
            "Check monthly, not daily.",
            "The daily numbers jump around too much to act on.",
          ],
          [
            "Compare it to your intake data.",
            "If mentions go up but nobody says \"ChatGPT\" on the phone, you're being named, not chosen.",
          ],
          [
            "Read your discovery topics.",
            "If you specialize in tax planning for business owners and you're showing up for personal tax returns, your website and listings are sending the wrong signal.",
          ],
        ],
      },
      {
        type: "p",
        text: "Leads to clients doesn't paint the full picture unless you know where each one came from. Track the source all the way through to a signed client, for ChatGPT and every other channel.",
      },
      { type: "h2", text: "What the profile won't do" },
      {
        type: "p",
        text: "To be honest with you, claiming your profile is a small step, not a growth strategy.",
      },
      {
        type: "list",
        items: [
          "It doesn't make ChatGPT recommend you. OpenAI hasn't said claiming affects answers.",
          "It doesn't replace the work that earns mentions. ChatGPT recommends the firms with the strongest authority: reviews, a website that clearly says who you help, helpful content, and consistent information across your Google Business Profile, website and directories.",
          "It isn't a lead source yet. For most firms, the numbers will be small for a while.",
        ],
      },
      {
        type: "p",
        text: "So claim it, record your baseline, set up the intake question, and then put your time into the authority that gets your firm named in the first place.",
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          [
            "Is a ChatGPT business profile free?",
            "Yes. Claiming and managing your profile in Business Hub doesn't cost anything.",
          ],
          [
            "Does claiming my profile make ChatGPT recommend my firm?",
            "Not according to anything OpenAI has said. It lets you control your information and see your data. Reviews, your website, your content and consistent listings still do the heavy lifting.",
          ],
          [
            "Can Canadian accounting firms claim a profile?",
            "Eligibility depends on location and business type. Search for your firm in Business Hub to see whether you can claim it.",
          ],
          [
            "Who at the firm should own the profile?",
            "An owner or partner, using a ChatGPT account the firm controls. Then invite anyone else who needs access rather than sharing a password.",
          ],
          [
            "What if another business already claimed our profile?",
            "Use the dispute ownership option in Business Hub, or contact OpenAI support if the listing is locked. Don't create a second listing.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Want ChatGPT to actually recommend your firm?",
        text: "Getting named when a business owner asks ChatGPT which accountant to call takes authority, not just a claimed profile. Book a call and I'll show you how your firm shows up in ChatGPT and Google today and what's holding you back.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "facebook-ads-vs-google-ads-vs-seo",
    tag: "Strategy",
    title:
      "Facebook Ads vs Google Ads vs SEO: Which Should Your Accounting Firm Start With?",
    date: "November 13, 2026",
    excerpt:
      "All three work for accountants. The better question is which one gets you the results you want, on your timeline, with your budget. Here's where I'd start.",
    metaTitle: "Facebook Ads vs Google Ads vs SEO for Accounting Firms",
    metaDescription:
      "Should your accounting firm start with Facebook ads, Google Ads or SEO? Here's which channel fits your timeline, budget and the clients you want.",
    image: "/blog-facebook-ads-vs-google-ads-vs-seo.webp",
    imageAlt:
      "Facebook Ads vs Google Ads vs SEO: which should your accounting firm start with",
    summary: [
      "All three channels work for accounting firms. Pick the one that matches the results you want, your timeline and your budget.",
      "Most firms should start with Google Ads, using local and niche keywords instead of expensive broad terms like “accountant near me.”",
      "For SEO, start with Google Maps and your local listings. Use Facebook ads when you’re comfortable on video, or with image ads for urgent services like tax resolution.",
    ],
    content: [
      {
        type: "p",
        text: "I get this question on almost every discovery call with an accounting firm owner. Should we be running Facebook ads, Google Ads, or should we be working on SEO?",
      },
      {
        type: "p",
        text: "Here's the honest answer. Your firm can start with any of the three. All three work for accountants. I run all three for firms across Canada and the US and they are all valuable channels.",
      },
      {
        type: "p",
        text: "The better question isn't which one you should start with. It's which one gets you the results you're actually looking for, on the timeline you need them, with the budget you have.",
      },
      {
        type: "p",
        text: "Once you answer that, the choice usually makes itself.",
      },
      { type: "h2", text: "The short answer: start with Google Ads" },
      {
        type: "p",
        text: "If you're asking me to pick one, I'd tell most accounting firms to start with Google Ads.",
      },
      {
        type: "p",
        text: "The main reason is speed. Google Ads is the fastest way to get a lead on day one of launching. Someone searches for an accountant, your ad shows up, they call or fill out a form. That's it.",
      },
      {
        type: "p",
        text: "The setup is also a lot simpler than the other two. SEO takes months of work before you see real movement. Facebook ads take more creative work and more care with compliance. Google Ads lets you get in front of people who are already looking for what you do, right now.",
      },
      {
        type: "p",
        text: 'That said, "start with Google Ads" doesn\'t mean "throw money at Google Ads." How you start matters a lot.',
      },
      { type: "h2", text: "Google Ads: skip the broad keywords" },
      {
        type: "p",
        text: "Something we always talk about with clients is avoiding broad keywords when you're starting out.",
      },
      {
        type: "p",
        text: "Broad keywords are the obvious ones. Monthly bookkeeping. Corporate tax. Accountant near me. Everyone bids on them, including large firms and franchises with much bigger budgets than yours. If you want to win on those terms, you need two things: a very compelling offer and a willingness to spend a lot of money. If you don't have both, you'll burn through your budget fast and wonder why the phone isn't ringing.",
      },
      {
        type: "p",
        text: "If you're working with a smaller budget, the better play is to go narrow. That usually comes down to two levers.",
      },
      {
        type: "p",
        text: "Location. Focus on your city or the area you actually serve. You don't need to show up for every search in the province or state. You need to show up for the people who can realistically become clients.",
      },
      {
        type: "p",
        text: "Niche keywords. This is where it gets fun. Bid on specific tax forms and very specific services. Think T1135 foreign income reporting, Section 216 returns for non-resident landlords, Form 5471, or FBAR filing help. Some of these keywords only get 10 searches a month. That sounds like nothing, but if you're the only firm bidding on them, you're the only one who shows up. And the person searching for something that specific usually knows exactly what they need. That's a lead you're probably going to get.",
      },
      {
        type: "p",
        text: "A handful of these niche terms will often outperform one expensive broad keyword, and at a fraction of the cost per lead.",
      },
      { type: "h2", text: "SEO: a long-term play, with one shortcut" },
      {
        type: "p",
        text: "SEO is a long-term play. I'm not going to pretend otherwise.",
      },
      {
        type: "p",
        text: "If you don't have a strong backlink profile, if there's not much digital presence around your firm's name, and if there's no real content on your website, ranking organically is going to take time. If you're starting from scratch, I would not start with website SEO.",
      },
      { type: "p", text: "I would start with Google Maps." },
      { type: "h3", text: "Start with your local listings" },
      {
        type: "p",
        text: "This is where you get your quickest SEO results. Claim and fully build out your Google Business Profile. Then do the same on Bing Places and Apple Business Connect. AI tools like ChatGPT pull a lot of their local recommendations from these listings, so you're covering more ground than just Google.",
      },
      {
        type: "p",
        text: 'Once that\'s done, you can start showing up for local searches like "accountant in Burlington" or "bookkeeper near me" much faster than you would through your website alone. Keep your categories and services accurate, add real photos, and ask happy clients for reviews. Reviews do a lot of the heavy lifting here.',
      },
      { type: "h3", text: "Then work on your website" },
      {
        type: "p",
        text: "Once your listings are in good shape, lean into ranking your website. This is where AI can save you a lot of time:",
      },
      {
        type: "list",
        items: [
          "Cleaning up your site so it loads faster (page speed matters more than most firms think)",
          "Finding and fixing your internal links so Google understands which pages matter most",
          "Figuring out which topics and pages you're missing",
        ],
      },
      { type: "h3", text: "A word on AI-written content" },
      {
        type: "p",
        text: "If you're going to use AI for content, here's what I'd suggest. Write the article yourself first. Then use AI to edit it, smooth it out, add citations, and get it ready to publish.",
      },
      {
        type: "p",
        text: "You should be the one writing it, especially in financial services. Your clients are trusting you with their money and their compliance. Content that sounds generic or gets a tax rule wrong does more harm than good. Your experience and your opinions are what make the content worth reading, and that's not something AI can make up for you.",
      },
      { type: "h2", text: "Facebook ads: great if you're comfortable on camera" },
      {
        type: "p",
        text: "Facebook ads are a great strategy for accounting firms, but they're a bit harder to get right.",
      },
      {
        type: "p",
        text: "Part of that is compliance. Accounting falls under financial services, and Meta looks at those ads more closely. In some markets your targeting options are limited, and you have to be careful with the wording you use. Claims around saving money, guaranteed refunds, or anything that sounds like a promise can get your ads rejected or your account flagged. We spend a lot of time on the copy for this reason.",
      },
      {
        type: "p",
        text: "The other part is that people on Facebook aren't searching for an accountant. You're interrupting their scroll. So the ad has to earn their attention.",
      },
      { type: "h3", text: "Video does the heavy lifting" },
      {
        type: "p",
        text: "If you're comfortable on video, Facebook ads can work really well for you. I've found video consistently outperforms other formats for accounting firms. People get to see who you are, hear how you explain things, and decide if they trust you before they ever book a call.",
      },
      {
        type: "p",
        text: "This matters most when you're going after higher-value clients. Say you want to attract real estate investors with multiple properties. Those people aren't going to book a consultation off a stock photo and a headline. They want to know you understand their situation. A short video where you talk through a common mistake you see with rental property owners will do a lot more for you than any image ad.",
      },
      { type: "h3", text: "If you'd rather skip video" },
      {
        type: "p",
        text: "If video isn't for you, image ads can still work. But you need to focus on high-urgency services, like tax resolution.",
      },
      {
        type: "p",
        text: "The reason is simple. Someone who just got a letter from the CRA or the IRS doesn't need to be convinced they have a problem. The urgency is already there. Your ad just needs to show up and make it clear you can help. There's not much selling to do.",
      },
      { type: "h2", text: "So which one is right for you?" },
      {
        type: "p",
        text: "Here's how I'd break it down based on what you're trying to get.",
      },
      {
        type: "table",
        head: ["If you want...", "Start with", "Why"],
        rows: [
          [
            "Leads this month",
            "Google Ads",
            "People are already searching. You can get a lead on day one.",
          ],
          [
            "Leads on a smaller budget",
            "Google Ads, local and niche",
            "Less competition, lower cost per lead",
          ],
          [
            "Visibility without paying per click",
            "Google Maps and local listings",
            "Fastest SEO win, and feeds AI search too",
          ],
          [
            "Long-term traffic that compounds",
            "Website SEO",
            "Takes months, but keeps paying off",
          ],
          [
            "High-value clients like real estate investors",
            "Facebook video ads",
            "They need to trust you before they book",
          ],
          [
            "Urgent, problem-aware clients",
            "Facebook image ads for tax resolution",
            "The urgency does the selling for you",
          ],
        ],
      },
      {
        type: "p",
        text: "Most firms end up using more than one of these over time. Google Ads brings in leads now, your listings and website build up in the background, and Facebook adds reach once you have creative that works. You just don't need to do all three on day one.",
      },
      {
        type: "cta",
        title: "Not sure where your firm fits?",
        text: "We run Google Ads, Facebook ads and SEO for accounting, bookkeeping and tax firms, so we won't push you toward one channel just because we sell it. Book a call and we'll tell you where we'd start if it were our firm.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "ppc-for-accountants",
    tag: "Google Ads",
    title: "PPC for Accountants: Why Broad Keywords Eat Your Budget",
    date: "November 6, 2026",
    excerpt:
      "Everyone's bidding on the same broad keywords. Here's how accounting firms build a Google Ads keyword strategy around specific services, avoid the payroll trap, and track signed clients instead of clicks.",
    metaTitle: "PPC for Accountants: A Keyword Strategy That Works",
    metaDescription:
      "PPC for accountants works when you bid on specific services, not broad terms like CPA near me. How to pick keywords, set guardrails and track clients.",
    image: "/blog-ppc-for-accountants.webp",
    imageAlt: "PPC for accountants: why broad keywords eat your budget",
    summary: [
      "Broad terms like \"CPA near me\" are huge, mostly personal tax shoppers, and spend a small budget fast.",
      "Specific service searches like \"catch up bookkeeping\" or \"IRS audit representation\" cost more per click but bring people with a real problem to solve.",
      "Avoid categories software companies dominate, like payroll, add negative keywords, and judge campaigns by signed clients.",
    ],
    content: [
      {
        type: "p",
        text: "PPC for accountants works when you stop bidding on the same broad keywords as everyone else and bid on the specific services your best clients search for instead. Google Ads still works, but you have to be very particular about the keywords.",
      },
      {
        type: "p",
        text: "When I audit accounting firm accounts, the same problem shows up almost every time: a small budget spread across broad terms, with no idea which clicks turned into clients. So let's fix that.",
      },
      { type: "h2", text: "Why broad keywords eat your budget" },
      {
        type: "p",
        text: "Terms like \"CPA near me\" and \"tax preparer near me\" look great in Keyword Planner. When I pulled US data, \"CPA near me\" averaged about 90,500 searches a month, and \"tax preparer near me\" spiked into the hundreds of thousands during tax season.",
      },
      {
        type: "p",
        text: "Here's the problem. Most of those searches are people looking for a cheap personal return. They're not the business owner with five years of messy books. And because the volume is so big, even a modest budget gets spent in a few days, mostly on clicks that were never going to become the clients you want.",
      },
      {
        type: "p",
        text: "City terms have the same issue in big metros. \"CPA Chicago\" or \"tax accountant Houston\" puts you in the same auction as every firm in the city, plus national brands. The clicks aren't always the most expensive, averaging around C$30 in my data, but you're paying for a lot of people who aren't a fit.",
      },
      { type: "h2", text: "What to bid on instead" },
      {
        type: "p",
        text: "Specific service searches. The person searching \"catch up bookkeeping\" or \"IRS audit representation\" knows exactly what they need. There's less volume, but the intent is far stronger.",
      },
      {
        type: "table",
        head: ["Search", "Avg. US searches/mo", "Avg. CPC (CAD)"],
        rows: [
          ["cpa near me", "90,500", "$18"],
          ["accountant near me", "40,500", "$16"],
          ["catch up bookkeeping", "210", "$88"],
          ["unfiled tax returns help", "140", "$70"],
          ["irs audit representation", "480", "$135"],
          ["payroll services", "9,900", "$316"],
        ],
      },
      {
        type: "p",
        text: "Source: Google Keyword Planner, US searches, November 2025 to October 2026. My account reports costs in Canadian dollars. Your numbers will vary by market and month.",
      },
      {
        type: "p",
        text: "Notice the specific terms cost more per click. That's normal. A $90 click from someone who needs catch-up bookkeeping right now is usually worth far more than ten $16 clicks from people comparing prices on a personal return. What matters is the cost per signed client, not the cost per click.",
      },
      {
        type: "p",
        text: "Good places to look for keywords: the services you most want to sell, the problems your best clients came to you with (IRS or CRA letters, unfiled years, books that are a mess), and industries you serve, like \"bookkeeper for contractors\".",
      },
      { type: "h2", text: "The payroll trap" },
      {
        type: "p",
        text: "Payroll is the best example of a category to stay out of. Payroll software companies bid heavily on those searches, and in my data \"payroll services\" averaged over C$300 a click. Most people searching it want software, not an accounting firm. A small firm budget doesn't last long there.",
      },
      {
        type: "p",
        text: "If you want payroll clients, sell payroll as part of a bookkeeping or monthly package, and advertise the package instead.",
      },
      { type: "h2", text: "How to structure a lean campaign" },
      {
        type: "olist",
        items: [
          [
            "Two or three tightly themed ad groups.",
            "One per service, like catch-up bookkeeping, back tax filing and IRS notices. Each ad and landing page talks about that one service.",
          ],
          [
            "Phrase and exact match.",
            "Keep broad match and Performance Max off until you have conversion data and a reason to test them.",
          ],
          [
            "Negative keywords from day one.",
            "Block \"free\", \"jobs\", \"salary\", \"course\", \"software\", \"TurboTax\" and anything else that signals someone who will never hire you. Check the search terms report weekly and keep adding.",
          ],
          [
            "Turn off auto-applied recommendations.",
            "They often add broad keywords and raise budgets for you. Review them yourself instead.",
          ],
          [
            "Check your location settings.",
            "Target people in your area, not people who are just \"interested in\" it.",
          ],
          [
            "A landing page with a short survey.",
            "Ask about the service they need and their business size so the right leads get called first.",
          ],
        ],
      },
      { type: "h2", text: "Track signed clients, not clicks" },
      {
        type: "p",
        text: "A campaign that drives 1,000 clicks and no consultations is failing. A campaign that drives 50 clicks and five signed clients is working. The only way to know which one you have is to track all the way through.",
      },
      {
        type: "list",
        items: [
          "Count calls and qualified form fills as conversions, not page views.",
          "Ask every lead how they found you, and record it.",
          "Connect signed clients back to the campaign that brought them, so Google learns what a real client looks like.",
          "Review cost per signed client by campaign every month.",
        ],
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          [
            "Do Google Ads work for accountants?",
            "Yes, when you bid on specific services, use negative keywords and follow up with leads quickly. Broad terms on a small budget usually don't.",
          ],
          [
            "How much should an accounting firm spend on Google Ads?",
            "Enough to get consistent data on a few specific services. Work backward from what a client is worth and what you can afford to pay to sign one.",
          ],
          [
            "Should accountants bid on \"near me\" keywords?",
            "Only carefully, with strong negatives and a clear offer. In most markets, specific service terms bring better clients for the budget.",
          ],
          [
            "Is PPC better than SEO for accounting firms?",
            "PPC is faster. SEO takes longer but costs less per lead once it's built. Many firms start with PPC and add SEO over time.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Want a second opinion on your Google Ads?",
        text: "If you're spending on Google Ads and not sure which clicks turn into clients, book a call. I'll look at your keywords, search terms and tracking and tell you what I'd change.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "accounting-website-conversion",
    tag: "Website",
    title: "Your Accounting Website Only Talks to the 5% Ready to Buy",
    date: "October 31, 2026",
    excerpt:
      "Most accounting firm websites only offer a free consultation. Here's how soft CTAs, calculators and nurture capture the 95% who aren't ready yet.",
    metaTitle: "Your Accounting Website Only Talks to 5% of Visitors",
    metaDescription:
      "Most accounting firm websites only offer a free consultation. Here's how soft CTAs, calculators and nurture capture the 95% who aren't ready yet.",
    image: "/blog-accounting-firm-website-conversion.webp",
    imageAlt: "Your accounting website only talks to the 5% ready to buy",
    summary: [
      "Only about 5% of your website visitors are ready to book a consultation. The other 95% are problem aware and need a lower-commitment next step.",
      "Add soft CTAs like calculators, checklists, short videos and a newsletter beside your consultation button.",
      "Keep your content ungated with an optional opt-in, then nurture soft leads instead of calling them right away.",
    ],
    content: [
      {
        type: "p",
        text: 'So here\'s something I see on almost every accounting firm website I audit. Every page ends with the same call to action: "Book a free consultation."',
      },
      {
        type: "p",
        text: "Now, that works for the small group of visitors who are ready to hire an accountant today. But that's roughly 5% of the people landing on your site. What about the other 95%? Right now, most firm websites give them nothing to do except leave. And the reality is, a lot of those people would have become great clients down the road.",
      },
      { type: "h2", text: "The 5% vs. the 95%" },
      {
        type: "image",
        src: "/blog-website-5-vs-95.webp",
        alt: "Pie chart: 5% of website visitors are solution aware, 95% are problem aware",
        width: 800,
        height: 800,
      },
      {
        type: "p",
        text: "The way I like to think about it, there are two types of people visiting your website.",
      },
      {
        type: "p",
        text: "The 5% are solution aware. They know they need an accountant, they've probably compared a few firms already, and they're ready to talk. A free consultation is exactly what they want.",
      },
      {
        type: "p",
        text: "The 95% are problem aware. They know something isn't right. Maybe their books are a mess, maybe they just incorporated, maybe they got a letter from the CRA or IRS. But they're not ready to hire anyone yet. They're still trying to understand the problem.",
      },
      {
        type: "p",
        text: "And for that 95%, a free consultation is too much friction. Booking a call with an accountant feels like a big commitment when you're still figuring out if you even need one. So they leave, and most of them never come back.",
      },
      { type: "h2", text: "You need CTAs for both paths" },
      {
        type: "p",
        text: "So the fix isn't to remove your consultation button. It's to give the other 95% something useful to do. A soft CTA is a lower-commitment next step that lets someone get value from you before they're ready to talk.",
      },
      {
        type: "table",
        head: ["Visitor", "What they're thinking", "CTA that fits"],
        rows: [
          [
            "Solution aware (5%)",
            '"I need an accountant. Who should I hire?"',
            "Book a consultation, request a callback, call now",
          ],
          [
            "Problem aware (95%)",
            '"Something\'s off. What do I need to know?"',
            "Tax calculator, checklist, newsletter, educational video, financial assessment, downloadable tax forms",
          ],
        ],
      },
      {
        type: "p",
        text: "A few examples of what soft CTAs can look like for an accounting firm:",
      },
      {
        type: "list",
        items: [
          'Tax calculators. "Estimate what you\'d save by incorporating" or "See what you might owe this year." People love plugging in their own numbers.',
          'Checklists. A year-end tax checklist for small businesses, or a "what to send your accountant" document list.',
          "Educational videos. Short videos of you explaining one problem at a time. And the reason this works so well is because accounting is a high-trust vertical. People don't trust companies, people trust people.",
          'Financial assessments. A quick quiz like "Is your business ready for a bookkeeper?" that gives them a personalized result.',
          "Newsletter. Monthly tax tips and deadline reminders that keep your brand top of mind.",
          "Tax forms and guides. The forms they're already searching for, with a plain-language explanation of how to fill them out.",
        ],
      },
      {
        type: "p",
        text: "Now, of course, every page should still have your consultation CTA. You're just adding a second path beside it.",
      },
      { type: "h2", text: "Should you gate your content?" },
      {
        type: "p",
        text: "This is where a lot of firms get it wrong. They build a great checklist or calculator, then lock it behind a lead form. Name, email, phone number, and only then do you get the download.",
      },
      {
        type: "p",
        text: "My personal opinion? Ungate everything. Let people use your calculator, read your checklist and watch your videos without handing over their contact info first. The reason being is, we want to optimize for consumption, not just conversion.",
      },
      {
        type: "p",
        text: "Think about buying a car. Before you ever walk into a dealership, you've already done your research. You've Googled the models, asked ChatGPT to compare them, read reviews on industry websites. By the time you visit, you've pretty much decided for yourself.",
      },
      {
        type: "p",
        text: "Buying an accountant works the same way. Business owners like to do their own research before they reach out to anyone.",
      },
      {
        type: "p",
        text: "And I think most of us have been on the other side of this. You're searching for a property to rent or buy, you click on a listing, and it's gated behind a lead form. You know exactly what happens next. The realtor is going to call you, when all you wanted was to look around on your own. It's irritating, and it's not the experience we want to give our future clients.",
      },
      {
        type: "p",
        text: "When you ungate your content, you give people so much value up front that by the time they reach out, they're far more motivated. They already trust you. They've already decided you know what you're talking about. That's a very different conversation than calling someone who downloaded a PDF and is surprised to hear from you.",
      },
      {
        type: "p",
        text: 'So how do you still capture contact info? Make it optional and useful. "Email me my results." "Send me the checklist so I have it for tax season." "Get monthly tax tips." Some people will opt in because they actually want it, and those are the leads you want.',
      },
      {
        type: "h2",
        text: "A soft lead isn't a buyer yet, so nurture right away",
      },
      {
        type: "p",
        text: "Now, when someone opts in through a calculator or a checklist, it's tempting to call them a lead and treat them like a buyer. And you can. But there was a reason they chose the checklist and not the consultation. They're not ready yet.",
      },
      {
        type: "p",
        text: "If you call them aggressively the next morning, you're the realtor from the rental listing. What we want to do instead is start nurturing them right away, and let them raise their hand when they're ready.",
      },
      { type: "p", text: "Here's a simple nurture approach I'd start with:" },
      {
        type: "olist",
        items: [
          [
            "Deliver what they asked for, immediately.",
            "Their results or their checklist, in their inbox within minutes.",
          ],
          [
            "Follow up with one helpful thing at a time.",
            "Over the next couple of weeks, send short emails that each answer one common question related to what they downloaded.",
          ],
          [
            "Show the person behind the firm.",
            "A short intro video from you or one of your partners builds trust faster than any email.",
          ],
          [
            "Give them an easy way to raise their hand.",
            'Every email ends with a low-pressure option, like "reply with your question" or "book a 15-minute call if you want to talk it through."',
          ],
          [
            "Keep them on your newsletter.",
            "Most of these people won't need you this month. But when tax season comes, or when they get that letter, you want to be the firm that's top of mind.",
          ],
        ],
      },
      {
        type: "p",
        text: "The goal is simple. When they move from the 95% into the 5%, you're the first firm they think of.",
      },
      { type: "h2", text: "Example: what the other 95% is worth" },
      {
        type: "p",
        text: "Let's run some simple numbers. These are round numbers to give you an idea, not benchmarks.",
      },
      {
        type: "p",
        text: 'Say your website gets 1,000 visitors a month, and your only CTA is "book a free consultation." If 2% book, that\'s 20 consultations. The other 980 people leave, and you have no way to reach them again.',
      },
      {
        type: "p",
        text: 'Now add a tax calculator and a checklist with an optional "email me my results." If just 3% of those 980 visitors opt in, that\'s about 29 new contacts a month, or roughly 350 a year, all in your nurture sequence.',
      },
      {
        type: "p",
        text: "If even 5% of those eventually book a call when they're ready, that's around 17 extra consultations a year from traffic you were already getting. No extra ad spend.",
      },
      { type: "h2", text: "What I'd do this week" },
      {
        type: "checklist",
        items: [
          'Look at your website and count how many CTAs are "book a consultation"',
          "Pick one problem your ideal clients search for, and build one soft CTA around it",
          'Make it ungated, with an optional "email me this" opt-in',
          "Set up a short nurture sequence for anyone who opts in",
          "Add a newsletter signup to your footer",
        ],
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          [
            "What is a soft CTA on an accounting firm website?",
            "It's a lower-commitment next step than booking a consultation, like a tax calculator, checklist, newsletter or short video. It gives visitors who aren't ready to talk a way to keep engaging with your firm.",
          ],
          [
            "Should accounting firms gate their content behind lead forms?",
            "In my opinion, no. Ungated content builds more trust and brings in more motivated leads. Instead, offer an optional opt-in, like emailing someone their results.",
          ],
          [
            "What's the difference between problem aware and solution aware visitors?",
            "Problem aware visitors know something's wrong but aren't ready to hire anyone. Solution aware visitors know they need an accountant and are comparing firms. Your website needs a CTA for each.",
          ],
          [
            "Are calculator and checklist signups real leads?",
            "They're real contacts, but most aren't ready to buy yet. Nurture them with helpful follow-up and give them an easy way to book when they're ready, instead of calling them aggressively.",
          ],
          [
            "What lead magnets work best for accounting firms?",
            "Tools that solve one specific problem for your ideal client, like an incorporation savings calculator, a year-end checklist, or a short video explaining a common tax question.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Want me to take a look at your website?",
        text: "I'll look at your site through the eyes of both the 5% and the 95%, and tell you where you're losing people and what I'd add first.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "accounting-firm-client-acquisition-funnel",
    tag: "Conversions",
    title: "Your Firm Doesn't Need More Leads. It Needs a Bottleneck Analysis.",
    date: "October 30, 2026",
    excerpt:
      "Most accounting firms don't have a lead problem. They have a leak. Here's how to measure each stage of your funnel and fix the weakest one.",
    metaTitle: "Accounting Firm Bottleneck Analysis: Find Your Funnel Leak",
    metaDescription:
      "Most accounting firms don't have a lead problem, they have a leak. Measure each stage of your client acquisition funnel and fix the weakest one.",
    image: "/blog-accounting-firm-client-acquisition-funnel.webp",
    imageAlt: "Accounting firm bottleneck analysis: find your funnel leak",
    summary: [
      "Most firms don’t have a lead problem. They have a leak somewhere between the form fill and the signed engagement letter.",
      "Track five stages: leads, connected, booked, attended and signed. The weakest conversion rate is your bottleneck.",
      "For most firms that’s the connect rate. Screen leads, call within minutes, give one person the job and follow up more than once.",
    ],
    content: [
      {
        type: "p",
        text: 'When I get on a call with a managing partner, the first thing I usually hear is "we need more leads." And I get it. But from my experience working with accounting firms, most of them don\'t have a lead problem. They have a leaky bucket.',
      },
      {
        type: "p",
        text: 'The backbone of any marketing strategy is the acquisition process. So before we spend another dollar on Google Ads or SEO, we want to quantify every stage between "someone filled out a form" and "signed engagement letter." That\'s what a bottleneck analysis is. It tells you exactly where clients are falling through the cracks, so you know where to focus your time and your budget.',
      },
      { type: "h2", text: "Leads to clients doesn't paint the full picture" },
      {
        type: "p",
        text: "When I ask a firm how their marketing is going, I usually get two numbers. How many leads came in, and how many became clients.",
      },
      {
        type: "p",
        text: "Now, that ratio tells you something is off. But it doesn't tell you where. A 10% lead-to-client rate could mean your ads are attracting the wrong people. It could mean nobody's calling leads back fast enough. It could mean people book and don't show up, or your consultations just aren't closing. Each of those has a completely different fix, right?",
      },
      {
        type: "p",
        text: "And so what I see time and time again is firms default to the most expensive fix: more leads. More ad spend, more SEO, a new agency. But if the leak is in the middle of your funnel, pouring more leads in at the top simply means more leads fall out the bottom.",
      },
      { type: "h2", text: "The 5 stages of your client acquisition process" },
      {
        type: "p",
        text: "Every firm's process looks a little different, but most follow the same path. What we want to do is track the count at each stage, and the conversion rate from one stage to the next.",
      },
      {
        type: "olist",
        items: [
          [
            "Leads generated.",
            "Anyone who submits a form, calls, or books online.",
          ],
          [
            "Leads connected.",
            "You actually had a live conversation with them. Not a voicemail, not an email that never got a reply.",
          ],
          [
            "Consultations booked.",
            "They agreed to a proper meeting with a partner or manager.",
          ],
          ["Consultations attended.", "They showed up."],
          [
            "Clients signed.",
            "Engagement letter signed, or first invoice paid.",
          ],
        ],
      },
      {
        type: "p",
        text: "The stage with the lowest conversion rate is your bottleneck. That's where your next dollar and your next hour should go.",
      },
      {
        type: "p",
        text: "And you don't need fancy software to start. A simple spreadsheet with the last 90 days of leads and a column for each stage is enough. If your CRM already tracks pipeline stages, even better.",
      },
      { type: "h2", text: "Example: 400 leads, 40 clients" },
      {
        type: "p",
        text: "I recently met with a Toronto firm that had generated roughly 400 leads so far this year and signed around 40 of them. So about a 10% conversion rate. Not terrible, not great, and no clear direction on what to fix.",
      },
      {
        type: "p",
        text: "Now let's break that same year into stages. These stage numbers are just to give you an idea, but this is a pattern I see with firm after firm.",
      },
      {
        type: "table",
        head: ["Stage", "Count", "Conversion from previous stage"],
        rows: [
          ["Leads generated", "400", ""],
          ["Leads connected", "150", "38%"],
          ["Consultations booked", "90", "60%"],
          ["Consultations attended", "72", "80%"],
          ["Clients signed", "40", "56%"],
        ],
      },
      {
        type: "p",
        text: "The bottleneck jumps out right away. Booking, attendance and closing all look healthy. But 250 out of 400 leads never had a real conversation with anyone at the firm.",
      },
      { type: "p", text: "So let's compare two options." },
      {
        type: "p",
        text: "Option A: double the leads. 800 leads at the same rates gets you around 80 clients. But it also roughly doubles your ad spend or content budget.",
      },
      {
        type: "p",
        text: "Option B: fix the connect rate. Let's say we raise it from 38% to 60% and keep everything else the same. Now 400 leads becomes 240 conversations, 144 bookings, around 115 meetings attended and roughly 64 clients.",
      },
      {
        type: "p",
        text: "That's 24 more clients a year from leads you already paid for. And once the bucket stops leaking, Option A becomes a lot more profitable.",
      },
      { type: "h2", text: "How to fix a low connect rate" },
      {
        type: "p",
        text: "From my experience, leads to connected is the biggest bottleneck for most accounting firms. And nine times out of ten, it's not a marketing problem. It's a process problem. Here are four ways we can improve it.",
      },
      {
        type: "p",
        text: "Number one, filter out low-quality leads. If your lead form only asks for first name, last name, email and phone number, it doesn't pre-qualify anyone. So a very simple example: if you only want to work with businesses doing $100,000+ a year, because you know they can afford your services, ask that in the form. I would turn your lead form into a short survey, and use conditional logic to route anyone below that number somewhere else. You'll get fewer leads, but your team spends its time on people who can actually hire you.",
      },
      {
        type: "p",
        text: "Number two, call within minutes, not hours. This one has made the biggest difference with my clients. A Harvard Business Review study found that firms who contacted a lead within an hour were nearly 7 times more likely to qualify that lead than firms that waited even an hour longer. And the reason being is, in a world full of distractions, someone fills out your form while scrolling Instagram or searching on Google. If you call them right away, they're far more likely to pick up. And if they're reaching out to other accountants too, they tend to go with the first one who actually connects with them. You skip the whole bidding war.",
      },
      {
        type: "p",
        text: "Number three, give one person the job. In a lot of firms, a new lead gets manually assigned to whichever partner has capacity, and that partner follows up when they can. That's how leads sit for two days. One of my clients hired a client coordinator whose only job is to call new leads fast and book them with the right partner. Partners stopped chasing leads and went back to doing consultations.",
      },
      {
        type: "p",
        text: "Number four, follow up more than once. Calling a lead once and leaving a voicemail simply isn't enough. You have to balance not pestering them with being persistent and proactive. So build a short follow-up process: a call and a text right away, then a few more touches over the next week by phone, text and email. Most of the leads you think went cold just never picked up the first time.",
      },
      { type: "h2", text: "Fixes for the other stages" },
      {
        type: "p",
        text: "Now, your bottleneck might be somewhere else. Here's where I'd look first at each stage.",
      },
      {
        type: "table",
        head: ["Weak stage", "Likely cause", "First fix to try"],
        rows: [
          [
            "Leads generated",
            "Broad keywords and generic messaging attract price shoppers",
            "Target narrower, high-intent searches and speak to one client type's actual problem",
          ],
          [
            "Connected to booked",
            "The first call feels like a sales pitch",
            "Lead with their situation, then offer a short meeting as the obvious next step",
          ],
          [
            "Booked to attended",
            "Too much time between booking and the meeting",
            "Book within 48 hours, send reminders, and send a short intro video from the accountant they'll meet",
          ],
          [
            "Attended to signed",
            "Unclear pricing, scope or next steps",
            "Show fees and a simple engagement plan in the meeting, then follow up the same day",
          ],
        ],
      },
      {
        type: "p",
        text: "The goal isn't to fix everything at once. Fix the weakest stage, measure again in 60 to 90 days, then move on to the next one.",
      },
      { type: "h2", text: "Track revenue by channel, not just leads" },
      {
        type: "p",
        text: "At the end of the day, leads are a vanity metric. What you really want to know is which channel is bringing in revenue.",
      },
      {
        type: "p",
        text: "Let's say Google shows 10 leads and all 10 closed. Facebook drove 50 leads, but only 2 closed. If you only look at lead volume, Facebook looks like the winner. Look at revenue and it isn't even close. But you won't know that until your leads are tagged and segmented properly.",
      },
      {
        type: "p",
        text: "There are two ways to track where your leads are coming from:",
      },
      {
        type: "list",
        items: [
          'Self-reported attribution. As simple as adding "How did you hear about us?" to your lead form. Letting the person tell you where they found you is a great way to get a general idea.',
          "Data attribution. Tag every marketing channel so your CRM pulls that data in automatically. Then you can see which channel drove the most revenue, not just the most leads.",
        ],
      },
      {
        type: "p",
        text: "I recommend using both. And here's why. Accounting is a high-trust vertical. People are sharing their personal finances with you. So no matter where someone first hears about your firm, a podcast, a LinkedIn post, a referral, they're probably going to Google you or ask ChatGPT before they reach out. Your analytics then gives Google all the credit, and you end up underinvesting in the channel that actually did the work.",
      },
      { type: "h2", text: "What I'd do this week" },
      {
        type: "checklist",
        items: [
          "Pull the last 90 days of leads from your CRM or inbox",
          "Mark each one: connected, booked, attended, signed",
          "Calculate the conversion rate between each stage",
          "Circle the lowest one. That's your bottleneck",
          "Pick one fix for that stage and give it 60 days before you judge it",
        ],
      },
      {
        type: "p",
        text: "And if you can't fill in those columns because nobody tracked whether a lead was ever reached, that's your first finding right there.",
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          [
            "What is a bottleneck analysis for an accounting firm?",
            "It's breaking your client acquisition process into stages (lead, connected, booked, attended, signed) and putting a conversion rate on each one. The stage with the weakest rate is your bottleneck, and it's usually the cheapest place to win more clients.",
          ],
          [
            "What's a good lead-to-client conversion rate for an accounting firm?",
            "It depends a lot on the service and where the lead came from. Referrals close much higher than cold paid leads. So instead of chasing an industry average, compare your own stages against each other and track the trend over time.",
          ],
          [
            "How fast should an accounting firm respond to a new lead?",
            "As fast as possible, ideally within minutes. Research published in Harvard Business Review found firms that responded within an hour were nearly 7 times more likely to qualify the lead than firms that waited longer.",
          ],
          [
            "Should I spend more on ads if my firm isn't getting enough clients?",
            "Not until you know where your funnel is leaking. If most of your leads never get a real conversation, more ad spend just means more wasted leads.",
          ],
          [
            "How do I know which marketing channel is bringing in clients?",
            "Ask every lead how they heard about you, and tag your campaigns so your CRM records the source. Then look at signed clients and revenue by channel, not just lead volume.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Want me to take a look at your numbers?",
        text: "Send me your last 90 days of lead data and I'll show you where clients are slipping through the cracks. If your funnel is already in great shape, I'll tell you that too.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "sell-corporate-tax-services",
    tag: "Sales",
    title: "Selling Corporate Tax? Fix Your Offer Before Your Marketing",
    date: "October 16, 2026",
    excerpt:
      "Corporate tax is a commodity, so ads and SEO alone won't make you stand out. Here's how to position and build an offer that wins clients.",
    metaTitle: "How to Sell More Corporate Tax Clients: Offer First",
    metaDescription:
      "Corporate tax is a commodity, so ads and SEO alone won't make you stand out. Here's how accounting firms can position and build an offer that wins clients.",
    image: "/blog-sell-corporate-tax-services.webp",
    imageAlt: "Selling corporate tax: fix your offer before your marketing",
    summary: [
      "Corporate tax is a commodity, so the channel you pick matters less than your positioning and your offer.",
      "The more commoditized your service, the more aggressive your offer needs to be. A niche makes your service less commoditized.",
      "Tie any discount to recurring work like monthly bookkeeping, and match the offer to how buyers arrive on each channel.",
    ],
    content: [
      {
        type: "p",
        text: "So you want more corporate tax clients. Most firms jump straight to the channel. Should we run Google Ads? Should we do SEO, LinkedIn, Facebook?",
      },
      {
        type: "p",
        text: "But the reality is, before we decide how to sell corporate tax, we need to decide two things first: our positioning and our offer. Corporate tax is one of the most commoditized services an accounting firm sells. And the more commoditized a service is, the more compelling your offer needs to be. If you skip that step, it doesn't matter which channel you pick.",
      },
      { type: "h2", text: "Why corporate tax is a commodity" },
      {
        type: "p",
        text: "From the business owner's point of view, a corporate tax return (a T2 in Canada, a Form 1120 or 1120-S in the US) looks the same no matter who files it. It's due once a year, it needs to be accurate, and at the end of the day the result is a filed return.",
      },
      {
        type: "p",
        text: "Now, you know the difference between a careful preparer and a careless one. Your prospect usually doesn't. So when they compare three firms, they compare the only things they can actually see: price, how fast you get back to them, and how easy you seem to work with.",
      },
      {
        type: "p",
        text: "That's what commoditized means. It doesn't mean the work is easy. It means the buyer can't tell the providers apart. And when they can't tell you apart, they go with the cheapest option, or the first firm that calls them back.",
      },
      {
        type: "p",
        text: 'When I\'ve audited Google Ads accounts, I\'ve seen this time and time again. Every firm is bidding on the same broad keywords, "corporate tax accountant," "small business accountant," and every ad says the same thing: book a free consultation. The cost per click keeps going up, and the only people clicking are price shoppers.',
      },
      {
        type: "h2",
        text: "The two dials: how commoditized is your service, and how aggressive is your offer?",
      },
      { type: "p", text: "The way I like to explain it is with two sliders." },
      { type: "dials" },
      {
        type: "p",
        text: "The further left your service sits on the first slider, the further left your offer needs to sit on the second.",
      },
      {
        type: "p",
        text: "Let's say you're one of a handful of firms that handles cross-border tax for US citizens living in Canada. \"Book a free consultation\" is enough. The prospect doesn't have many options, and they're already motivated to find you. That's a differentiated service, so a conservative offer works.",
      },
      {
        type: "p",
        text: "Now compare that to corporate tax. A business owner can find 200 firms in their city that file corporate returns. \"Book a free consultation\" gives them no reason to choose you, because everyone's offering that. So your offer has to do the differentiating that your service can't.",
      },
      {
        type: "table",
        head: ["", "Conservative offer", "Aggressive offer"],
        rows: [
          [
            "Differentiated service",
            "Works. A consultation is enough",
            "Usually leaves money on the table",
          ],
          [
            "Commoditized service",
            "Struggles. You blend in with every other firm",
            "Works. The offer gives them a reason to pick you",
          ],
        ],
      },
      {
        type: "p",
        text: "Most firms selling corporate tax are sitting in the bottom-left box. And that's the box where marketing feels expensive and nothing seems to work.",
      },
      { type: "h2", text: "Step 1: Positioning comes before the offer" },
      {
        type: "p",
        text: "There are two ways out of that bottom-left box. You can make your offer more aggressive, or you can make your service less commoditized. The second one is cheaper, so that's where I'd start.",
      },
      {
        type: "p",
        text: 'The days of being a general accountant are over. Positioning simply means choosing who your corporate tax service is for. "Corporate tax for small businesses" is a commodity. "Corporate tax for incorporated dentists" or "corporate tax for construction contractors" isn\'t, at least not to a dentist or a contractor.',
      },
      {
        type: "p",
        text: "I have a client who focuses on crypto investors and day traders. We tested a few angles, found there was a huge market opportunity there, and he went all in on it. Not many firms knew how to serve that client, so he wasn't competing with every accountant in town anymore.",
      },
      { type: "p", text: "A niche does three things for you:" },
      {
        type: "list",
        items: [
          "It changes who you're competing with. Instead of every firm in your city, you're competing with the few that actually speak that industry's language.",
          'It makes your messaging a lot sharper. People don\'t care who you are until they know you can help them. A niche lets you talk about their specific problems, like holding company structures or subcontractor payments, instead of generic "tax services."',
          'It makes your ads cheaper. Niche keywords usually have a lower cost per click and much higher intent than broad ones like "corporate tax accountant."',
        ],
      },
      {
        type: "p",
        text: "And you don't have to turn everyone else away. You just lead with one audience in your marketing.",
      },
      { type: "h2", text: "Step 2: Build an offer worth choosing" },
      {
        type: "p",
        text: "A compelling offer removes the reasons a business owner would hesitate or keep shopping around. For corporate tax, those reasons are almost always the same. They don't know what it's going to cost. They're worried switching accountants will be a hassle. And they're not sure you'll be any better than who they have now.",
      },
      {
        type: "p",
        text: 'Here\'s a real example. One of my bookkeeping clients was getting lost in the sea of "free consultation" offers. So we ran an offer of two months of free bookkeeping when the client committed to eight months. That one change helped separate him from every other firm in his market.',
      },
      {
        type: "p",
        text: "Here are the levers I see work, from most conservative to most aggressive:",
      },
      {
        type: "table",
        head: ["Lever", "What it solves", "Example"],
        rows: [
          [
            "Flat, published fee",
            "Fear of an open-ended bill",
            '"One flat fee for your corporate return, quoted before we start"',
          ],
          [
            "Speed promise",
            "Fear of being ignored",
            '"Your quote within 48 hours of sending us your books"',
          ],
          [
            "Done-for-you switching",
            "Hassle of changing accountants",
            '"We request your files from your previous accountant"',
          ],
          [
            "Bundled value",
            "Feeling of paying for a form",
            "Year-end planning meeting included with every return",
          ],
          [
            "Reduced first year",
            "Risk of trying someone new",
            "Discounted first return when they sign on for monthly bookkeeping",
          ],
          [
            "Free add-on",
            "No reason to pick you over others",
            "Prior-year bookkeeping catch-up included with an annual engagement",
          ],
        ],
      },
      {
        type: "p",
        text: "You don't need all six. Pick the one or two that answer your ideal client's biggest hesitation, and make that the headline of every ad, landing page and sales call.",
      },
      {
        type: "p",
        text: "And you'll notice the more aggressive options all pair the return with something recurring. That's on purpose. The corporate return gets your foot in the door. Monthly bookkeeping, payroll or advisory is where the relationship actually pays you back.",
      },
      { type: "h2", text: "Example: is an aggressive offer worth it?" },
      {
        type: "p",
        text: "A lot of partners worry that a discount or a free add-on means giving work away. So let's actually run the numbers on one client. These are just round numbers to give you an idea, not market rates.",
      },
      {
        type: "p",
        text: "Let's say your corporate return fee is $2,500, and monthly bookkeeping is $400.",
      },
      {
        type: "p",
        text: 'Conservative offer: "Book a free consultation." A client who signs pays $2,500 for the return. And a lot of these clients only ever buy the return.',
      },
      {
        type: "p",
        text: 'Aggressive offer: "First year\'s corporate return at $1,500 when you start monthly bookkeeping."',
      },
      {
        type: "table",
        head: ["", "Conservative", "Aggressive"],
        rows: [
          ["Year 1 return fee", "$2,500", "$1,500"],
          ["Year 1 bookkeeping", "$0", "$4,800"],
          ["Year 1 total", "$2,500", "$6,300"],
          ["Year 2 total", "$2,500", "$7,300"],
        ],
      },
      {
        type: "p",
        text: "So you gave up $1,000 on the first return, and gained a client worth almost three times as much in year one. The real question isn't whether you can afford the discount. It's whether you have the capacity to deliver the bookkeeping well.",
      },
      { type: "h2", text: "Step 3: Match the offer to the channel" },
      {
        type: "p",
        text: "Now, once your positioning and offer are locked in, the channel decides how much work your offer has to do.",
      },
      {
        type: "table",
        head: ["Channel", "How buyers arrive", "What the offer needs to do"],
        rows: [
          [
            "Google Ads",
            "Actively searching, comparing several firms",
            "Win the comparison. Lead with your niche and your strongest lever in the headline",
          ],
          [
            "SEO and AI search",
            "Researching, often not ready to hire",
            "Prove expertise for your niche. Use a soft next step like a checklist or calculator alongside the consultation",
          ],
          [
            "Facebook and Instagram",
            "Not looking for an accountant right now",
            "Interrupt with a specific problem, then make saying yes feel low-risk. This is where aggressive offers matter most",
          ],
          [
            "LinkedIn",
            "Owners and finance leads, longer decision cycles",
            "Lean on positioning and content. Offers can be more conservative here",
          ],
        ],
      },
      {
        type: "p",
        text: "The biggest mistake I see is running the same \"book a consultation\" message everywhere. On Google, it's competing with ten other ads that say the exact same thing. On Facebook, you're asking someone who wasn't even thinking about taxes to book a meeting. Neither one works well.",
      },
      {
        type: "p",
        text: "Google Ads still works, by the way. But the playbook has changed. You have to be very particular about the keywords you go after, and your offer has to stand out in the ad itself.",
      },
      { type: "h2", text: "Where aggressive offers go wrong" },
      {
        type: "p",
        text: "Now, of course, aggressive doesn't mean reckless. A few guardrails I'd keep in mind:",
      },
      {
        type: "list",
        items: [
          "Don't compete on price alone. \"Cheapest corporate returns in town\" attracts the clients who'll leave the second someone undercuts you. Tie any discount to a longer relationship.",
          "Never promise tax outcomes. Give certainty on price, speed and process. Never on how much tax someone will save or what the CRA or IRS will do.",
          "Check your advertising rules. CPA bodies in Canada and state boards of accountancy in the US have rules around advertising, testimonials and fee claims. Run your offer by them before it goes live.",
          "Know your capacity. An offer that works can bring in more clients than your team can handle well during tax season. Set a cap if you need to.",
          "Be upfront about the fine print. If the first-year rate depends on a 12-month bookkeeping commitment, say that clearly. Accounting is a high-trust vertical, and surprises at signing kill that trust fast.",
        ],
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          [
            "How can an accounting firm get more corporate tax clients?",
            "Start with your positioning and your offer, not the marketing channel. Pick a niche you can speak to directly, then build an offer that removes the biggest reason those business owners hesitate, which is usually unclear pricing or the hassle of switching.",
          ],
          [
            "Why aren't Google Ads working for corporate tax?",
            'Usually it\'s because everyone is bidding on the same broad keywords, like "corporate tax accountant," with the same free consultation offer. Niche keywords and a stronger offer in the ad itself tend to bring in cheaper, better-fit leads.',
          ],
          [
            "Should accounting firms discount corporate tax returns?",
            "Only when the discount is tied to something recurring, like monthly bookkeeping. A standalone discount mostly attracts price shoppers.",
          ],
          [
            "What makes an accounting firm's offer compelling?",
            "It answers the client's biggest hesitation before they even ask. For corporate tax, that's usually a clear flat fee, a fast turnaround, help switching from their old accountant, or extra value like a planning meeting.",
          ],
          [
            "Is positioning or the offer more important?",
            "Positioning comes first, because it's cheaper. The less commoditized your service looks to your ideal client, the less aggressive your offer needs to be.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Not sure where your offer sits?",
        text: "Send me your current corporate tax landing page or ad, and I'll tell you honestly where it sits on both dials and what I'd change first.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "gbp-phone-calls",
    tag: "SEO/AEO",
    title: "Generate More Accounting Phone Calls",
    date: "September 18, 2026",
    excerpt:
      "Extend your listed hours into the evening, fix a few profile settings and handle after-hours calls, and your Google Business Profile can send your accounting firm more phone calls.",
    metaDescription: "Extend your evening hours, fix a few profile settings and handle after-hours calls to get more phone calls from your Google Business Profile.",
    image: phoneCalls,
    imageAlt: "Generate more accounting phone calls",
    content: [
      {
        type: "p",
        text: "If you would like to generate more phone calls to your accounting firm, leveraging your Google Business Profile is the easiest way.",
      },
      {
        type: "h2",
        text: "How to Get More Phone Calls From Your Google Business Profile as an Accounting Firm",
      },
      {
        type: "p",
        text: "If you want more phone calls from your accounting firm's Google Business Profile, you do not need a complicated strategy or a new tool. In many cases, a small adjustment can make a meaningful difference when it is done correctly.",
      },
      {
        type: "p",
        text: "One of the simplest and most overlooked changes is extending your listed office hours into the evening.",
      },
      {
        type: "p",
        text: "At first glance, this sounds almost too basic to matter. In practice, it works surprisingly well, especially for accounting firms during peak season.",
      },
      { type: "h2", text: "Why Evening Hours Matter More Than You Think" },
      {
        type: "p",
        text: "Most business owners and individuals do not search for an accountant in the middle of their workday. They search after hours.",
      },
      {
        type: "p",
        text: "Evenings are when people finally sit down, look at their finances, and realize something needs to be done. That is when tax stress shows up. That is when urgency kicks in.",
      },
      {
        type: "p",
        text: "If your Google Business Profile shows that you are open while most other firms are closed, you immediately stand out. You are not competing with every firm in your city. You are competing with the few that are available at that moment.",
      },
      {
        type: "p",
        text: "This matters because many users filter results by “open now.” Google also tends to prioritize listings that are available at the time of the search. When your profile shows as open, you increase both your visibility and your likelihood of getting the call.",
      },
      { type: "h2", text: "Why This Works Even Better During Tax Season" },
      {
        type: "p",
        text: "During tax season, search behavior becomes even more skewed toward evenings and late hours.",
      },
      {
        type: "p",
        text: "Late filers and overwhelmed business owners often look for help outside of normal business hours. When they reach out, they usually have higher urgency and a stronger intent to speak with someone immediately.",
      },
      {
        type: "p",
        text: "Being available during those moments positions your firm as responsive and accessible. You are meeting prospects where they already are, instead of expecting them to adapt to your schedule.",
      },
      {
        type: "p",
        text: "For appointment based firms, this can be a quiet advantage that compounds over a few weeks.",
      },
      {
        type: "h2",
        text: "Availability Only Works If Calls Are Handled Properly",
      },
      { type: "p", text: "There is an important caveat." },
      {
        type: "p",
        text: "Extending your hours only works if calls are actually answered or properly routed. Showing as open and letting calls go to voicemail defeats the purpose and can hurt trust.",
      },
      {
        type: "p",
        text: "If you decide to extend your hours, you need a plan for handling after hours calls. That might mean using a call center, outsourcing call handling, or setting up a system that captures and qualifies inquiries properly.",
      },
      {
        type: "p",
        text: "The goal is not to have a partner working late every night. The goal is to make sure prospects feel acknowledged when they reach out.",
      },
      { type: "h2", text: "A Real Example From Tax Season" },
      { type: "p", text: "This is not theoretical." },
      {
        type: "p",
        text: "During the last tax season, an accounting firm tested extended evening hours on their Google Business Profile and paired it with proper after hours call handling.",
      },
      {
        type: "p",
        text: "Over a short period, that single change resulted in:",
      },
      {
        type: "list",
        items: [
          "Eight additional personal tax related clicks",
          "Three new self employed clients",
          "One corporate client",
        ],
      },
      {
        type: "p",
        text: "No new ads. No website redesign. Just better availability at the right time.",
      },
      { type: "h2", text: "One Rule You Should Not Ignore" },
      { type: "p", text: "This strategy is not for every business." },
      {
        type: "p",
        text: "Only use this if your firm operates on an appointment basis.",
      },
      {
        type: "p",
        text: "If you run a walk in office or any business where clients physically show up without booking ahead, do not do this. You do not want people arriving when your doors are closed.",
      },
      {
        type: "p",
        text: "For firms that book consultations, however, this is a low risk test, especially during peak season.",
      },
      { type: "h2", text: "Other Profile Settings That Drive Calls" },
      {
        type: "p",
        text: "Hours are only one lever. If you want more phone calls from your Google Business Profile, check these settings too, because each one affects whether a searcher picks up the phone.",
      },
      {
        type: "list",
        items: [
          "Primary category. Choose the one that matches your main service, such as Tax Preparation Service or Accountant, and add secondary categories only if they are true.",
          "Phone number. Use a number that is answered by a person or a call handling service, and keep it identical to the number on your website.",
          "Services list. Add each service you offer, with a one or two sentence description, so Google can match you to more searches.",
          "Business description. Say who you help and where, in plain language, without stuffing keywords.",
          "Photos. A real photo of your team or office builds trust before anyone calls.",
        ],
      },
      { type: "h2", text: "Reviews Decide Who Gets the Call" },
      {
        type: "p",
        text: "When two firms are both open, the one with more recent, specific reviews usually gets the call. Ask every happy client for a review while the work is fresh, and ask them to mention the service you provided. A review that says you helped with an overdue tax return is more useful than one that only says great service.",
      },
      {
        type: "p",
        text: "Reply to every review, including the occasional bad one. Replies are public, and prospects read them to see how you treat people.",
      },
      { type: "h2", text: "Track the Calls You Get" },
      {
        type: "p",
        text: "You cannot improve what you do not measure. Your profile's performance report shows how many people called, requested directions or visited your website. Check it before you change your hours and again two to four weeks after, so you know whether the change helped.",
      },
      {
        type: "p",
        text: "Also check whether the calls turn into consultations. A call that goes to voicemail is a lost lead, so log answered and missed calls for a few weeks. If you are missing a lot of them, fix call handling before you do anything else.",
      },
      { type: "h2", text: "Where This Fits in Your Local Marketing" },
      {
        type: "p",
        text: "A strong Google Business Profile helps you show up in the map results, but it works best alongside a website that ranks for your services and ads that capture people ready to book. If you want help with that, see our Google SEO service and Google Ads service.",
      },
      { type: "h2", text: "Final Thought" },
      {
        type: "p",
        text: "Most firms compete by doing more. More ads. More content. More complexity.",
      },
      {
        type: "p",
        text: "Sometimes, the easier win is simply being available when others are not.",
      },
      {
        type: "p",
        text: "If your firm relies on booked consultations and you want more phone calls from your Google Business Profile, testing extended hours during peak periods is worth your attention. You may be surprised how many additional leads come in from a small, intentional change.",
      },
    ],
  },
  {
    slug: "selling-bookkeeping-services",
    tag: "Sales",
    title: "How To Sell Bookkeeping Services",
    date: "September 4, 2026",
    excerpt:
      "Selling bookkeeping is getting harder. With AI technology, more local competition and offshore competition, how do you compete in this market? Today I will show you how.",
    metaDescription: "Bookkeeping is a crowded market. Learn how to pick a niche, lead with expertise and price your services so you stop competing on cost.",
    image: sellBookkeeping,
    imageAlt: "How to sell bookkeeping services",
    content: [
      {
        type: "p",
        text: "Selling bookkeeping is getting harder. With AI technology, more local competition and offshore competition, how do you compete in this market? Today I will show you how.",
      },
      {
        type: "h2",
        text: "Why Leading With Bookkeeping Makes It Harder to Get Bookkeeping Clients",
      },
      {
        type: "p",
        text: "If you want more bookkeeping clients, this may sound counterintuitive, but leading with bookkeeping is often the reason growth feels slow, expensive, and frustrating.",
      },
      {
        type: "p",
        text: "Bookkeeping is one of the first services most firms promote. It feels straightforward. Every business needs it. It seems like an easy entry point.",
      },
      {
        type: "p",
        text: "In reality, bookkeeping has become highly commoditized. When prospects think about bookkeeping, they immediately think about price. That is why so many small businesses outsource it overseas or ask for a monthly fee before you have even had a real conversation.",
      },
      { type: "p", text: "The issue is not demand. The issue is positioning." },
      { type: "h2", text: "The Hidden Cost of Selling a Commodity" },
      {
        type: "p",
        text: "When you advertise bookkeeping as your primary service, you are entering one of the most competitive markets in professional services.",
      },
      {
        type: "p",
        text: "You are not just competing with local firms. You are competing with national providers, software companies, and overseas teams offering the same service at a fraction of the cost.",
      },
      {
        type: "p",
        text: "As competition increases, acquisition costs rise. It is not unusual for the cost to acquire a bookkeeping client to land somewhere between five hundred and fifteen hundred dollars, depending on your market.",
      },
      { type: "p", text: "Now compare that to the average bookkeeping fee." },
      {
        type: "p",
        text: "If you are charging two hundred to four hundred dollars per month, the payback period quickly becomes uncomfortable. That is especially true if clients churn early or treat bookkeeping as a replaceable expense.",
      },
      {
        type: "p",
        text: "This is where marketing economics break down. You end up working harder, spending more, and waiting longer just to break even.",
      },
      { type: "h2", text: "Why Price Becomes the First Question" },
      {
        type: "p",
        text: "When bookkeeping leads your messaging, prospects assume the service is interchangeable.",
      },
      {
        type: "p",
        text: "They are not asking about your process, your experience, or your judgment. They are asking how much it costs. That puts you in a defensive position from the very first interaction.",
      },
      {
        type: "p",
        text: "Once the conversation is framed around price, it is difficult to shift it back to value. You end up justifying your fees instead of explaining your impact.",
      },
      {
        type: "p",
        text: "This dynamic is not a reflection of your skill. It is a consequence of how the service is positioned.",
      },
      { type: "h2", text: "Lead With Authority, Not Labor" },
      {
        type: "p",
        text: "A more effective approach is to lead with services that signal expertise and judgment.",
      },
      {
        type: "p",
        text: "High value offerings such as tax strategy, industry specific advisory, outcome focused bookkeeping, or business valuation position your firm around thinking, not just execution.",
      },
      {
        type: "p",
        text: "These services attract a different type of prospect. They come with clearer problems, higher urgency, and a greater willingness to pay for expertise.",
      },
      {
        type: "p",
        text: "When authority leads the relationship, bookkeeping becomes easier to sell, not harder. It is no longer a standalone service. It is part of a broader solution.",
      },
      { type: "h2", text: "Better Leads, Easier Sales Conversations" },
      {
        type: "p",
        text: "Leading with authority changes the quality of your inbound inquiries.",
      },
      {
        type: "p",
        text: "Prospects are more qualified. They are less focused on price and more focused on outcomes. Sales conversations become simpler because you are not trying to convince someone that your service is worth it.",
      },
      { type: "p", text: "You are explaining how you help." },
      {
        type: "p",
        text: "This shift also gives you room to compete on value instead of price. You are no longer in a race to the bottom. You are in a position to choose the right clients and structure engagements that make sense for your firm.",
      },
      { type: "h2", text: "Where Bookkeeping Fits" },
      {
        type: "p",
        text: "Bookkeeping is still important. It just should not define the relationship.",
      },
      {
        type: "p",
        text: "When positioned correctly, bookkeeping supports trust, retention, and long term value. It becomes part of a system rather than the headline.",
      },
      {
        type: "p",
        text: "Firms that grow sustainably understand this distinction. They use authority driven services to attract the right clients, then layer in bookkeeping where it strengthens the relationship.",
      },
      { type: "h2", text: "Pick a Specific Client, Not a Service" },
      {
        type: "p",
        text: "The fastest way out of the commodity trap is to stop selling bookkeeping to everyone. A firm that says it does bookkeeping for small businesses is competing with every freelancer, offshore team and software add-on in its city. A firm that says it does bookkeeping for ecommerce sellers, or for contractors, or for therapists in private practice is competing with almost nobody.",
      },
      {
        type: "p",
        text: "A niche does three things for you. Your messaging gets sharper, because you know the exact problems that client has. Your referrals get easier, because people can describe you in one sentence. And your pricing holds up, because the prospect is buying someone who understands their books, not just someone who can enter transactions.",
      },
      { type: "h2", text: "What to Say on the First Call" },
      {
        type: "p",
        text: "When a prospect opens with \u201Cwhat do you charge for bookkeeping?\u201D, the worst move is to answer immediately. A number with no context turns the call into a price comparison.",
      },
      {
        type: "list",
        items: [
          "Ask what prompted them to look for help now. The answer is usually a deadline, a tax scare, a lender request or a messy year-end.",
          "Ask what happens if nothing changes. This is where they say the real cost out loud.",
          "Ask what a good outcome looks like in six months.",
          "Only then explain what you would do and what it costs.",
        ],
      },
      {
        type: "p",
        text: "By the time you quote, the conversation is about the problem you solve. The price becomes one part of a decision, not the whole decision.",
      },
      { type: "h2", text: "Pricing Without Racing to the Bottom" },
      {
        type: "p",
        text: "You will not win a fight against software and offshore teams on price, so do not fight it. Package the work so that the price reflects an outcome: clean books every month, a year-end that does not turn into a scramble, and someone who answers when a question comes up.",
      },
      {
        type: "list",
        items: [
          "Use a monthly fee with a clear scope instead of hourly billing.",
          "Put cleanup work in its own one-time fee so the ongoing price stays fair.",
          "Add tax planning or advisory touchpoints to the plan so the client sees more than data entry.",
          "Be willing to turn down clients who only want the cheapest option.",
        ],
      },
      { type: "h2", text: "Where the Right Clients Come From" },
      {
        type: "p",
        text: "Positioning only helps if the right people see it. For most bookkeeping firms that means two channels working together: Google Ads aimed at people already searching for help, and a website that speaks directly to your niche. If you want the full channel breakdown, read [how to get bookkeeping clients](/blog/how-to-get-bookkeeping-clients). If you want a team to run the ads for you, see our Google Ads for accounting firms service.",
      },
      { type: "h2", text: "Final Thought" },
      {
        type: "p",
        text: "If your goal is to get more bookkeeping clients without burning your budget or racing competitors to the lowest price, the answer is not better bookkeeping ads.",
      },
      { type: "p", text: "It is better positioning." },
      {
        type: "p",
        text: "Lead with expertise. Let bookkeeping support the relationship.",
      },
    ],
  },
  {
    slug: "selling-tax-services",
    tag: "Sales",
    title: "How To Sell Tax Services",
    date: "August 21, 2026",
    excerpt:
      "Selling tax services is the best way to differentiate yourself in the market, as there are many angles you can take. Tax solutions vary based on industry, demographic, individual, and much more.",
    metaDescription: "Selling tax services is the best way to stand out. Learn the angles, by industry and client type, that help your firm win better clients.",
    image: sellTax,
    imageAlt: "How to sell tax services",
    content: [
      {
        type: "p",
        text: "Selling tax services is the best way to differentiate yourself in the market, as there are many angles you can take. Tax solutions vary based on industry, demographic, individual, and much more.",
      },
      {
        type: "h2",
        text: "Stop Selling Accounting Services. Start Selling Protection.",
      },
      {
        type: "p",
        text: "If you are trying to grow your accounting firm by leading with bookkeeping or general advisory, you may not be doing anything wrong. But you are making growth harder than it needs to be.",
      },
      {
        type: "p",
        text: "Many firms assume that bookkeeping is the logical entry point. It feels safe. It feels ongoing. It feels like something everyone needs. In practice, it is one of the most competitive, price sensitive, and exhausting services to scale through marketing.",
      },
      {
        type: "p",
        text: "There is another way to position your firm that produces higher returns, faster results, and far less friction.",
      },
      { type: "p", text: "That shift is leading with tax." },
      {
        type: "p",
        text: "Not tax as a technical service, but tax as protection.",
      },
      {
        type: "p",
        text: "Firms that make this shift tend to see stronger response from prospects, higher perceived value, and better downstream opportunities for additional services. In fact, some of the most successful firms we have worked with saw returns north of 2500 percent after repositioning around tax as their primary growth lever.",
      },
      { type: "p", text: "Here is why this approach works so well." },
      { type: "h2", text: "Tax Gives You a Common Enemy" },
      {
        type: "p",
        text: "Let us be honest. Very few people feel neutral about the IRS or the CRA. Most actively dislike dealing with them.",
      },
      {
        type: "p",
        text: "Deadlines. Penalties. Letters in the mail. Unclear rules. The feeling that one mistake can cost you real money.",
      },
      {
        type: "p",
        text: "When you lead with tax, you are no longer positioning yourself as just another accounting vendor. You are positioning yourself as the protector. The buffer. The professional standing between your client and a system they do not trust or fully understand.",
      },
      { type: "p", text: "That framing matters." },
      {
        type: "p",
        text: "Instead of being seen as an expense, your service starts to feel like an investment. You are not selling reports or compliance. You are selling defense, guidance, and certainty in an area where people feel exposed.",
      },
      {
        type: "p",
        text: "This shift alone changes how clients evaluate your fees. Protection is easier to justify than administration. It also gives you permission to charge more without feeling like you are constantly negotiating.",
      },
      { type: "h2", text: "Tax Activates Real Emotional Triggers" },
      {
        type: "p",
        text: "Most accounting services are rational purchases. Tax is emotional.",
      },
      {
        type: "p",
        text: "Tax is one of the few areas of finance that genuinely keeps people up at night. The urgency already exists. You do not need to convince prospects that they have a problem. They already know something is at stake.",
      },
      {
        type: "p",
        text: "They worry about overpaying. They worry about missing something. They worry about penalties, audits, and letters they do not fully understand.",
      },
      {
        type: "p",
        text: "When someone hires you for tax, they are not just buying a service. They are buying peace of mind.",
      },
      {
        type: "p",
        text: "There are a few core emotions that show up again and again in tax related conversations.",
      },
      {
        type: "p",
        text: "Stress is usually the dominant driver. Deadlines pile up quickly, documents are scattered, and the pressure builds as filing dates approach.",
      },
      {
        type: "p",
        text: "Anxiety often follows. Many people worry about owing money, making mistakes, or discovering issues from prior years that they did not even know existed.",
      },
      {
        type: "p",
        text: "Overwhelm is common, especially for business owners. Receipts, statements, payroll, and constantly changing rules create a feeling of being out of control.",
      },
      {
        type: "p",
        text: "Confusion plays a big role as well. Most people do not know what applies to them, which deductions they qualify for, or whether they are missing opportunities to reduce their liability.",
      },
      {
        type: "p",
        text: "Fear is always in the background. Fear of penalties, interest, audits, and unwanted attention from tax authorities pushes people to seek help quickly.",
      },
      {
        type: "p",
        text: "When your marketing and sales speak directly to these emotions, tax becomes one of the easiest services to generate demand for.",
      },
      { type: "h2", text: "Tax Creates Stickier Client Relationships" },
      {
        type: "p",
        text: "When you take on a tax client, you gain access to their financial reality.",
      },
      {
        type: "p",
        text: "You see their books. You understand their income structure. You learn their history. You see where things are clean and where they are not.",
      },
      {
        type: "p",
        text: "That level of visibility naturally opens the door to other services.",
      },
      {
        type: "p",
        text: "Bookkeeping becomes easier to position when you already understand their numbers. Payroll becomes more relevant when you see how they are compensating themselves or their team. Advisory, audit support, and planning all become more natural conversations because they are grounded in real data.",
      },
      {
        type: "p",
        text: "As clients add more services, the relationship becomes stickier. Their business or personal finances start to run through your systems. Switching providers becomes costly, time consuming, and risky.",
      },
      {
        type: "p",
        text: "From the client's perspective, staying with you feels easier than starting over somewhere else. From your perspective, lifetime value increases without needing to constantly acquire new clients.",
      },
      {
        type: "p",
        text: "This is one of the most overlooked advantages of leading with tax.",
      },
      { type: "h2", text: "Tax Makes Niching Easier and More Credible" },
      {
        type: "p",
        text: "Tax laws are complex and highly dependent on industry, location, revenue, and structure. That complexity works in your favor.",
      },
      {
        type: "p",
        text: "It is far easier to position yourself as a specialist when tax is at the center of your offering. Saying you are the tax expert for tech founders, real estate investors, contractors, or medical professionals immediately communicates value.",
      },
      { type: "p", text: "Compare that to saying you do general bookkeeping." },
      {
        type: "p",
        text: "Specialization reduces competition. It sharpens your messaging. It makes your marketing clearer and your sales conversations shorter.",
      },
      {
        type: "p",
        text: "Prospects are far more likely to trust a firm that understands the specific tax issues of their industry than one that claims to do everything for everyone.",
      },
      {
        type: "p",
        text: "Tax gives you a natural lane to stand out without trying to be louder than everyone else.",
      },
      { type: "h2", text: "Tax Has Clear, Measurable Success Metrics" },
      {
        type: "p",
        text: "One of the reasons tax works so well as a lead service is that success is easier to demonstrate.",
      },
      {
        type: "p",
        text: "Many accounting services deliver value over time, but it can be difficult for clients to see or quantify that value clearly. Tax, by contrast, is much more concrete.",
      },
      {
        type: "p",
        text: "Clients understand deadlines. They understand penalties. They understand savings.",
      },
      {
        type: "p",
        text: "There are simple questions you can answer that immediately reinforce your value.",
      },
      {
        type: "list",
        items: [
          "Did you file on time?",
          "Did you help them avoid penalties or interest?",
          "Did you reduce their tax liability?",
          "Did you identify savings they would have missed on their own?",
        ],
      },
      {
        type: "p",
        text: "These are quick wins that build trust early. They also create long term wins you can reference year after year. Over time, clients associate your firm with protection, competence, and financial relief.",
      },
      {
        type: "p",
        text: "That trust makes every future recommendation easier.",
      },
      { type: "h2", text: "The Bigger Picture" },
      {
        type: "p",
        text: "Leading with tax is not about abandoning bookkeeping, payroll, or advisory services. It is about choosing a stronger front door.",
      },
      {
        type: "p",
        text: "Tax attracts attention faster. It comes built in urgency. It taps into real emotions. It positions your firm as a protector rather than a vendor.",
      },
      {
        type: "p",
        text: "For firms looking to scale through marketing, this shift often simplifies everything. Messaging becomes clearer. Lead quality improves. Sales conversations feel more natural. Backend services become easier to sell.",
      },
      {
        type: "p",
        text: "If growth has felt harder than it should be, it may not be your execution. It may be what you are leading with.",
      },
      {
        type: "p",
        text: "Sometimes, the most effective change is not doing more. It is repositioning what you already do around what your clients care about most.",
      },
    ],
  },
  {
    slug: "accounting-marketing-agency",
    tag: "Strategy",
    title: "Accountants: Before Hiring A Marketing Agency",
    date: "August 7, 2026",
    excerpt:
      "Before hiring a marketing agency for your accounting firm, here are a few questions you should keep in your back pocket the next time you're having a conversation with one.",
    metaTitle: "Questions to Ask Before Hiring a Marketing Agency (for Accountants)",
    metaDescription: "Questions to ask before you hire a marketing agency for your accounting firm, so you can spot real expertise and avoid wasted spend.",
    image: firmAgency,
    imageAlt: "Accountants: before hiring a marketing agency",
    content: [
      {
        type: "p",
        text: "Before hiring a marketing agency for your accounting firm, here are a few questions you should keep in your back pocket the next time you're having a conversation with one.",
      },
      {
        type: "h2",
        text: "Before You Hire a Marketing Agency for Your Accounting Firm, Read This",
      },
      {
        type: "p",
        text: "If you own or manage an accounting firm, there is a good chance you have been approached by more marketing agencies than you can remember. Some reach out by email. Others by LinkedIn. A few by referral. Almost all of them promise some version of the same thing: more leads, more clients, and predictable growth.",
      },
      {
        type: "p",
        text: "On the surface, it sounds appealing. In reality, hiring a marketing agency is one of the easiest ways to waste money if you choose the wrong partner. Not because marketing does not work, but because professional services firms operate very differently from most businesses agencies are used to working with.",
      },
      {
        type: "p",
        text: "Accounting is built on trust, timing, and reputation. Your clients are not impulse buyers. They are cautious, risk aware, and often dealing with sensitive financial decisions. That makes marketing more nuanced than simply driving traffic or generating form fills.",
      },
      {
        type: "p",
        text: "Before you commit to any agency, it is worth slowing down and asking better questions. The answers will tell you whether the agency understands your world or whether you are about to pay for their learning curve.",
      },
      { type: "h2", text: "1. Can They Connect You With Firms Like Yours?" },
      {
        type: "p",
        text: "One of the first things to ask any agency is simple: have they worked with accounting firms before, and can they prove it?",
      },
      {
        type: "p",
        text: "You are not looking for logos on a slide deck or vague claims about “professional services.” You want to know whether they have experience working with firms that face the same challenges you do. Seasonality. Capacity constraints. Client churn. Price sensitivity. Long decision cycles.",
      },
      {
        type: "p",
        text: "It is reasonable for some clients to be under non disclosure agreements. That happens. However, agencies that consistently deliver results usually have at least one client who is willing to speak privately about their experience. Even a short conversation can tell you far more than any presentation.",
      },
      {
        type: "p",
        text: "If an agency cannot offer a reference call, or avoids the question altogether, that is worth paying attention to. Firms that get results tend to build strong relationships. Those relationships usually show up in some form.",
      },
      { type: "h2", text: "2. Can They Explain Results Beyond Screenshots?" },
      {
        type: "p",
        text: "Many agencies rely heavily on screenshots of dashboards, graphs, and analytics tools. At a glance, these look impressive. But without context, they are almost meaningless.",
      },
      {
        type: "p",
        text: "What you should be asking is how those results were achieved. What was the starting point? What strategy was used? How long did it take before things started working? What did not work at first?",
      },
      {
        type: "p",
        text: "A good agency should be able to walk you through the entire process, including the missteps. Marketing rarely works perfectly out of the gate, especially in accounting. There are always adjustments based on service mix, geography, pricing, and demand.",
      },
      {
        type: "p",
        text: "If all you are shown are end results with no explanation of the inputs, it is impossible to know whether those results are repeatable for your firm. You are not buying screenshots. You are buying a process.",
      },
      { type: "h2", text: "3. Are They Promising Guarantees?" },
      {
        type: "p",
        text: "This is one of the biggest warning signs in marketing, especially for accounting firms.",
      },
      {
        type: "p",
        text: "Guarantees sound reassuring, but in practice they often hide risk. No agency can responsibly guarantee outcomes without fully understanding your services, pricing, positioning, market demand, and internal capacity. Even then, there are variables outside of anyone's control.",
      },
      {
        type: "p",
        text: "A credible agency will talk openly about what is realistic, what assumptions are being made, and where the risks are. They will explain how they test, measure, and adjust over time. They will also be clear about what they can control and what they cannot.",
      },
      {
        type: "p",
        text: "If someone guarantees results without asking detailed questions about your firm, they are either inexperienced or willing to take chances with your budget. Neither is a position you want to be in.",
      },
      {
        type: "h2",
        text: "4. Do They Understand How Your Clients Actually Choose an Accountant?",
      },
      {
        type: "p",
        text: "Accounting buyers do not behave like ecommerce shoppers. They do not click an ad and purchase on the spot. They research. They ask for referrals. They wait for the right moment. They look for signs of credibility and stability.",
      },
      {
        type: "p",
        text: "Trust is built over time. Timing matters. So does perceived risk.",
      },
      {
        type: "p",
        text: "If an agency does not understand how business owners evaluate and choose an accountant, their marketing efforts will miss the mark. You may get leads, but they will be poorly timed, low intent, or price focused.",
      },
      {
        type: "p",
        text: "Experience in the accounting niche matters because it shapes everything from messaging to targeting to follow up. Agencies that understand your buyers can anticipate objections and design systems that align with how decisions are actually made.",
      },
      {
        type: "p",
        text: "Without that understanding, you end up paying for trial and error.",
      },
      { type: "h2", text: "5. Are They Overselling Bookkeeping or Payroll?" },
      {
        type: "p",
        text: "Many firm owners are told that bookkeeping or payroll is easy to sell and a great entry point for growth. In reality, these services are some of the most competitive and commoditized offerings in the market.",
      },
      {
        type: "p",
        text: "Pricing pressure is intense. Switching costs are low. Buyers are often focused on cost rather than value.",
      },
      {
        type: "p",
        text: "If an agency promises easy wins in bookkeeping or payroll without discussing competition, acquisition costs, or margins, that is a concern. Selling these services profitably requires careful positioning and a clear understanding of who you want to attract and who you want to avoid.",
      },
      {
        type: "p",
        text: "High value tax, advisory, and complex services follow a very different sales dynamic. Agencies that understand this will be honest about where marketing makes the most sense for your firm.",
      },
      {
        type: "h2",
        text: "6. How Do They Protect Your Time With Lead Qualification?",
      },
      {
        type: "p",
        text: "Your time is limited. Every call you take has an opportunity cost.",
      },
      {
        type: "p",
        text: "One of the most important questions to ask is how leads are qualified before they reach your calendar. The goal of marketing is not to generate as many leads as possible. The goal is to generate the right conversations.",
      },
      {
        type: "p",
        text: "That means filtering out poor fit prospects early. It means setting clear expectations around pricing, services, and engagement types. It also means designing messaging that discourages price shoppers and low commitment inquiries.",
      },
      {
        type: "p",
        text: "If an agency funnels everyone straight to a booking link, you will feel the consequences quickly. A calendar full of calls that go nowhere is not growth. It is distraction.",
      },
      {
        type: "h2",
        text: "7. What Does Success Actually Look Like for Your Firm?",
      },
      {
        type: "p",
        text: "Early in a campaign, it is normal to look at metrics like traffic, impressions, and clicks. These can help diagnose whether the system is working.",
      },
      {
        type: "p",
        text: "Over time, however, success should be defined by outcomes that matter to you. Consultations booked. Close rates. Client quality. Retention. Lifetime value.",
      },
      {
        type: "p",
        text: "Ask how reporting evolves as campaigns mature. Ask what metrics they optimize for and why. An agency that focuses only on activity metrics is avoiding accountability.",
      },
      {
        type: "p",
        text: "You want a partner who is aligned with how you measure success internally, not one who hides behind vanity numbers.",
      },
      { type: "h2", text: "Final Thoughts" },
      {
        type: "p",
        text: "Hiring a marketing agency should make your firm feel more in control of its growth, not less. The right partner will welcome these questions because they know informed clients make better long term relationships.",
      },
      {
        type: "p",
        text: "If an agency struggles to answer them clearly, that is information in itself.",
      },
      {
        type: "p",
        text: "Take your time. Ask better questions. Your future clients, and your peace of mind, depend on it.",
      },
    ],
  },
  {
    slug: "marketing-for-accounting-firms",
    tag: "Strategy",
    title: "Marketing for Accounting Firms: What Actually Brings In Clients",
    date: "July 24, 2026",
    excerpt:
      "Most marketing advice for accounting firms is a list of tactics. Start with how a stranger becomes a signed client instead. Here's the full playbook, from niche to follow-up to measurement.",
    metaTitle: "Marketing for Accounting Firms: A Practical Guide",
    metaDescription:
      "Marketing for accounting firms works when you pick a niche, choose channels that fit and follow up fast. Here's the playbook, plus how to measure it.",
    image: "/blog-marketing-for-accounting-firms.webp",
    imageAlt: "Marketing for accounting firms: what actually brings in clients",
    summary: [
      "Referrals bring great clients, but you can't schedule them. Marketing gives you a second source you control.",
      "Start with a niche and a clear offer, then pick channels: Google for people searching now, Facebook for people who aren't searching yet, and reviews and content for trust.",
      "Most firms lose clients after the lead comes in. Call fast, screen with a short survey, and measure signed clients by channel, not clicks or leads.",
    ],
    content: [
      {
        type: "p",
        text: "Marketing for accounting firms works when it's built around one thing: how a stranger becomes a signed client. Pick who you serve, give them a clear reason to choose you, show up where they look, and follow up fast when they raise their hand. Everything else is detail.",
      },
      {
        type: "p",
        text: "Most guides give you a list of tactics. Start a blog, post on LinkedIn, run some ads. The problem is that tactics without a system just create activity. The backbone of any marketing strategy is the acquisition process, so that's how this guide is laid out.",
      },
      { type: "h2", text: "Why referrals alone aren't a strategy" },
      {
        type: "p",
        text: "Referrals will always bring some of your best clients. They already trust you before the first call, and they usually close fast.",
      },
      {
        type: "p",
        text: "The problem is you can't schedule them. A few strong months, then a quiet one. A referral partner retires. A big client sells their business. And it's hard to hire, plan capacity or grow toward a number when your pipeline depends on other people remembering to mention you.",
      },
      {
        type: "p",
        text: "Marketing isn't about replacing referrals. It's about building a second source you actually control.",
      },
      { type: "h2", text: "Step 1: Pick who you want to serve" },
      {
        type: "p",
        text: "The days of being a general accountant are over. When a business owner compares five firms online and they all say \"tax, accounting and bookkeeping for individuals and businesses\", the only thing left to compare is price.",
      },
      { type: "p", text: "There are three ways to niche:" },
      {
        type: "olist",
        items: [
          [
            "By industry.",
            "Dental practices, construction and trades, real estate investors, trucking, restaurants, e-commerce.",
          ],
          [
            "By service.",
            "Catch-up bookkeeping, back tax filing, IRS or CRA notice response, tax planning for business owners.",
          ],
          [
            "By location.",
            "Being the go-to firm in a specific city, which works best outside the biggest metros.",
          ],
        ],
      },
      {
        type: "p",
        text: "You don't have to turn away other good clients. Niching just decides who your marketing speaks to. And from my experience working with firms, the ones that go all in on a niche get cheaper leads, better clients and more referrals, because people know exactly what to send them.",
      },
      { type: "h2", text: "Step 2: Make the offer clear" },
      {
        type: "p",
        text: "\"Free consultation\" isn't an offer. Every firm has one. A clear offer answers three questions fast: who is this for, what do I get, and what happens next.",
      },
      {
        type: "p",
        text: "So instead of \"Contact us for a free consultation\", try something like \"Behind on filing for your business? We'll map out a plan to get you caught up in the first 7 days, with a flat fee before we start.\" It names the situation, removes the unknowns and answers the cost question before anyone has to ask.",
      },
      { type: "h2", text: "Step 3: Choose channels that fit" },
      {
        type: "p",
        text: "Once you know who you serve and what you're offering, picking channels gets a lot easier. Here's how I think about the main ones.",
      },
      {
        type: "table",
        head: ["Channel", "Best for", "Watch out for"],
        rows: [
          [
            "Google Search ads",
            "People searching right now for a specific service",
            "Broad terms like \"CPA near me\" eat budget fast. Be very particular about keywords.",
          ],
          [
            "Google Business Profile and reviews",
            "Local trust and map results",
            "Reviews have to come from every client, not just the happy ones.",
          ],
          [
            "Facebook and Instagram ads",
            "Owners who aren't searching yet, and urgent problems like unfiled returns",
            "Meta's financial services rules limit targeting, so the ad itself has to find the right people.",
          ],
          [
            "Content and AI search",
            "Long-term trust and showing up when owners ask ChatGPT or Google",
            "Takes months to build. Better for established firms than brand-new ones.",
          ],
          [
            "Referral partners",
            "Lawyers, financial advisors, bankers and bookkeepers who see your ideal clients",
            "Needs regular contact or it fades.",
          ],
        ],
      },
      {
        type: "p",
        text: "Most firms don't need all of these at once. A newer firm usually gets the fastest results from Google ads on a few specific services plus a solid review process. An established firm can add content and search, which brings better margins once it's built.",
      },
      { type: "h2", text: "Step 4: Fix the part most firms skip" },
      {
        type: "p",
        text: "Here's what I've seen time and time again. A firm spends money to get leads, and then the leads fall through the cracks. Nobody calls for a day. The voicemail goes unanswered. The partner who was supposed to follow up is in client meetings all week.",
      },
      { type: "p", text: "Before you spend a dollar on marketing, set up four things:" },
      {
        type: "olist",
        items: [
          [
            "A short survey on every form.",
            "Ask about revenue range, the service they need and how urgent it is. It screens out price shoppers and tells you who to call first.",
          ],
          [
            "Fast follow-up.",
            "Call or text within minutes during business hours. People who fill out one firm's form often fill out another the same day.",
          ],
          [
            "One owner.",
            "One person is responsible for following up on every lead. Not \"the partners\".",
          ],
          [
            "A nurture sequence.",
            "A few emails or texts over the first week for people who aren't ready yet, each answering one worry like cost or how long it takes.",
          ],
        ],
      },
      { type: "h2", text: "Step 5: Set a budget you can measure" },
      {
        type: "p",
        text: "So a very simple example. Let's say a new business client is worth $4,000 a year to your firm. You want two new clients a month, and from experience one in three consultations signs. That means you need about six consultations a month.",
      },
      {
        type: "p",
        text: "If your marketing costs $3,000 a month all-in, meaning ad spend plus any agency fee, each consultation costs $500 and each new client costs $1,500. You're paying $1,500 for $4,000 of revenue in year one, and more every year they stay. That's a good trade.",
      },
      {
        type: "p",
        text: "The point isn't the exact numbers. It's working backward from what a client is worth instead of picking a budget out of the air.",
      },
      { type: "h2", text: "Step 6: Measure signed clients, not clicks" },
      {
        type: "p",
        text: "Leads are a vanity metric. So are clicks, impressions and rankings. They tell you activity is happening, not that it's working.",
      },
      { type: "p", text: "Track these every month, by channel:" },
      {
        type: "list",
        items: [
          "Qualified consultations booked.",
          "Consultations that turned into signed clients.",
          "Cost per signed client.",
          "Average annual value of those new clients.",
        ],
      },
      {
        type: "p",
        text: "And ask every new lead how they found you, on the form and on the phone. It's the simplest way to know which channel is actually bringing in revenue.",
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          [
            "What's the best marketing channel for an accounting firm?",
            "It depends on your niche and stage. For most firms, Google ads on specific services plus a steady review process bring the fastest results. Facebook works well for urgent problems, and content and search pay off over the long term.",
          ],
          [
            "How much should an accounting firm spend on marketing?",
            "Work backward from what a client is worth, how many you want each month and your close rate. That tells you what you can afford per consultation, which tells you the budget.",
          ],
          [
            "Do accounting firms need SEO or ads?",
            "Ads bring results faster. SEO and AI search take longer but bring better margins once they're built. Many established firms run both.",
          ],
          [
            "How long does accounting firm marketing take to work?",
            "Ads can bring consultations within the first few weeks if the follow-up is in place. Search and content usually take several months.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Not sure where to start?",
        text: "If you want a second source of clients besides referrals but don't know which channel fits, book a strategy call. We'll map out who you want to serve, what a client is worth, and which channel gets you there fastest.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "how-to-get-bookkeeping-clients",
    tag: "Sales",
    title: "How to Get Bookkeeping Clients (Without Relying on Referrals)",
    date: "June 26, 2026",
    excerpt:
      "Referrals are great until they slow down. Here's how bookkeeping firms build a steady flow of monthly clients: pick a niche, package the offer, and use a few channels you can actually keep up with.",
    metaTitle: "How to Get Bookkeeping Clients: A Practical Guide",
    metaDescription:
      "How to get bookkeeping clients without waiting on referrals: pick a niche, package your services, partner with CPAs and use ads once you're ready.",
    image: "/blog-how-to-get-bookkeeping-clients.webp",
    imageAlt: "How to get bookkeeping clients without relying on referrals",
    summary: [
      "Pick a niche and package your services. A clear monthly package is easier to sell and easier to refer than \"hourly bookkeeping\".",
      "Start with low-cost channels: CPA and tax preparer partnerships, a strong Google Business Profile and LinkedIn.",
      "Add ads once you have capacity, a clear offer and someone to call leads within minutes. Track which channel brings signed monthly clients.",
    ],
    content: [
      {
        type: "p",
        text: "The fastest way to get bookkeeping clients is to pick a specific type of business to serve, package your services into a clear monthly offer, and put that offer in front of the people who already see those businesses: CPAs, tax preparers and the owners searching online. Once that's working, ads can speed it up.",
      },
      {
        type: "p",
        text: "And the reason this matters for bookkeeping specifically is because the real value is recurring. One monthly client is worth far more than a one-off cleanup, so the goal isn't more inquiries. It's the right ones.",
      },
      { type: "h2", text: "Step 1: Pick a niche" },
      {
        type: "p",
        text: "\"We do bookkeeping for small businesses\" puts you up against every other bookkeeper in the country. \"We do bookkeeping for restaurants\" or \"for contractors\" makes you the obvious choice for a specific owner.",
      },
      { type: "p", text: "Here's a simple way to find yours:" },
      {
        type: "olist",
        items: [
          [
            "Look at your best current clients.",
            "Who pays on time, refers others and is easy to work with? Is there an industry pattern?",
          ],
          [
            "Look for complexity.",
            "Industries with high transaction volume, inventory, sales tax across states or provinces, or job costing need ongoing help and pay for it.",
          ],
          [
            "Check that they can pay monthly.",
            "A niche full of businesses that can't afford a monthly retainer isn't a niche, it's a hobby.",
          ],
        ],
      },
      {
        type: "p",
        text: "If you already have three happy clients in the same industry, you probably have your niche. Start there.",
      },
      { type: "h2", text: "Step 2: Package your services" },
      {
        type: "p",
        text: "Hourly bookkeeping is hard to sell. The owner doesn't know what they'll pay, so they put it off. A clear package removes that worry.",
      },
      {
        type: "p",
        text: "Most bookkeeping firms do well with two offers: a catch-up package for owners who are behind, and a monthly package to keep them current. The catch-up is often the way in. Someone's books are a mess, tax season is coming, and they need help now. Once their books are clean, the monthly package is the natural next step.",
      },
      {
        type: "p",
        text: "So a very simple example. A monthly client at $400 a month is worth $4,800 a year. If they stay three years, that's over $14,000 from one client. That's why it's worth investing to get the right ones, and why a one-off cleanup client who never converts to monthly isn't the real goal.",
      },
      { type: "h2", text: "Step 3: Start with low-cost channels" },
      { type: "h3", text: "Partner with CPAs and tax preparers" },
      {
        type: "p",
        text: "This is the best place to start. CPAs and tax preparers see business owners with messy books every tax season, and plenty of them don't want to do monthly bookkeeping. If you can hand them clean books at year end, you make their job easier, and they have a reason to send you clients.",
      },
      {
        type: "p",
        text: "Make it specific. Don't just say \"send me referrals\". Tell them exactly who you help, for example \"construction companies doing $500K to $3M that are behind on their books\", and make it easy to refer with a simple intro email they can forward.",
      },
      { type: "h3", text: "Build your Google Business Profile" },
      {
        type: "p",
        text: "When someone searches for a bookkeeper in their area, your Google Business Profile is often the first thing they see. Fill it out completely, list your services and the industries you serve, and ask every client for a review in the same way. Don't only ask the happy ones; Google's rules don't allow that.",
      },
      { type: "h3", text: "Use LinkedIn on purpose" },
      {
        type: "p",
        text: "Post about the problems your niche deals with, connect with owners in that industry, and share the occasional before-and-after story with the client's permission. Done consistently, it keeps you top of mind with the people you want to work with.",
      },
      { type: "h2", text: "Step 4: Add ads when you're ready" },
      {
        type: "p",
        text: "Ads speed things up, but they also make any gap in your process more expensive. Before running them, make sure you have three things:",
      },
      {
        type: "list",
        items: [
          "A clear niche and offer, so the ad says something specific.",
          "Room for new clients, so you're not paying for leads you can't serve.",
          "Someone who will call or text new leads within minutes, because people who fill out a form often fill out another firm's the same day.",
        ],
      },
      {
        type: "p",
        text: "Google ads work well on specific searches like \"catch up bookkeeping\" or \"bookkeeper for contractors\". People searching those know exactly what they need. Facebook ads work well for messaging aimed at owners who know their books are a mess but haven't started looking yet.",
      },
      {
        type: "p",
        text: "One thing to watch on Google: bookkeeping search terms can be expensive, so budget for that. When I pulled US keyword data, \"bookkeeping services for small business\" averaged close to C$90 a click. That's exactly why specific niche terms and a short qualifying survey on your form matter so much.",
      },
      { type: "h2", text: "Step 5: Track which channels bring monthly clients" },
      {
        type: "p",
        text: "Leads are a vanity metric. What you want to know is which channel brings in clients who sign up for monthly work and stay.",
      },
      {
        type: "list",
        items: [
          "Ask every new lead how they found you, and write it down.",
          "Track consultations, signed clients and monthly revenue by channel.",
          "Note which channel brings catch-up clients that convert to monthly.",
        ],
      },
      {
        type: "p",
        text: "After three to six months, you'll know where to put more time and money, and where to stop.",
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          [
            "What's the fastest way to get bookkeeping clients?",
            "Partnerships with CPAs and tax preparers are usually the fastest low-cost channel. If you have the budget and the follow-up in place, Google ads on specific bookkeeping searches can work quickly too.",
          ],
          [
            "Should a bookkeeper pick a niche?",
            "Yes. A niche makes your marketing clearer, makes it easier for partners to refer you, and usually lets you charge more because you understand the industry.",
          ],
          [
            "How much should I charge for monthly bookkeeping?",
            "It depends on transaction volume, complexity and your market. Package it as a flat monthly fee so owners know what they'll pay.",
          ],
          [
            "Do Facebook ads work for bookkeepers?",
            "They can, especially for owners who are behind on their books. The ad has to name the problem clearly, and leads need a fast callback.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Ready to add a steady source of bookkeeping clients?",
        text: "If referrals are slowing down and you have room for more monthly clients, book a call. I'll tell you honestly whether ads make sense for your firm right now or what to fix first.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "review-gating-accounting-firms",
    tag: "SEO/AEO",
    title: "Review Gating: The Review Tactic That Can Get Your Firm Penalized",
    date: "June 12, 2026",
    excerpt:
      "Some review tools send happy clients to Google and unhappy ones to a private form. That's review gating, and both Google and the FTC say don't do it. Here's how to check your setup and get more reviews the right way.",
    metaTitle: "Review Gating: What Accounting Firms Need to Know",
    metaDescription:
      "Review gating means only asking happy clients for Google reviews. Google prohibits it and the FTC warns against it. Here's how to check and fix your setup.",
    image: "/blog-review-gating-accounting-firms.webp",
    imageAlt: "Review gating: the Google review tactic that can get your firm penalized",
    summary: [
      "Review gating means asking only happy clients for reviews, or sending unhappy ones to a private form instead of Google.",
      "Google's policy prohibits selectively soliciting positive reviews, and the FTC tells businesses not to ask only customers they think will be positive.",
      "Ask every client the same way, at the right moment, and respond to every review without revealing client information.",
    ],
    content: [
      {
        type: "p",
        text: "Review gating is when a firm only asks happy clients for Google reviews, or uses a survey to send unhappy clients to a private feedback form and happy ones to Google. Google's review policy prohibits it, and the FTC tells businesses not to do it either. If your review tool works this way, it's worth fixing now.",
      },
      {
        type: "p",
        text: "I'm bringing this up because I've seen it set up in firms that had no idea. A software provider or agency turned it on as \"reputation protection\", and the owner never looked at how it worked.",
      },
      { type: "h2", text: "What review gating looks like" },
      { type: "p", text: "It usually works like this:" },
      {
        type: "olist",
        items: [
          [
            "The client gets a text or email:",
            "\"How was your experience? Rate us 1 to 5 stars.\"",
          ],
          [
            "Clients who pick 4 or 5 stars",
            "get a link to leave a Google review.",
          ],
          [
            "Clients who pick 1 to 3 stars",
            "get sent to a private form that only the firm sees.",
          ],
        ],
      },
      {
        type: "p",
        text: "The result is a public rating that only shows the good experiences. It sounds harmless, and a lot of tools still sell it as a feature. But it's exactly what the rules prohibit.",
      },
      { type: "h2", text: "What Google and the FTC say" },
      {
        type: "p",
        text: "Google's policy for reviews on Maps and Business Profiles lists \"discouraging or prohibiting negative reviews, or selectively soliciting positive reviews from customers\" as not allowed. Google has also emailed Business Profile owners reminding them to accept all reviews, positive and negative, and not to selectively solicit positive ones.",
      },
      {
        type: "p",
        text: "If Google finds reviews that break its policies, it can remove them, and its Business Profile restrictions can include temporarily blocking new reviews or showing a warning on your profile. For a firm that took years to build its reviews, that's a real hit.",
      },
      {
        type: "p",
        text: "In the US, the FTC's guidance for businesses is direct: don't ask for reviews only from customers you think will leave positive ones. The FTC's newer rule on consumer reviews doesn't ban gating by name, but the agency has said the practice can still violate the FTC Act. And in 2025 it brought a case that, for the first time, alleged that selectively soliciting reviews from satisfied customers could be an unfair practice.",
      },
      {
        type: "p",
        text: "I'm not a lawyer, so if you're worried about your specific setup, talk to one. But the practical answer is simple: don't gate.",
      },
      {
        type: "p",
        text: "Accounting is a high-trust vertical, and there's one more reason to care. Your state board or provincial CPA body has rules against misleading advertising, and a filtered rating is hard to defend as an honest picture of your firm.",
      },
      { type: "h2", text: "How to check if your firm is doing it" },
      {
        type: "p",
        text: "The fastest test takes five minutes. Go through your own review request as if you were a client.",
      },
      {
        type: "list",
        items: [
          "Submit a 2-star rating. Where does it send you?",
          "Submit a 5-star rating. Where does it send you?",
          "If the two paths go to different places, with Google only for the happy client, that's gating.",
        ],
      },
      { type: "p", text: "Then ask your software provider or agency three questions:" },
      {
        type: "olist",
        items: [
          ["Does the system filter clients by rating", "before showing a Google review link?"],
          ["Does every client get the same review request", "no matter how they feel?"],
          [
            "Has the setup been reviewed",
            "against Google's current review policy?",
          ],
        ],
      },
      {
        type: "p",
        text: "If the answers are vague, assume it's gating and change the setup.",
      },
      { type: "h2", text: "The right way to get more reviews" },
      {
        type: "p",
        text: "The compliant version is actually simpler. Every client gets the same request, with the same direct link to your Google review form.",
      },
      {
        type: "list",
        items: [
          "Ask at the right moment: after the return is accepted, after a notice is resolved, or after a quarter's books are closed. That's when the value is fresh.",
          "Make it one tap. Send your direct Google review link by text, then follow up once by email.",
          "Ask everyone. Even clients who had a bumpy experience. Most of them will still be fair.",
          "It's fine to reach out to an unhappy client to fix the problem. Just don't use that conversation to steer them away from leaving a review.",
        ],
      },
      { type: "h2", text: "How to respond to negative reviews" },
      {
        type: "p",
        text: "This is where accountants have to be extra careful. In the US, Section 7216 of the Internal Revenue Code restricts tax preparers from disclosing tax return information, and that includes defending yourself in a review reply. In Canada, your professional confidentiality rules apply the same way.",
      },
      {
        type: "p",
        text: "So keep replies short and general. Something like: \"Thank you for the feedback. We take every concern seriously, and we'd like to talk this through. Please call our office at [number].\" No details about the client's situation, their return or their fees. Write a template ahead of time so nobody responds in the heat of the moment.",
      },
      { type: "h2", text: "Why steady reviews beat a perfect score" },
      {
        type: "p",
        text: "A perfect 5.0 rating can actually look suspicious. Google's own guidance says a mix of positive and negative feedback often feels more trustworthy to people deciding who to call.",
      },
      {
        type: "p",
        text: "So a very simple example. Five new reviews a month is 60 reviews a year. A firm with 60 recent reviews and a 4.8 rating looks far more active and believable than a competitor with 15 reviews from two years ago and a perfect 5.0. Steady, honest reviews do more for you than a filtered score ever will.",
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          [
            "Is review gating illegal?",
            "It's against Google's review policy. In the US, the FTC tells businesses not to ask for reviews only from customers they expect to be positive, and has said the practice can violate the FTC Act. Talk to a lawyer about your specific situation.",
          ],
          [
            "Can I still send a satisfaction survey?",
            "Yes, as long as every client gets the same chance to leave a Google review, whatever their answer.",
          ],
          [
            "Can I respond to a negative review with details of what happened?",
            "No. Tax preparers have strict confidentiality rules. Keep replies general and invite the client to call you.",
          ],
          [
            "What if my review software has gating built in?",
            "Turn it off or change the settings so every client gets the same Google review link. If it can't be changed, switch tools.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Want to know if your review setup is safe?",
        text: "Reviews drive your map rankings and whether people call you at all. Book a call and I'll check how your firm collects reviews and whether anything puts your profile at risk.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "google-local-services-ads-accounting-firms",
    tag: "Google Ads",
    title: "Google Local Services Ads for Accounting Firms: Worth It?",
    date: "May 29, 2026",
    excerpt:
      "Local Services Ads put your firm at the top of Google with a Google Screened badge, and you pay per lead instead of per click. Here's how they work for tax and accounting firms, who qualifies, and when they're worth it.",
    metaTitle: "Google Local Services Ads for Accounting Firms",
    metaDescription:
      "Are Google Local Services Ads worth it for accounting and tax firms? How they work, Google Screened, what they cost and when to use them.",
    image: "/blog-google-local-services-ads-accounting-firms.webp",
    imageAlt: "Google Local Services Ads for accounting firms: worth it?",
    summary: [
      "Local Services Ads show at the top of Google with a Google Screened badge, and you pay for leads instead of clicks.",
      "Tax professionals qualify under the financial planning category, with business, owner and license checks. Reviews matter a lot for where you show up.",
      "They work best for US firms with strong reviews and someone who answers the phone live. Pair them with a small, specific Search campaign.",
    ],
    content: [
      {
        type: "p",
        text: "Google Local Services Ads can be worth it for accounting and tax firms in the US that already have strong reviews and someone who answers the phone live. You pay per lead instead of per click, and your firm shows at the top of Google with a Google Screened badge. If your reviews are thin or calls go to voicemail, fix that first.",
      },
      {
        type: "p",
        text: "I get asked about these a lot, so here's an honest look at how they work, how firms qualify and when I'd use them.",
      },
      { type: "h2", text: "What are Local Services Ads?" },
      {
        type: "p",
        text: "Local Services Ads, or LSAs, are the ads at the very top of some Google searches that show a business name, rating, review count and a badge. For professional services like tax and financial planning, that badge is called Google Screened.",
      },
      {
        type: "p",
        text: "The big difference from regular Google Search ads is how you pay. With Search ads, you pay when someone clicks. With LSAs, you pay when someone contacts you through the ad, usually a phone call or message. You set a budget, and Google shows your ad to people searching in your area for the services you've selected.",
      },
      { type: "h2", text: "How tax firms qualify for Google Screened" },
      {
        type: "p",
        text: "Tax professionals fall under Google's financial planning category, which includes a tax specialist option. According to Google, Screened financial planning businesses, including tax specialists, have to pass:",
      },
      {
        type: "list",
        items: [
          "A business-level background check.",
          "A background check on the business owner.",
          "A license check and a background check for each professional in the business.",
        ],
      },
      {
        type: "p",
        text: "Requirements vary by category and location and change over time, so check Google's current screening and verification page before you apply. Have your licenses, business registration and owner details ready so the process doesn't stall halfway.",
      },
      {
        type: "p",
        text: "For Canadian firms: Local Services Ads do run in parts of Canada, but availability depends on the category. Check whether tax or financial planning services are available in your area before you build a plan around them.",
      },
      { type: "h2", text: "Why reviews matter so much" },
      {
        type: "p",
        text: "Your star rating and review count show right in the ad, and they affect how often Google shows you compared to other firms. A firm with 8 reviews is going to have a hard time against one with 150.",
      },
      {
        type: "p",
        text: "So before you spend on LSAs, get a steady review process in place. Ask every client the same way, right after their return is accepted or their books are closed, with a direct link. Don't only ask the happy ones. Google's rules don't allow that, and it's not worth the risk.",
      },
      { type: "h2", text: "LSAs vs. Google Search ads" },
      {
        type: "table",
        head: ["", "Local Services Ads", "Google Search ads"],
        rows: [
          ["How you pay", "Per lead", "Per click"],
          ["Control", "Choose services and areas; Google matches searches", "Choose your exact keywords"],
          ["Where people land", "Usually a direct call or message", "Your landing page"],
          ["Screening leads", "Little built in; your phone process does the work", "A survey on your landing page can screen first"],
          ["Biggest factor", "Reviews and responsiveness", "Keywords, ads and landing page"],
          ["Availability", "Mainly US; check Canada by category", "US and Canada"],
        ],
      },
      {
        type: "p",
        text: "The trade-off is control. LSAs are simpler and you don't pay for clicks that go nowhere, but you can't pick keywords, and a lot of the leads will be personal tax shoppers calling around for a price. Search ads take more work, but you can go after specific, higher-value services and screen people on your landing page.",
      },
      {
        type: "p",
        text: "Google does let you dispute leads that aren't valid, like spam or a service you don't offer. The rules for what counts change from time to time, so check the current policy.",
      },
      { type: "h2", text: "When LSAs make sense for your firm" },
      { type: "p", text: "From my experience, LSAs work best for firms that have:" },
      {
        type: "olist",
        items: [
          ["A strong review profile.", "Plenty of recent reviews and a good rating."],
          [
            "Someone answering the phone live.",
            "LSA leads are mostly calls. If they go to voicemail, they call the next firm.",
          ],
          [
            "A focused service area.",
            "One or two markets you can actually serve well.",
          ],
          [
            "Services that fit local searches.",
            "Tax preparation and local accounting work fit well. Specialized advisory work usually fits better on Search.",
          ],
        ],
      },
      {
        type: "p",
        text: "If that's you, the setup I like is LSAs to catch local, ready-to-hire searches, plus a small, specific Search campaign for the higher-value work: business tax, catch-up bookkeeping or IRS notices. LSAs bring in volume, and Search brings in the clients worth more.",
      },
      { type: "h2", text: "How to judge if it's working" },
      {
        type: "p",
        text: "Same rule as every other channel. Leads are a vanity metric. A firm that gets 10 LSA calls and signs nobody hasn't won anything. A firm that gets three calls and signs two monthly clients has.",
      },
      {
        type: "list",
        items: [
          "Track every LSA lead and whether it became a consultation.",
          "Track how many signed, and what they're worth per year.",
          "Divide your LSA spend by signed clients to get your real cost per client.",
          "Compare that to your other channels every month.",
        ],
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          [
            "How much do Local Services Ads cost for accountants?",
            "You pay per lead rather than per click. The cost per lead depends on your market and category, so check the estimate Google shows when you set up your account.",
          ],
          [
            "Can CPA firms use Local Services Ads?",
            "Tax professionals can apply under Google's financial planning category, which includes a tax specialist option. Eligibility depends on your services and location.",
          ],
          [
            "Are Local Services Ads available in Canada for accounting firms?",
            "LSAs run in parts of Canada, but availability depends on the category. Check whether tax or financial planning services are offered in your area.",
          ],
          [
            "Should I run LSAs or Google Search ads?",
            "If you have strong reviews and answer calls live, LSAs are worth testing. For specific, higher-value services, Search ads give you more control. Many firms run both.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Not sure if LSAs fit your firm?",
        text: "Book a call and I'll look at your reviews, market and call handling, and tell you honestly whether Local Services Ads, Search ads or both make sense for your firm.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "accounting-website-tools",
    tag: "Website",
    title:
      "Build Assets, Not Just Pages: Website Tools That Save Your Firm Time and Bring In Leads",
    date: "May 15, 2026",
    excerpt:
      "Most accounting firm websites are brochures. Here are two website tools that save your team time, give visitors something useful and bring in leads.",
    metaTitle: "Website Tools for Accounting Firms That Bring In Leads",
    metaDescription:
      "Most accounting firm websites are brochures. A smart intake form and a tax savings calculator save your team time and turn visitors into leads. Here's how.",
    image: "/blog-accounting-firm-website-tools.webp",
    imageAlt:
      "Build assets, not just pages: website tools that save your firm time and bring in leads",
    summary: [
      "An asset is a tool on your website that does real work. It saves your team time, gives visitors something useful and brings in leads.",
      "A smart intake form for personal tax shows each client only the fields and uploads that apply to them, which cuts the back and forth in tax season.",
      "A tax savings calculator with a “second opinion” offer on the results page turns curious visitors into leads. Run ads to it and nurture the leads that aren’t ready yet.",
    ],
    content: [
      {
        type: "p",
        text: "Most accounting firm websites are brochures. A home page, a few service pages, an about page, and a contact form. They tell people what you do, but they don't actually do anything.",
      },
      {
        type: "p",
        text: "An asset is different. It's a tool on your website that does real work, for you or for your prospect. It saves your team time, gives the visitor something useful, and brings in leads while you're busy doing client work.",
      },
      {
        type: "p",
        text: "Here are two assets I'd recommend almost every firm build, and how to turn them into a lead source.",
      },
      { type: "h2", text: "Asset 1: a smart intake form for personal tax" },
      {
        type: "p",
        text: "Here's a problem I see at almost every firm. You take on a personal tax client, and then the back and forth starts. Emails asking for a T4. A phone call because they forgot their RRSP slip. Another email because the rental income documents are missing. Multiply that by a few hundred returns in tax season and it eats up a huge amount of your team's time.",
      },
      { type: "p", text: "The fix is a form that does the asking for you." },
      {
        type: "p",
        text: "The client starts by selecting their situation. Employed, self-employed, rental property, investments, a new baby, moved this year, whatever applies. Based on what they pick, the form updates to show only the fields and document uploads that apply to them. A landlord sees fields for rental income and expenses. Someone with investments gets asked for their T3s and T5s. Nobody wades through 40 questions that don't apply.",
      },
      {
        type: "p",
        text: "The client uploads everything in one place. You get it all at once, review it, do the work, and file with the CRA or the IRS.",
      },
      {
        type: "p",
        text: "It makes your process more efficient, it makes tax season a lot less painful, and it makes you look more organized than the firm that's still chasing slips by email.",
      },
      {
        type: "p",
        text: "One thing to get right: you're collecting sensitive information like SINs and income documents. Make sure whatever tool you use stores and transfers that data securely. Don't build this on a basic form plugin that dumps files into a shared inbox.",
      },
      { type: "h2", text: "Asset 2: a tax savings calculator" },
      {
        type: "p",
        text: "I love this one. Build a calculator that shows a prospect how much they might be able to save on taxes.",
      },
      {
        type: "p",
        text: "You don't need to promise a dollar amount. In fact, I'd avoid it. Show a percentage or a range instead, then add a clear disclaimer that the real number depends on their situation and requires a conversation with your team.",
      },
      {
        type: "p",
        text: "The calculator can get people thinking about questions they've probably never asked themselves:",
      },
      {
        type: "list",
        items: [
          "Are there government rebates they qualify for and haven't claimed?",
          "Are there tax credits they could be using to lower what they owe?",
          "Are they missing write-offs that could help their tax situation?",
          "If they own a corporation, should they be paying themselves in salary or dividends?",
        ],
      },
      {
        type: "p",
        text: "That last one is a great calculator on its own. Business owners ask about it constantly, and very few firms have a simple tool that shows them the trade-off.",
      },
      { type: "h3", text: 'The key words: "second opinion"' },
      {
        type: "p",
        text: "The calculator's results page is where the lead happens. Once someone sees their range, put a short lead form right there with something like:",
      },
      {
        type: "p",
        text: '"Want to know if you\'re overpaying in taxes? Whether you have an accountant or not, let us give you a second opinion."',
      },
      {
        type: "p",
        text: "The key words are second opinion. You're not asking them to switch accountants. You're not asking them to commit to anything. You're just offering to take a look.",
      },
      {
        type: "p",
        text: "That matters because most people who already have an accountant aren't looking to leave. Asking them to switch feels like a big decision. A second opinion feels like nothing. It's low risk, so more people say yes.",
      },
      {
        type: "p",
        text: "And here's the reality. A lot of accountants aren't proactive with their clients. They file the return once a year and that's it. When you sit down with someone and actually walk through their situation, you get to show them what proactive looks like. That's where your personality, your consultative skills, and your sales skills come in. If they're a good fit for your practice, that second opinion can turn into a long-term client.",
      },
      { type: "h2", text: "Run ads to your assets, then nurture" },
      {
        type: "p",
        text: 'Once you\'ve built these tools, you can run ads to them. "See how much you could save on taxes" is a much easier click than "Book a consultation with our firm." You\'ll usually generate a lot more leads this way.',
      },
      {
        type: "p",
        text: "I'll be honest about the trade-off. Not all of these leads will be the highest quality. Some people just want to play with the calculator and aren't looking to hire an accountant right now.",
      },
      {
        type: "p",
        text: "That's okay. They're in your ecosystem now. If you run an email newsletter, they're on it. Send them useful tax tips, deadline reminders, and the occasional offer. Over time, some of those people will be ready, and you'll be the firm they already know.",
      },
      {
        type: "p",
        text: "The firms that win long-term aren't just chasing people who are ready to buy today. They're building a list of people who will be ready next month, next tax season, or next year.",
      },
      {
        type: "cta",
        title: "Want help building your first asset?",
        text: "We build intake forms, calculators and other tools for accounting, bookkeeping and tax firms, and run the ads that drive traffic to them. If your website isn't doing any work for you yet, book a call and we'll find the right asset for your firm.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "facebook-ads-overdue-tax-filing",
    tag: "Facebook Ads",
    title: "Facebook Ads for Overdue Tax Filing Clients",
    date: "May 1, 2026",
    excerpt: "Back tax filing is one of the best services an accounting firm can sell on Facebook. Here's how to find people who are years behind, what to say to them, and what it cost in a real account.",
    metaTitle: "Facebook Ads for Overdue Tax Filing Clients",
    metaDescription: "How accounting firms use Facebook ads to reach people behind on their taxes: the angles, copy, offer and follow-up that worked, with real lead cost data.",
    image: "/blog-facebook-ads-overdue-tax-filing.webp",
    imageAlt: "Facebook ads for overdue tax filing clients",
    summary: [
      "Overdue filing is one of the cheapest services to advertise on Facebook. In one firm's account, \"behind on taxes\" ads cost $13 a lead, while tax-savings ads cost $48 to $111.",
      "People who are behind feel shame and dread, so the ad has to remove judgment fast and answer \"will you report me?\" and \"what will this cost?\"",
      "Sell a clear catch-up offer with flat or staged pricing, keep \"debt\" and promises out of the ad copy, and call every lead back within the hour.",
    ],
    content: [
      {
        type: "p",
        text: "If you want one service to start with on Facebook, make it overdue tax filing. People who are years behind on their returns already know they have a problem. They've been avoiding it, it's sitting on their chest, and when an ad names it, they stop scrolling.",
      },
      {
        type: "p",
        text: "I've run these campaigns for tax and bookkeeping firms in the US and Canada, and this article breaks down what worked: who these people are, which ad angles brought in the cheapest leads, what to say (and what not to say), and how to turn the leads into signed clients. If you want the bigger picture first, start with our [complete guide to Facebook ads for accountants](/blog/facebook-ads-for-accountants).",
      },
      {
        type: "h2",
        text: "Why overdue filing works so well on Facebook",
      },
      {
        type: "p",
        text: "Facebook doesn't work like Google. Nobody opens Instagram looking for an accountant. So the ad has to interrupt someone with a problem they already feel. That's exactly what back taxes are.",
      },
      {
        type: "p",
        text: "Here's what that looked like in one Canadian firm's ad account. Same firm, same market, different angles:",
      },
      {
        type: "table",
        head: [
          "Ad angle",
          "Cost per lead (CAD)",
        ],
        rows: [
          [
            "Behind on your taxes",
            "$12.83",
          ],
          [
            "Catch up no matter how far behind",
            "$19.63",
          ],
          [
            "Ignoring a tax notice",
            "$23.23",
          ],
          [
            "Too many CRA notices",
            "$29.79",
          ],
          [
            "Overpaying in taxes",
            "$48.37",
          ],
          [
            "Pay less in taxes",
            "$93.28",
          ],
          [
            "Six-figure earners",
            "$111.41",
          ],
        ],
      },
      {
        type: "p",
        text: "Source: the firm's Meta Ads account. That's almost a 9x gap between the cheapest and most expensive angle. The urgent ones won by a mile, and across the whole account, Facebook ads returned about 3.5x the ad spend in first-engagement fees.",
      },
      {
        type: "p",
        text: "The reason being is simple. \"You might be overpaying\" is a maybe. \"You haven't filed in four years\" is a problem keeping someone up at night.",
      },
      {
        type: "h2",
        text: "Who you're actually talking to",
      },
      {
        type: "p",
        text: "We went through over 200 sales calls with people who were behind on their taxes. The same things came up again and again. More than half had unfiled returns. About 4 in 10 worried they couldn't afford to fix it. About a third were missing records. A smaller group was already dealing with tax debt, penalties or active collection letters.",
      },
      {
        type: "p",
        text: "And the feelings were the same too: shame, dread, avoidance, overwhelm. A lot of them felt alone in it, and some were quietly angry at a previous accountant who let things slide.",
      },
      {
        type: "p",
        text: "Their biggest fears, in their own words, were:",
      },
      {
        type: "list",
        items: [
          "\"Am I going to be judged?\"",
          "\"Is it too late to fix this?\"",
          "\"Will you report me to the IRS or CRA?\"",
          "\"How much is this going to cost me?\"",
          "\"Do I have to explain everything from the beginning?\"",
        ],
      },
      {
        type: "p",
        text: "Now, every one of those fears is a reason not to fill out your form. So the job of the ad is to answer them before they come up.",
      },
      {
        type: "h2",
        text: "The ad angles that work",
      },
      {
        type: "p",
        text: "These are the angles that consistently brought in leads for our clients. Notice that every one leads with the symptom, not the service:",
      },
      {
        type: "olist",
        items: [
          [
            "Behind on filing.",
            "\"Years behind on your taxes? Here's how catching up actually works.\" Simple, direct, and the cheapest angle in our data.",
          ],
          [
            "The unopened letter.",
            "\"Got a tax letter you haven't opened yet?\" A lot of people have one sitting on the counter. In the US, that might be a CP14 balance due notice or a CP2000. In Canada, a CRA notice of assessment or a request for information.",
          ],
          [
            "No judgment.",
            "\"Most owners we help are 2 to 4 years behind. No lecture.\" This kills the shame in one line.",
          ],
          [
            "Flat fee.",
            "\"Flat-rate catch-up filing. No surprise hourly bills.\" Price certainty is a big deal for someone who's scared of the bill.",
          ],
          [
            "Before it gets worse.",
            "\"The IRS (or CRA) doesn't always call first.\" Unfiled returns can surface through slips, 1099s and third-party data before anyone contacts you. Use this carefully, and without threats.",
          ],
        ],
      },
      {
        type: "p",
        text: "Not every angle will win for your firm, so test three or four at once. Creative is targeting now, and in one campaign, two ads to the same audience with the same offer cost $20 and $113 per lead. If you want to go deeper on formats, here's our breakdown of [which ad creative to use and when](/blog/facebook-ad-creative-accounting-firms).",
      },
      {
        type: "h2",
        text: "What not to say in the ad",
      },
      {
        type: "p",
        text: "This is where firms get in trouble. Meta doesn't allow ads that assert or imply something about a person's financial situation, and it's strict about promises. So the copy that feels the most powerful is often the copy that gets rejected.",
      },
      {
        type: "table",
        head: [
          "Don't",
          "Do",
        ],
        rows: [
          [
            "\"Drowning in tax debt?\"",
            "\"Most owners we help are 2 to 4 years behind on filing.\"",
          ],
          [
            "\"Get the IRS off your back.\"",
            "\"Got a letter from the IRS or CRA? Here's what to do next.\"",
          ],
          [
            "\"We'll make your tax problems disappear.\"",
            "\"Here's what the first 7 days of catching up look like.\"",
          ],
          [
            "\"Guaranteed penalty relief.\"",
            "\"Flat-rate catch-up filing. No surprise hourly bills.\"",
          ],
        ],
      },
      {
        type: "p",
        text: "Keep the words \"debt\", \"garnishment\" and \"guarantee\" out of your ads. You can talk about tax debt on your website and in this kind of article. In the ad itself, talk about filing, letters and catching up. We go through the full list of rules, and how to keep your account in good standing, in our guide to Meta ads compliance for accounting firms.",
      },
      {
        type: "h2",
        text: "Build the offer before the ad",
      },
      {
        type: "p",
        text: "An ad can't fix a vague offer. \"We help with back taxes\" isn't an offer. This is:",
      },
      {
        type: "list",
        items: [
          "A clear first step: a free 15-minute review of where they stand.",
          "What happens next: \"We pull your IRS or CRA records, list what's missing and give you a flat quote.\"",
          "How pricing works: a flat fee per year filed, or staged payments by milestone.",
          "A timeline: \"Here's what the first 7 days look like.\"",
        ],
      },
      {
        type: "p",
        text: "Every one of those removes an unknown. And unknowns are what keep people stuck. In the US, many firms anchor the scope to what the IRS usually expects to see filed, which is often the last six years. In Canada, some clients may be candidates for the CRA's Voluntary Disclosures Program. Mention those things on the call, not in the ad.",
      },
      {
        type: "h2",
        text: "Instant form or landing page?",
      },
      {
        type: "p",
        text: "For overdue filing, we usually start with Meta's instant form because it's the cheapest way to get volume. One Canadian firm running an overdue-filing instant form under the Special Ad Category paid about $26 CAD per lead.",
      },
      {
        type: "p",
        text: "Add 2 or 3 questions that help you prioritize, written without judgment:",
      },
      {
        type: "list",
        items: [
          "\"Roughly how many years are unfiled? No judgment.\" With options like 1, 2 to 3, 4 or more, and \"I'm not sure, that's fine\".",
          "\"Is this for a business or personal return?\"",
          "\"Have you received any letters from the IRS or CRA?\"",
        ],
      },
      {
        type: "p",
        text: "If you're getting plenty of leads but too many are a poor fit, that's a lead quality problem, and there are a few ways to fix it. We cover them in how to improve Facebook lead quality.",
      },
      {
        type: "h2",
        text: "The follow-up is where you win",
      },
      {
        type: "p",
        text: "Someone who's been avoiding their taxes for years will lose their nerve quickly. If you don't reach them within the hour, a lot of them go back to avoiding it. And many will fill out a form for two or three firms on the same day.",
      },
      {
        type: "checklist",
        items: [
          "Send a text within 5 minutes, even after hours: \"Hi, it's Sam from the firm. Got your request. No judgment here, most people we help are a few years behind.\"",
          "Call within the hour during business hours. Give one person the job.",
          "Follow up on days 1, 2, 4 and 7. Each message answers one fear: cost, judgment, how long it takes.",
          "Before the call, send a short video from the accountant so they know who they're talking to.",
        ],
      },
      {
        type: "p",
        text: "And on the call itself, the goal isn't to diagnose their whole tax history. It's to make them feel safe and give them a clear plan. If you're getting conversations but not clients, the problem usually isn't Facebook. Here's [why Facebook leads don't turn into clients](/blog/facebook-leads-not-converting), and how to fix it.",
      },
      {
        type: "h2",
        text: "What to expect",
      },
      {
        type: "p",
        text: "For context, in that same firm's account, Facebook ads returned roughly 3.5x the ad spend from first engagements alone, and catch-up clients often stay on for yearly filing and bookkeeping.",
      },
      {
        type: "p",
        text: "Your numbers will be different. US costs are usually higher, and your follow-up will matter as much as the ads. But the pattern holds: lead with the problem, remove the shame, make the price clear and call back fast.",
      },
      {
        type: "faq",
        items: [
          [
            "Can accounting firms advertise tax debt help on Facebook?",
            "Yes, but carefully. Meta doesn't allow ads that imply a person's financial situation, so avoid phrases like \"drowning in tax debt\". Lead with filing, letters and catching up, and keep words like \"debt\" and \"guarantee\" out of the ad copy.",
          ],
          [
            "How much do Facebook ads for back tax filing cost?",
            "In one firm's account, overdue-filing angles cost $13 to $30 CAD per lead, compared with $48 to $111 for tax-savings angles. US costs are often higher. Judge results by cost per signed client, not cost per lead.",
          ],
          [
            "What should the ad offer people who are behind on taxes?",
            "A clear first step, like a short review of where they stand, plus a flat or staged price and a simple timeline. Removing unknowns does more than any discount.",
          ],
          [
            "Do I need the Special Ad Category for back tax ads?",
            "If you advertise in the US, or your ads talk about money problems, turn it on. It limits targeting, so the ad copy has to speak directly to people who are behind.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Want to sell catch-up filing on Facebook?",
        text: "We run overdue-filing campaigns for tax and accounting firms, from the ads to the follow-up. Book a call and I'll show you what it could look like for your firm.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "meta-ads-compliance-accounting-firms",
    tag: "Facebook Ads",
    title: "Meta Ads Compliance for Accounting Firms: How to Avoid Getting Banned",
    date: "April 17, 2026",
    excerpt: "Accounting firms get ads rejected and accounts restricted for the same handful of reasons. Here's how to stay compliant with Meta's rules and your professional rules, and keep your account in good standing.",
    metaTitle: "Meta Ads Compliance for Accounting Firms",
    metaDescription: "How accounting firms keep Facebook ads compliant: the Special Ad Category, copy rules, professional standards and keeping your ad account in good standing.",
    image: "/blog-meta-ads-compliance-accounting-firms.webp",
    imageAlt: "Meta ads compliance for accounting firms",
    summary: [
      "Most rejections come from two things: copy that implies someone's financial situation, and promises like \"guaranteed\" results.",
      "If you advertise in the US or talk about money problems, use the Special Ad Category for financial products and services, and write ads that target with words, not settings.",
      "Meta judges the whole account, not just one ad. A verified business, a matching landing page and fewer rejected ads keep you in good standing.",
    ],
    content: [
      {
        type: "p",
        text: "Getting an ad rejected is annoying. Getting your ad account restricted is a real problem. Your campaigns stop, your leads stop, and getting it back can take weeks.",
      },
      {
        type: "p",
        text: "Accounting firms are more exposed to this than most businesses, because Meta treats money-related ads with extra care. I've seen a firm's account restricted over a single ad that implied a guarantee. So this article covers how to stay on the right side of Meta's rules, your professional rules, and how to look trustworthy in Meta's eyes. For everything else about running the ads, see our [complete guide to Facebook ads for accountants](/blog/facebook-ads-for-accountants).",
      },
      {
        type: "p",
        text: "One note before we start: Meta changes its policies often. Treat this as a practical guide, and check the current rules in Ads Manager and Meta's Advertising Standards before you launch.",
      },
      {
        type: "h2",
        text: "Rule 1: Know when the Special Ad Category applies",
      },
      {
        type: "p",
        text: "In January 2025, Meta replaced its Credit category with a broader one called financial products and services. It's required for financial services ads from advertisers based in the US or showing ads to people in the US. Meta's standards also say advertisers targeting Canada and parts of Europe need to self-identify as it rolls out there.",
      },
      {
        type: "p",
        text: "Meta's examples are things like credit, insurance, investments and bank accounts. Tax and bookkeeping aren't on that list. But Meta reviews and classifies ads on its own, and an ad that mentions taxes owed, debt or money stress can get flagged. If it's flagged and you didn't declare the category, the ad gets rejected.",
      },
      {
        type: "p",
        text: "So our approach is simple: turn it on for US campaigns and for any campaign that touches money problems. When it's on:",
      },
      {
        type: "list",
        items: [
          "Age is fixed at 18 to 65+, and all genders are included.",
          "Locations must cover at least a 15-mile (25 km) radius, so no ZIP or postal code targeting.",
          "No lookalike audiences or saved audiences, and detailed targeting is limited.",
          "Some customer lists can't be used.",
        ],
      },
      {
        type: "p",
        text: "That sounds like a big loss, and it changes how you write ads. You can't rely on settings to find the right people anymore, so the copy has to do it. That's why [ad creative matters more than targeting](/blog/facebook-ad-creative-accounting-firms) for accounting firms now.",
      },
      {
        type: "h2",
        text: "Rule 2: Never imply someone's financial situation",
      },
      {
        type: "p",
        text: "This is the rule most firms break without realizing it. Meta's personal attributes policy says ads can't assert or imply things about a person, including their financial status. The test is simple: does the ad sound like it knows something about the reader?",
      },
      {
        type: "table",
        head: [
          "Gets rejected",
          "Usually approved",
        ],
        rows: [
          [
            "\"Are you drowning in tax debt?\"",
            "\"Most owners we help are 2 to 4 years behind on filing.\"",
          ],
          [
            "\"You owe the IRS and you know it.\"",
            "\"Got a letter from the IRS or CRA? Here's what to do next.\"",
          ],
          [
            "\"Struggling to pay your taxes?\"",
            "\"Flat-rate catch-up filing. No surprise hourly bills.\"",
          ],
          [
            "\"Your business is losing money to taxes.\"",
            "\"Many business owners overpay because their books are behind.\"",
          ],
        ],
      },
      {
        type: "p",
        text: "Notice the pattern. The approved versions talk about other people, the situation or the service. They never point at \"you\" and state a money problem.",
      },
      {
        type: "p",
        text: "Full transparency: some of the best-performing ads we've run opened with a direct question like \"Years behind on your business taxes?\" They ran and they worked. But that phrasing is in a gray area and Meta can reject it at any time. If you use it, have a safer version ready.",
      },
      {
        type: "h2",
        text: "Rule 3: No promises",
      },
      {
        type: "p",
        text: "Words like \"guaranteed\", \"eliminate\" and \"make it disappear\" are the fastest way to a rejection, and repeated rejections are how accounts get restricted. Avoid:",
      },
      {
        type: "list",
        items: [
          "\"Guaranteed refund\" or \"guaranteed penalty relief\".",
          "\"We'll wipe out your tax debt\" or \"settle for pennies on the dollar\".",
          "Specific savings claims you can't back up, like \"save $20,000 this year\".",
          "Before-and-after money claims about a specific client.",
          "Fake urgency, like countdown timers or \"the IRS is coming\".",
        ],
      },
      {
        type: "p",
        text: "You can still be specific. Specific about the process (\"we pull your records and file what's missing\"), the price (\"flat fee per year filed\") and the timeline (\"your plan in 7 days\"). Specific process beats vague promises, and it converts better too. You can see how we apply this to one of the most sensitive offers in Facebook ads for overdue tax filing.",
      },
      {
        type: "h2",
        text: "Rule 4: Your professional rules apply to ads too",
      },
      {
        type: "p",
        text: "Meta's rules are only half of it. Your ads are advertising under your professional standards as well:",
      },
      {
        type: "list",
        items: [
          "In the US, IRS Circular 230 (Section 10.30) covers advertising and solicitation for anyone practicing before the IRS. It prohibits false, fraudulent or misleading claims.",
          "The AICPA Code of Professional Conduct has its own rules on advertising and solicitation, and your state board may add more, including rules on testimonials.",
          "In Canada, your provincial CPA body sets advertising rules for members.",
        ],
      },
      {
        type: "p",
        text: "In practice, that means no promised outcomes, no credentials you don't hold, no claims about other firms, and care with testimonials. If a client review mentions a dollar result, check your board's rules before you put it in an ad.",
      },
      {
        type: "h2",
        text: "How to stay in good standing with Meta",
      },
      {
        type: "p",
        text: "Here's the part most firms miss. Meta doesn't just judge each ad on its own. It looks at the whole account: who runs it, how often ads get rejected, and how people react to them. A clean history buys you some trust. A messy one makes every new ad more likely to get flagged.",
      },
      {
        type: "checklist",
        items: [
          "Verify your business in Meta Business Manager and turn on two-factor authentication for everyone with access.",
          "Have at least two admins, so one locked-out person doesn't lock out the business.",
          "Verify your website domain.",
          "Make sure the landing page matches the ad. Same offer, same wording, same firm name.",
          "Include a privacy policy link. Instant forms require one, and your website should have one too.",
          "Check Account Quality in Meta Business Suite every week for rejected ads or warnings.",
          "Fix and resubmit rejected ads instead of making near-copies. A pile of rejections looks like someone testing the rules.",
          "Don't open new ad accounts to get around a restriction. Request a review instead.",
        ],
      },
      {
        type: "h3",
        text: "What \"favorable\" looks like to Meta",
      },
      {
        type: "p",
        text: "Meta wants ads that people respond to and don't hide or report. In Ads Manager, each ad has quality, engagement rate and conversion rate rankings compared with other ads competing for the same audience. Ads that rank below average cost more to show.",
      },
      {
        type: "p",
        text: "The fastest way to keep those rankings healthy is to write like a real person, not an ad. Show your face, use plain language, and match the ad to what people find after they click. It also helps to make it clear who the ad is for, so the wrong people don't click and bounce. That's also one of the easiest ways to improve your lead quality.",
      },
      {
        type: "h2",
        text: "What to do if your ad gets rejected or your account gets restricted",
      },
      {
        type: "olist",
        items: [
          [
            "Read the reason.",
            "Ads Manager and Account Quality tell you which policy the ad broke. Don't guess.",
          ],
          [
            "Fix the actual problem.",
            "Usually that's one phrase. Rewrite it, don't just swap a word for a synonym.",
          ],
          [
            "Request a review",
            "if you think the decision was wrong. Be short and specific.",
          ],
          [
            "Don't keep resubmitting",
            "the same ad. Repeated rejections count against the account.",
          ],
          [
            "If the account is restricted,",
            "request a review through Account Quality, and pause new ads until it's resolved.",
          ],
        ],
      },
      {
        type: "p",
        text: "And remember that compliance is only the first step. A compliant ad that brings in leads you can't close is still losing money. If that's where you're stuck, read why Facebook leads don't turn into clients.",
      },
      {
        type: "faq",
        items: [
          [
            "Do accounting firms need the Special Ad Category on Meta?",
            "It's required for financial products and services ads from advertisers based in or targeting the US, and Meta says it's rolling out in Canada and parts of Europe. Tax and bookkeeping aren't on Meta's example list, but ads about money problems can be classified that way, so many firms turn it on to avoid rejections.",
          ],
          [
            "Why do accounting firm ads get rejected on Facebook?",
            "The most common reasons are copy that implies the reader's financial situation, promises like \"guaranteed\" results, and a landing page that doesn't match the ad.",
          ],
          [
            "Can my Facebook ad account get banned for tax ads?",
            "Accounts can be restricted after repeated policy violations. Keep the copy free of personal financial claims and promises, fix rejected ads properly and keep your business verified.",
          ],
          [
            "Can accountants use client testimonials in Facebook ads?",
            "Often yes, but check your professional rules first. Your state board or provincial CPA body may restrict testimonials, and any result shown can't be misleading.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Want ads that stay compliant and still convert?",
        text: "We write and run Meta ads for accounting and tax firms with compliance built in from day one. Book a call and I'll review where your ads stand.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "improve-facebook-lead-quality",
    tag: "Facebook Ads",
    title: "How to Improve Facebook Ad Lead Quality for Accounting Firms",
    date: "April 3, 2026",
    excerpt: "Getting plenty of Facebook leads but not enough good ones? Here's how accounting firms can fix lead quality with better forms, survey questions, landing pages and by telling Meta who actually became a client.",
    metaTitle: "How to Improve Facebook Lead Quality for Accountants",
    metaDescription: "How accounting firms improve Facebook lead quality: instant forms vs landing pages, qualifying questions, adding friction and Conversion Leads.",
    image: "/blog-improve-facebook-lead-quality.webp",
    imageAlt: "How to improve Facebook ad lead quality for accounting firms",
    summary: [
      "Instant forms bring the most leads for the lowest cost, but also the most people who weren't paying attention. Landing pages bring fewer, more serious leads.",
      "If you have plenty of volume, add friction on purpose: a higher intent form, 2 or 3 qualifying questions, or a landing page with a survey that filters people out.",
      "Tell Meta which leads became clients with Conversion Leads. Expect the cost per lead to rise. In one account, raw leads cost $17 while qualified leads cost $109.",
    ],
    content: [
      {
        type: "p",
        text: "\"The leads are junk.\" If I had a dollar for every time a firm owner told me that, I wouldn't need to run ads. And to be honest with you, sometimes they're right. Facebook can bring in a lot of people who never pick up the phone.",
      },
      {
        type: "p",
        text: "But lead quality isn't luck. It comes from a handful of settings and decisions you control. This article covers the ones that make the biggest difference for accounting firms. If you're newer to Facebook ads, our [complete guide to Facebook ads for accountants](/blog/facebook-ads-for-accountants) covers the whole setup first.",
      },
      {
        type: "h2",
        text: "First, check it's really a lead quality problem",
      },
      {
        type: "p",
        text: "Before you change anything, look at what's happening after the lead comes in. In one firm's CRM, about half of the leads never moved past the \"New Lead\" stage. Some of that was the CRM not being updated. But a lot of it was leads that never got a real conversation.",
      },
      {
        type: "p",
        text: "So ask three questions:",
      },
      {
        type: "olist",
        items: [
          [
            "Are we reaching them?",
            "If you're calling the next day, the lead isn't bad, it's cold. Call within the hour and text within 5 minutes.",
          ],
          [
            "Are they the wrong people?",
            "Wrong service, wrong location, no budget, wrong type of client. That's a real quality problem, and the rest of this article fixes it.",
          ],
          [
            "Are they the right people who don't sign?",
            "If you're having good conversations and not closing, that's a sales problem, not a Facebook problem. Here's [why Facebook leads don't turn into clients](/blog/facebook-leads-not-converting).",
          ],
        ],
      },
      {
        type: "p",
        text: "Only the second one is truly about lead quality. And only fixing the right problem helps.",
      },
      {
        type: "h2",
        text: "Instant forms vs. landing pages",
      },
      {
        type: "p",
        text: "This is the biggest decision for lead quality. Here's the trade-off:",
      },
      {
        type: "table",
        head: [
          "",
          "Instant form",
          "Landing page",
        ],
        rows: [
          [
            "How it works",
            "Form opens inside Facebook, details pre-filled",
            "Person clicks to your website and fills out a form",
          ],
          [
            "Cost per lead",
            "Lower",
            "Higher",
          ],
          [
            "Volume",
            "Higher",
            "Lower",
          ],
          [
            "Quality",
            "Mixed. Easy to submit without thinking",
            "Usually more serious, because it takes effort",
          ],
          [
            "Best for",
            "Urgent, simple offers with fast follow-up",
            "Higher-value services that need explaining",
          ],
        ],
      },
      {
        type: "p",
        text: "For a sense of the range: a Canadian firm running an overdue-filing instant form paid about $26 CAD per lead. A US fractional CFO firm sending people to a website form paid $136 USD per lead. Different offers and markets, so it's not a fair test, but it shows why most firms start with instant forms.",
      },
      {
        type: "p",
        text: "My rule of thumb: start with an instant form. If you're getting plenty of volume but too many poor fits, add friction. That's next.",
      },
      {
        type: "h2",
        text: "Fix 1: Use the higher intent form",
      },
      {
        type: "p",
        text: "When you build an instant form, Meta lets you choose between \"more volume\" and \"higher intent\". Higher intent adds a review step, so people have to confirm their details before they submit. It cuts down on accidental and half-hearted submissions. For accounting firms, I'd use it by default.",
      },
      {
        type: "h2",
        text: "Fix 2: Add qualifying questions",
      },
      {
        type: "p",
        text: "The fastest fix is to ask 2 or 3 questions that sort good leads from poor ones. Use multiple choice, not open text, so it's quick for them and easy for you to sort:",
      },
      {
        type: "list",
        items: [
          "\"What do you need help with?\" Back taxes, bookkeeping, a tax notice, business tax planning.",
          "\"Is this for a business or personal return?\"",
          "\"What's your business's yearly revenue?\" Use ranges.",
          "\"How many years are unfiled? No judgment.\"",
        ],
      },
      {
        type: "p",
        text: "Now, here's the thing. You don't have to reject anyone on the form. The point is to know who to call first. A business with $500,000 in revenue and four years unfiled gets a call in 5 minutes. A personal return with one year behind might get a text and a booking link.",
      },
      {
        type: "p",
        text: "Meta's instant forms also support conditional questions, so the next question can change based on the answer. Use it to route people, not to make the form longer.",
      },
      {
        type: "h2",
        text: "Fix 3: Add more survey questions when volume is high",
      },
      {
        type: "p",
        text: "If you're getting more leads than your team can handle, that's a good problem. It means you can afford to filter harder. Add one or two more questions that only a serious buyer would answer, like:",
      },
      {
        type: "list",
        items: [
          "\"When do you want to get started?\" This month, in the next 3 months, just looking.",
          "\"Have you worked with an accountant before?\"",
          "\"Are you the person who makes this decision?\"",
        ],
      },
      {
        type: "p",
        text: "Every question you add will lower your lead volume and raise your cost per lead. That's the point. You're trading cheap leads for leads worth calling. Watch cost per booked consultation, not cost per lead, to know if it's working.",
      },
      {
        type: "h2",
        text: "Fix 4: Send people to a landing page with a survey",
      },
      {
        type: "p",
        text: "If the form still isn't filtering enough, move to a landing page. A page gives you room to do two things a form can't:",
      },
      {
        type: "olist",
        items: [
          [
            "Explain the offer.",
            "Who it's for, who it isn't for, how pricing works and what happens next. People who read that and still apply are much more serious.",
          ],
          [
            "Disqualify people politely.",
            "Use a short survey before the booking calendar. If someone isn't a fit, show them a helpful resource instead of your calendar.",
          ],
        ],
      },
      {
        type: "p",
        text: "A line like \"This is for business owners with at least $250,000 in revenue\" will scare off some people. Good. Those weren't going to sign anyway. In GoHighLevel or similar tools, you can route people by their survey answers to different pages and different follow-up.",
      },
      {
        type: "p",
        text: "Landing pages also make it easier to add a short video, which helps a lot for services that need explaining. More on that in our guide to Facebook ad creative for accounting firms.",
      },
      {
        type: "h2",
        text: "Fix 5: Write ads that filter",
      },
      {
        type: "p",
        text: "Your ad copy is your first filter. If the ad says \"Need help with your taxes?\", everyone with a tax return clicks. If it says \"For contractors who are 2 or more years behind on business taxes\", the wrong people scroll past.",
      },
      {
        type: "p",
        text: "This matters even more under the Special Ad Category, where you can't narrow the audience with settings. Be specific about who it's for, and do it without implying anything about the reader's money. If you're not sure where that line is, read our guide to Meta ads compliance for accounting firms.",
      },
      {
        type: "h2",
        text: "Fix 6: Tell Meta who became a client",
      },
      {
        type: "p",
        text: "By default, Meta looks for more people who fill out forms. Not clients. Just people who fill out forms. And it's very good at finding them.",
      },
      {
        type: "p",
        text: "Meta's Conversion Leads goal fixes that. Your CRM sends updates back to Meta, like \"qualified\" or \"signed\", and Meta starts looking for more people like the ones who actually became clients. It only works with instant forms, and it works best when the stage you optimize for converts somewhere between 1% and 40% of leads. Otherwise there's too little data or it isn't selective enough.",
      },
      {
        type: "p",
        text: "Be ready for the numbers. When one of our firms started optimizing for qualified leads, raw leads cost about $17 each, but qualified leads cost about $109. That's the real cost of a good lead. It was always there, just hidden in a pile of cheap ones.",
      },
      {
        type: "h2",
        text: "A simple plan",
      },
      {
        type: "checklist",
        items: [
          "Fix follow-up first: text in 5 minutes, call within the hour.",
          "Switch your instant form to higher intent.",
          "Add 2 or 3 multiple choice qualifying questions.",
          "Write ads that say exactly who they're for.",
          "If volume is high, add 1 or 2 more questions or test a landing page with a survey.",
          "Connect your CRM to Meta and test Conversion Leads.",
          "Judge everything by cost per booked consultation and cost per signed client.",
        ],
      },
      {
        type: "p",
        text: "If you sell catch-up filing, you can see how these pieces fit together in our breakdown of Facebook ads for overdue tax filing.",
      },
      {
        type: "faq",
        items: [
          [
            "Why are my Facebook leads low quality?",
            "Usually it's a mix of instant forms that are too easy to submit, ads that don't say who they're for and slow follow-up. Add qualifying questions, use the higher intent form and call leads within the hour.",
          ],
          [
            "Should accounting firms use instant forms or landing pages?",
            "Start with instant forms for volume and lower cost. If too many leads are poor fits, test a landing page with a short survey, which brings fewer but more serious leads.",
          ],
          [
            "How many questions should a Facebook lead form have?",
            "Start with 2 or 3 multiple choice questions. If you have more leads than you can handle, add one or two more to filter harder.",
          ],
          [
            "What is Meta's Conversion Leads goal?",
            "It's a performance goal for instant form campaigns. Your CRM tells Meta which leads became qualified or signed, and Meta finds more people like them.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Tired of leads that go nowhere?",
        text: "We set up forms, surveys and follow-up that filter for the clients you actually want. Book a call and I'll show you where your leads are falling through.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "facebook-leads-not-converting",
    tag: "Facebook Ads",
    title: "Why Your Facebook Leads Aren't Turning Into Clients",
    date: "March 20, 2026",
    excerpt: "If you're talking to Facebook leads and still not signing clients, the problem probably isn't Facebook. Here's how accounting firms can find the real gap, and fix the sales side.",
    metaTitle: "Why Your Facebook Leads Aren't Becoming Clients",
    metaDescription: "Accounting firms getting Facebook leads but no clients: how to find whether it's lead quality, follow-up or sales, and how to close more consultations.",
    image: "/blog-facebook-leads-not-converting.webp",
    imageAlt: "Why your Facebook leads aren't turning into clients",
    summary: [
      "Find the stage where leads drop off: reached, booked, showed up or signed. Each one has a different fix.",
      "If people are booking calls and not signing, it's usually a sales gap, not a Facebook problem.",
      "Tell prospects what happens on the call, ask the right questions, give a clear price and plan, and ask for the decision before you hang up.",
    ],
    content: [
      {
        type: "p",
        text: "It's easy to blame Facebook. The leads are bad, they're tire kickers, they're just shopping around. And sometimes that's true. But I've seen this time and time again: a firm fixes its lead quality, gets real people on the phone, and still doesn't sign many of them.",
      },
      {
        type: "p",
        text: "At that point, it isn't a Facebook problem. It's a sales problem. And the good news is that a sales problem is a lot cheaper to fix than a marketing one. This article walks through how to find the real gap and what to do about it. For the ad side of things, see our [complete guide to Facebook ads for accountants](/blog/facebook-ads-for-accountants).",
      },
      {
        type: "h2",
        text: "Find where leads drop off",
      },
      {
        type: "p",
        text: "Leads to clients doesn't paint the full picture. You need to see each stage. Pull the last 90 days from your CRM and fill this in:",
      },
      {
        type: "table",
        head: [
          "Stage",
          "What it tells you",
          "If it's low",
        ],
        rows: [
          [
            "Leads reached",
            "Is your follow-up fast enough?",
            "Speed and persistence",
          ],
          [
            "Consultations booked",
            "Are the leads interested and qualified?",
            "Lead quality and the first call",
          ],
          [
            "Consultations attended",
            "Did they trust you enough to show up?",
            "Reminders and a pre-call video",
          ],
          [
            "Clients signed",
            "Did the call give them a reason to say yes?",
            "Your sales process",
          ],
        ],
      },
      {
        type: "p",
        text: "Every stage leaks a little. The question is which one leaks the most. Fixing that one stage is usually worth more than doubling your ad budget.",
      },
      {
        type: "h2",
        text: "If you're not reaching them, it's speed",
      },
      {
        type: "p",
        text: "Facebook leads go cold fast. A well-known study in Harvard Business Review found that companies that contacted leads within an hour were about seven times more likely to qualify them than those who waited longer. And people often fill out forms for two or three firms at once.",
      },
      {
        type: "p",
        text: "In one firm's CRM, about half the leads never moved past \"New Lead\". Before you blame the ads, make sure someone is texting within 5 minutes and calling within the hour, with a few follow-ups over the first week.",
      },
      {
        type: "h2",
        text: "If they're not booking, check quality and the first call",
      },
      {
        type: "p",
        text: "If you're reaching people but few of them book a consultation, either they're the wrong people or the first conversation isn't giving them a reason to take the next step. We go through how to filter for better leads in [how to improve Facebook lead quality](/blog/improve-facebook-lead-quality). The first call should be short: confirm what they need, make them feel safe, and book the consultation while you have them on the phone.",
      },
      {
        type: "h2",
        text: "If they book and don't sign, it's a sales gap",
      },
      {
        type: "p",
        text: "This is the one firms don't like to hear. If people are taking time out of their day to talk to you and still not signing, the ad did its job. Something on the call didn't.",
      },
      {
        type: "p",
        text: "I'll be honest about my own experience here. I went back through 44 of my own sales calls and graded them. Rapport was fine. But I almost never asked for the sale. Calls ended with \"I'll send you the details\" and no clear next step. In about 4 out of 10 lost deals, I found out the person wasn't a fit only after I'd pitched. And in about 1 in 5, the person who made the decision wasn't even on the call.",
      },
      {
        type: "p",
        text: "None of that is Facebook's fault. Here's what fixed it.",
      },
      {
        type: "h3",
        text: "1. Educate them on the process before the call",
      },
      {
        type: "p",
        text: "Most people have never hired an accountant this way. They don't know what the call is, how long it takes or whether they'll be pressured. Uncertainty makes people cancel, show up guarded or say \"let me think about it\".",
      },
      {
        type: "p",
        text: "So tell them. In the confirmation text and email, spell it out: \"This is a 20-minute call. We'll ask about your situation, tell you what we'd do and give you a price. If it's not a fit, we'll tell you.\" A short video from the accountant before the call does this even better.",
      },
      {
        type: "h3",
        text: "2. Ask before you pitch",
      },
      {
        type: "p",
        text: "Don't explain your services in the first five minutes. Ask questions first:",
      },
      {
        type: "list",
        items: [
          "What's going on, and why now?",
          "What have you tried before, and what happened?",
          "Who else is involved in this decision, and are they on this call?",
          "What would it mean for you to have this sorted?",
          "Is anything stopping you from getting started this month?",
        ],
      },
      {
        type: "p",
        text: "Then repeat their problem back in their words before you explain how you'd help. People don't care who you are until they know you can help them.",
      },
      {
        type: "h3",
        text: "3. Give one clear price and plan",
      },
      {
        type: "p",
        text: "\"It depends\" is not an answer people can say yes to. Give a clear scope, a clear price (or a clear range with what moves it) and what happens in the first week. If cost is a worry, offer a payment plan or staged pricing. Price certainty wins.",
      },
      {
        type: "h3",
        text: "4. Ask for the decision",
      },
      {
        type: "p",
        text: "This is the step most accountants skip, because it feels pushy. It isn't. Something like: \"Based on what you've told me, this is what I'd recommend. Do you want to get started?\" Then stop talking.",
      },
      {
        type: "p",
        text: "If they hesitate, ask what's making them hesitate. Usually it's one specific worry you can answer right there. \"Send me a proposal\" often means \"I'm not sure yet\", and a proposal sitting in an inbox rarely closes itself.",
      },
      {
        type: "h3",
        text: "5. Follow up like it matters",
      },
      {
        type: "p",
        text: "Some people really do need time. Book the follow-up call before you hang up, send the agreement within an hour, and check in within a few days. Don't let a warm lead go quiet for two weeks.",
      },
      {
        type: "h2",
        text: "Make sure the ad and the call match",
      },
      {
        type: "p",
        text: "One more thing that hurts close rates: an ad that promises one thing and a call that sells another. If the ad says \"flat-rate catch-up filing\" and the call turns into a long talk about monthly packages, people feel misled.",
      },
      {
        type: "p",
        text: "Keep the promise consistent from the ad to the landing page to the call. And keep it honest. Over-promising in the ad doesn't just risk your ad account (see Meta ads compliance for accounting firms), it sets up a call you can't close.",
      },
      {
        type: "p",
        text: "The same goes for creative. Ads that show a real person from your firm, talking plainly, attract people who already trust you a little before the call. More on that in our guide to Facebook ad creative for accounting firms.",
      },
      {
        type: "h2",
        text: "A quick self-check",
      },
      {
        type: "checklist",
        items: [
          "We text new leads within 5 minutes and call within the hour.",
          "One person owns follow-up.",
          "Every booked call gets a confirmation that explains what happens on the call.",
          "We ask questions before we explain our services.",
          "All decision makers are on the call.",
          "We give one clear price and plan on the call.",
          "We ask for the decision before hanging up.",
          "Every lost lead gets a reason logged in the CRM.",
        ],
      },
      {
        type: "p",
        text: "If your offer is overdue filing, the sales call has its own challenges, mostly fear and shame. We cover how to handle those in [Facebook ads for overdue tax filing](/blog/facebook-ads-overdue-tax-filing).",
      },
      {
        type: "faq",
        items: [
          [
            "Why are my Facebook leads not converting?",
            "Find the stage where they drop off. If you're not reaching them, speed up follow-up. If they don't book, look at lead quality. If they book and don't sign, it's usually the sales process.",
          ],
          [
            "How fast should accounting firms call Facebook leads?",
            "Text within 5 minutes and call within the hour. Leads go cold quickly, and many people contact more than one firm on the same day.",
          ],
          [
            "How do I close more accounting consultations?",
            "Explain what happens on the call before it starts, ask questions before you pitch, give one clear price and plan, make sure decision makers are on the call and ask for the decision.",
          ],
          [
            "Are Facebook leads worse than referrals?",
            "They're usually colder, because the person doesn't know you yet. That's why fast follow-up, a short video and a clear process matter more for Facebook leads.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Getting leads but not clients?",
        text: "We look at your whole process, from the ad to the signed client, and fix the stage that's leaking. Book a call and we'll find it together.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "facebook-ad-creative-accounting-firms",
    tag: "Facebook Ads",
    title: "Facebook Ad Creative for Accounting Firms: What to Use and When",
    date: "March 6, 2026",
    excerpt: "Images, carousels, selfie videos, client stories and webinars all have a job in an accounting firm's Facebook ads. Here's which format to use for which service, and why video matters when people don't understand what you sell yet.",
    metaTitle: "Facebook Ad Creative for Accounting Firms",
    metaDescription: "Which Facebook ad formats work for accounting firms: images, carousels, selfie videos, client stories and webinars, and when video wins.",
    image: "/blog-facebook-ad-creative-accounting-firms.webp",
    imageAlt: "Facebook ad creative for accounting firms: what to use and when",
    summary: [
      "Creative is targeting now. In one campaign, two ads with the same audience and offer cost $20 and $113 per lead.",
      "Match the format to how much the buyer already understands. Urgent problems sell with a simple image. Services like tax planning need video to explain them.",
      "Give Meta a range of genuinely different ads, not small variations, and refresh them before the same people see them too often.",
    ],
    content: [
      {
        type: "p",
        text: "Most accounting firms spend hours on targeting and minutes on the ad itself. It should be the other way around.",
      },
      {
        type: "p",
        text: "Here's why. In one campaign we ran for a tax firm, with the same audience and the same offer, one ad cost $20 per lead and another cost $113. The only difference was the creative. That's nearly 6x the cost from one decision. This article covers the formats that work for accounting firms and when to use each one. For the full picture on running the ads, see our [complete guide to Facebook ads for accountants](/blog/facebook-ads-for-accountants).",
      },
      {
        type: "h2",
        text: "Why creative matters more than ever",
      },
      {
        type: "p",
        text: "Meta's ad system now leans heavily on the ad itself to decide who sees it. Meta's own guidance is to give it a range of genuinely different ads, so it can match the right message to the right person. Small tweaks to one ad don't count.",
      },
      {
        type: "p",
        text: "And if you're under the Special Ad Category, which most firms advertising in the US should be, you can't narrow your audience much anyway. So the ad has to do the targeting. An ad about contractors with messy books finds contractors. We explain the rules behind that in [Meta ads compliance for accounting firms](/blog/meta-ads-compliance-accounting-firms).",
      },
      {
        type: "h2",
        text: "Start with how much the buyer understands",
      },
      {
        type: "p",
        text: "Before you pick a format, ask one question: does the person seeing this ad already understand what they need?",
      },
      {
        type: "list",
        items: [
          "Problem aware: they know they have a problem but haven't looked for help yet. \"I'm three years behind on taxes.\" They don't need much explaining. Name the problem and give them a next step.",
          "Problem unaware: they don't know there's a problem. \"I'm probably paying too much tax, but I don't know that.\" They need to learn something before they'll act.",
          "Solution aware: they know what fixes it and they're comparing options. These people are usually searching on Google, not scrolling Facebook.",
        ],
      },
      {
        type: "p",
        text: "The bigger the gap between what someone understands and what you're selling, the more the ad has to teach. And nothing teaches faster than video.",
      },
      {
        type: "h2",
        text: "The formats, and when to use each",
      },
      {
        type: "h3",
        text: "Single image",
      },
      {
        type: "p",
        text: "Simple, fast to make and great for urgent, easy-to-understand problems. One clear line of text on an image that people recognize: a sealed tax envelope, a shoebox of receipts, a calendar with a deadline circled.",
      },
      {
        type: "p",
        text: "Best for: overdue filing, tax notices, catch-up bookkeeping. These are problems people already feel, which is why images worked so well in our [overdue tax filing campaigns](/blog/facebook-ads-overdue-tax-filing).",
      },
      {
        type: "h3",
        text: "Carousel",
      },
      {
        type: "p",
        text: "A carousel lets you show several cards people swipe through. It's great for teaching in small steps or showing a process.",
      },
      {
        type: "p",
        text: "Best for: \"5 signs your books are costing you money\", \"What happens in your first week with us\", or a step-by-step of how catch-up filing works. Use it when you need a bit more explaining than one image can do.",
      },
      {
        type: "h3",
        text: "Selfie video",
      },
      {
        type: "p",
        text: "A partner or accountant talking to their phone camera for 20 to 60 seconds. No studio, no script on a teleprompter, just a real person explaining something clearly.",
      },
      {
        type: "p",
        text: "This is the format I push the most, and the reason being is simple: people don't trust companies, people trust people. Accounting is a high-trust vertical, and seeing the actual person they'd work with lowers the biggest barrier. It also tends to look like normal content, so people don't scroll past it as an ad.",
      },
      {
        type: "p",
        text: "Best for: almost everything, and especially any service that needs explaining.",
      },
      {
        type: "h3",
        text: "Client stories and UGC",
      },
      {
        type: "p",
        text: "UGC means user-generated content: videos that look like they were filmed by a regular person, not a brand. For accounting firms, the best version is a real client explaining what it was like to work with you.",
      },
      {
        type: "p",
        text: "Best for: building trust with people who are close to deciding, and retargeting people who have already seen your ads. One caution: check your state board or provincial CPA body's rules on testimonials, and never show a dollar result as a promise.",
      },
      {
        type: "h3",
        text: "Text-style posts",
      },
      {
        type: "p",
        text: "A plain post that reads like a normal update from a person, sometimes with a simple background. It doesn't look like an ad, so it gets read.",
      },
      {
        type: "p",
        text: "Best for: testing new angles cheaply. If a message works as a text post, it usually works in every other format too.",
      },
      {
        type: "h3",
        text: "Webinars and longer videos",
      },
      {
        type: "p",
        text: "For bigger decisions, like tax planning for business owners, a 30 to 45 minute webinar or a longer video does the teaching that an ad can't. The ad gets the registration. The webinar builds the trust. The consultation closes.",
      },
      {
        type: "h2",
        text: "Why tax planning needs video",
      },
      {
        type: "p",
        text: "Let's say, for example, you want to sell tax planning on Facebook. Here's the problem: most business owners don't know what tax planning is. They think it's their accountant filing their return. They're not going to opt into something they don't fully understand.",
      },
      {
        type: "p",
        text: "So you have to close the educational gap. You can do that in the ad itself (a 60-second video explaining one strategy and who it's for), on the landing page (a short video from the partner above the form), or with a webinar. Ideally, all three work together.",
      },
      {
        type: "p",
        text: "This is also why tax-savings ads cost more per lead in our data, $48 to $111 compared with $13 to $30 for urgent problems. The buyer needs more convincing. Video is how you do that without the cost per lead getting out of hand.",
      },
      {
        type: "h2",
        text: "Match the format to the service",
      },
      {
        type: "table",
        head: [
          "Service",
          "Buyer",
          "Formats to lead with",
        ],
        rows: [
          [
            "Overdue filing and tax notices",
            "Problem aware, urgent",
            "Single image, selfie video, text-style post",
          ],
          [
            "Catch-up bookkeeping",
            "Problem aware",
            "Image, carousel showing the process",
          ],
          [
            "Switching accountants",
            "Frustrated, comparing",
            "Selfie video, client stories",
          ],
          [
            "Tax planning and advisory",
            "Often problem unaware",
            "Selfie video, longer video or webinar, video on the landing page",
          ],
          [
            "Niche offers (contractors, traders)",
            "Depends on the niche",
            "Selfie video that names the niche in the first line",
          ],
        ],
      },
      {
        type: "h2",
        text: "The hook decides everything",
      },
      {
        type: "p",
        text: "Whatever the format, the first line or first two seconds decide whether anyone sees the rest. Name the problem the way the client would say it to a friend. \"Years behind on your taxes?\" beats \"Comprehensive tax resolution services\" every time.",
      },
      {
        type: "p",
        text: "Keep it plain and real. Over-polished stock photos and AI graphics tend to get scrolled past, and they don't build trust. And make it clear who the ad is for, so the wrong people skip it. That's one of the cheapest ways to improve your lead quality.",
      },
      {
        type: "h2",
        text: "How many ads, and how often to refresh",
      },
      {
        type: "list",
        items: [
          "Start with 3 to 6 genuinely different ads: different angles and different formats, not five colors of the same image.",
          "Give each one a fair chance before judging. Don't kill an ad after one day.",
          "Watch frequency, which is how many times the average person has seen your ad. When it climbs past about 5 and cost per lead rises, add new creative.",
          "When something wins, make it in a new format. A winning image becomes a selfie video, and a winning video becomes a carousel.",
        ],
      },
      {
        type: "p",
        text: "And remember that good creative brings people to the call, but it doesn't sign them. If people are booking and not becoming clients, read why Facebook leads don't turn into clients.",
      },
      {
        type: "faq",
        items: [
          [
            "What type of Facebook ads work best for accountants?",
            "Selfie videos from a real person at the firm work well for most services. Simple images work for urgent problems like overdue filing. Services that need explaining, like tax planning, need video.",
          ],
          [
            "Should accounting firms use video in Facebook ads?",
            "Yes, especially for services people don't fully understand. Video closes the education gap and builds trust, because people trust people more than firms.",
          ],
          [
            "How many Facebook ads should an accounting firm run?",
            "Start with 3 to 6 genuinely different ads, and refresh them when frequency rises above about 5 and cost per lead starts to climb.",
          ],
          [
            "Can accountants use client testimonials in ads?",
            "Often yes, but check your state board or provincial CPA body's rules first, and never present a client's result as a promise.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Need ads that people actually stop for?",
        text: "We plan and produce Facebook ad creative for accounting and tax firms, from selfie video scripts to carousels. Book a call and I'll show you what would work for your firm.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "google-business-profile-for-accountants",
    tag: "SEO/AEO",
    title: "Google Business Profile for Accountants: A Step-by-Step Setup Guide",
    date: "July 11, 2025",
    excerpt:
      "A 16-step walkthrough, with screenshots, for setting up and ranking your accounting firm's Google Business Profile: categories, services, reviews, listings, schema and tracking.",
    metaTitle: "Google Business Profile for Accountants: Step-by-Step",
    metaDescription:
      "A step-by-step guide for accounting firms to set up and rank a Google Business Profile: categories, services, reviews, citations, schema and ranking tracking.",
    image: "/blog-gbp-step-by-step-accounting-firms.webp",
    imageAlt: "Google Business Profile for accountants: a step-by-step setup guide",
    summary: [
      "Pick your categories carefully, finish every section and use your real business name. Keyword-stuffing the name can get you suspended.",
      "Reviews, consistent listings and answering the phone matter most. Chat and Q&A are gone, so your website now answers client questions.",
      "Track your rankings by location, since you can rank first at your door and nowhere ten blocks away.",
    ],
    content: [
      { type: "p", text: "So when someone searches \"tax preparer near me\" or \"accountant in [your city],\" the first thing they usually see is not a website. It's a map with three firms on it. That's the Google Business Profile, and it's one of the few places where a smaller firm can show up next to a bigger one without paying for ads." },
      { type: "p", text: "I've spent over five years working with accounting firms, and this is everything I'd tell you about ranking in Google Maps, for free. This guide walks through the steps I'd work through, in order. Some take five minutes. A few take an afternoon. You don't need to be a marketer to follow it, and the technical parts can be handed to whoever runs your website." },
      { type: "p", text: "One note before we start. Google changes this product a lot. Chat, call history and the Q&A section have all been removed over the last couple of years, so I've left them out and told you what to do instead." },
      { type: "h2", text: "Quick Terminology" },
      { type: "p", text: "**Google Map Pack:** the box of three local listings and a map that shows up when someone searches something like \"accountant near me\" or \"tax preparer [city].\" Google shows it when it thinks the person wants a business nearby." },
      { type: "image", src: "/blog-gbp-map-pack.webp", alt: "Google Map Pack results for an accountant search showing three accounting firms next to a map", width: 1000, height: 453 },
      { type: "p", text: "**Google Maps:** the app and site that shows local businesses with their hours, details and reviews. A lot of people use it on their phones." },
      { type: "p", text: "**Google Business Profile:** your free listing on Google Maps and Search. It used to be called Google My Business, and some people still call it that. I'll say \"Google Business Profile\" (GBP) throughout." },
      { type: "list", items: ["**Impressions:** how many times your listing was shown in search or on the map.", "**Clicks:** how many times someone clicked something on your listing, like your website, the call button or directions.", "**Click-through rate (CTR):** clicks divided by impressions. A higher number means your listing is convincing people.", "**Conversion rate:** the share of those people who actually become a consultation or a client."] },
      { type: "h2", text: "Step 1: Verify Your Business Listing" },
      { type: "p", text: "Before you can rank, your profile has to be verified. If you haven't created one yet, start at [google.com/business](https://www.google.com/business/)." },
      { type: "p", text: "Google will ask you to verify. Depending on your business, that can be a postcard, a phone call, an email, or a short video of your office and signage. Postcards can take over a week, so don't wait until the middle of tax season." },
      { type: "p", text: "To check whether you're done, search your business name on Google while signed in to the account you used. If you see a message that says your verification code should arrive by mail, you're not finished yet." },
      { type: "image", src: "/blog-gbp-verification.webp", alt: "Google Business Profile notice saying the verification code should arrive by mail within 12 days", width: 856, height: 381 },
      { type: "p", text: "If you work from home and don't meet clients there, hide your street address and use a service area instead. Google doesn't allow listings for locations that don't really exist." },
      { type: "p", text: "Do the same for Bing. [Bing Places](https://www.bingplaces.com/) lets you import your Google profile, which usually skips a second verification." },
      { type: "h2", text: "Step 2: Choose the Right Categories" },
      { type: "p", text: "Categories tell Google what your firm actually does. They're one of the biggest levers you have, and you can't make up your own. You pick from Google's list." },
      { type: "p", text: "**Your primary category** should match where most of your revenue comes from. Which one is right depends on your firm, so check what the top firms in your city are using. Common choices for accounting firms include:" },
      { type: "list", items: ["Accountant", "Accounting firm", "Certified public accountant", "Tax preparation service", "Bookkeeping service", "Tax consultant"] },
      { type: "image", src: "/blog-gbp-categories.webp", alt: "Google Business Profile category list for an accounting firm with Accounting firm as the primary category", width: 435, height: 218 },
      { type: "p", text: "Category names and availability vary a little by country, so use whatever Google shows you when you type." },
      { type: "p", text: "**Additional categories:** Google says to use the fewest categories it takes to describe your core business, and not to add one for every service. I'd stay at 2 to 4 in total. Too many dilute the primary category and make it harder for Google to know when to show you." },
      { type: "p", text: "Here's how to change them:" },
      { type: "olist", items: [["Open your profile and click Edit profile.", ""], ["Click Business category.", ""], ["Set your primary category, then add your additional ones.", ""]] },
      { type: "image", src: "/blog-gbp-edit-profile.webp", alt: "Google Business Profile dashboard with the Edit profile button highlighted", width: 695, height: 532 },
      { type: "h3", text: "Spy on the firms already ranking" },
      { type: "p", text: "The easiest way to choose is to see what the top firms in your city picked. A free Chrome extension called GMB Everywhere shows the categories on any listing. Some of its features are paid, so check what you need before upgrading." },
      { type: "olist", items: [["Install the GMB Everywhere extension from the Chrome Web Store.", ""], ["Go to Google Maps and search for something like \"accountant [your city]\" or \"tax preparation [your city].\"", ""], ["Look for the GMB Cat:", "label on each listing. That lists the categories each firm uses."], ["Compare, then adjust your own.", "Not every category will be available to you, so pick the ones that make sense."]] },
      { type: "h2", text: "Step 3: Business Name and Description" },
      { type: "h3", text: "Business name" },
      { type: "p", text: "Use your real business name, exactly as it appears on your website, signage and letterhead. You'll see advice online to add keywords like \"Tax Services\" to your Google name for a ranking boost. Don't. Google's guidelines say your name should reflect your real-world name, and unnecessary extras in the name can get your profile suspended. A suspended profile in the middle of tax season costs far more than any boost is worth." },
      { type: "p", text: "Keep it identical everywhere: Google, your website, Facebook, LinkedIn and every directory. If they don't match, Google may change your name back to what it sees on your website." },
      { type: "h3", text: "Business description" },
      { type: "p", text: "This is where you can put your services and location into plain words. Don't stuff keywords. Say who you help and what you do. Google doesn't allow links or promotions and prices in the description." },
      { type: "h2", text: "Step 4: Complete Every Section" },
      { type: "p", text: "Fill in everything Google gives you a box for. Every empty section is a place a competitor looks more complete than you." },
      { type: "list", items: ["**Hours.** Add your regular hours, then set **special hours** for tax deadlines, extended tax-season hours and holidays. If you take calls in the evening, say so. I cover that in [Generate More Accounting Phone Calls](/blog/gbp-phone-calls).", "**Phone and website.** Use a local number if you can. Keep the number identical to the one on your website.", "**Services** (see Step 7), **appointment link** (Step 12) and **service areas.**", "**Attributes.** Add the ones that apply to you, like online appointments or languages spoken.", "**Photos** (Step 6)."] },
      { type: "image", src: "/blog-gbp-profile-screen.webp", alt: "Google Business Profile dashboard showing the Profile Strength indicator", width: 695, height: 532 },
      { type: "h2", text: "Step 5: Post Regularly" },
      { type: "p", text: "Your profile has options like **Add update**, **Create an offer** and **Add event**. Posts keep your profile active, give you another place to link to your services, and give Google more context about what you do. Treat them as a supporting signal. They won't carry your rankings on their own." },
      { type: "image", src: "/blog-gbp-posts-add-update.webp", alt: "Google Business Profile dashboard with Add update and Create an offer highlighted", width: 706, height: 535 },
      { type: "p", text: "Posts don't need to be fancy. Ideas that work for accounting firms:" },
      { type: "list", items: ["**Deadline reminders.** For example, the April 15 and October 15 filing dates in the US, or April 30 and June 15 in Canada.", "**Service posts.** One post per service you want more calls for, like corporate tax, bookkeeping catch-up or back taxes.", "**Tax tips.** Keep it general. Don't give personal tax advice or promise refunds.", "**Blog posts.** Share your latest article with a short summary and a link.", "**Review showcases.** Post a client review (with their permission) and thank them.", "**Behind the scenes.** Your team, your office, a firm milestone."] },
      { type: "h3", text: "How often should you post?" },
      { type: "p", text: "Look at what the top firms in your city do, then beat it. GMB Everywhere has a **Post Audit** button next to each listing. Search for \"accountant [your city],\" scroll to the top listing and click it." },
      { type: "image", src: "/blog-gbp-post-audit.webp", alt: "GMB Everywhere Post Audit button next to a Google Maps listing", width: 415, height: 120 },
      { type: "p", text: "It takes about 30 seconds to scan and shows a posting history for that listing." },
      { type: "image", src: "/blog-gbp-post-analysis.webp", alt: "GMB Everywhere post analysis chart showing how often a competitor posts on Google Business Profile", width: 1000, height: 754 },
      { type: "p", text: "In that example the top listing posts about every 12 days, which is 2 or 3 posts a month. So we'd aim for 3 to 5 posts a month." },
      { type: "p", text: "To save time, schedule posts in batches. A scheduler like OneUp can publish to your Business Profile for you. Free limits change, so check their current plans." },
      { type: "h2", text: "Step 6: Add Real Photos" },
      { type: "p", text: "Add 1 to 3 new photos a month if you can. Use real photos only: your front door and signage, the inside of your office, your meeting room, and your team. Avoid stock photos. They don't help and can hurt trust." },
      { type: "image", src: "/blog-gbp-add-photo.webp", alt: "Google Business Profile dashboard with Add photo highlighted", width: 700, height: 530 },
      { type: "p", text: "You may see advice to \"geotag\" your photos with an EXIF tool so Google thinks they were taken at your location. Skip it. Google removes that data when you upload, and published tests found no ranking benefit. Your time is better spent on the other steps." },
      { type: "h2", text: "Step 7: List Your Services (Service Mirroring)" },
      { type: "p", text: "Add the services you offer under each category you picked in Step 2, and don't repeat the same service under several categories. Then match the descriptions to the ones on your website's service pages." },
      { type: "olist", items: [["Click Edit services.", ""], ["Add your services under each category.", ""], ["For each service, write a short description that matches your website.", ""]] },
      { type: "image", src: "/blog-gbp-edit-services.webp", alt: "Google Business Profile dashboard with Edit services highlighted", width: 693, height: 533 },
      { type: "p", text: "Examples:" },
      { type: "list", items: ["**Tax preparation:** personal tax returns, corporate tax returns, self-employed and sole proprietor returns, back taxes and unfiled returns, IRS or CRA audit and notice help.", "**Bookkeeping:** monthly bookkeeping, catch-up bookkeeping, payroll.", "**Advisory:** tax planning, business advisory, fractional CFO."] },
      { type: "p", text: "Only list what you actually offer. If you serve a niche, like non-profits or independent contractors, name it." },
      { type: "h2", text: "Step 8: Keep Your Name, Address and Phone the Same Everywhere" },
      { type: "p", text: "This is called NAP consistency. Google compares your business details across the web. When they match, Google trusts them more. When they don't, it hesitates. Check that your name, address and phone are identical on your website, Google profile, Facebook, LinkedIn and every directory. Small things count: \"Suite\" versus \"Ste.\" or \"Street\" versus \"St.\"." },
      { type: "p", text: "You can build these listings yourself or pay a service. Paid options like BrightLocal and Whitespark will build and clean up listings for you. Pricing changes, so check current rates. Doing it by hand is fine too." },
      { type: "h3", text: "Where to list an accounting firm" },
      { type: "list", items: ["Google Business Profile and Bing Places", "Apple Business Connect", "Yelp", "Facebook and LinkedIn company pages", "Better Business Bureau ([bbb.org](https://www.bbb.org/))", "Yellow Pages ([yellowpages.com](https://www.yellowpages.com/) in the US, [yellowpages.ca](https://www.yellowpages.ca/) in Canada)", "Trustpilot", "Your professional body's directory: your state CPA society in the US, or your provincial CPA body in Canada. Enrolled Agents can also look at the National Association of Enrolled Agents directory."] },
      { type: "p", text: "The professional directories matter more than the generic ones because they confirm your credentials." },
      { type: "h2", text: "Step 9: Build a Review Strategy" },
      { type: "p", text: "Reviews matter a lot for accounting firms, because choosing an accountant is a trust decision. A star rating is helpful, but what a client writes about their experience is what convinces the next person." },
      { type: "image", src: "/blog-gbp-ask-for-reviews.webp", alt: "Google Business Profile dashboard with Ask for reviews highlighted", width: 687, height: 529 },
      { type: "h3", text: "How to ask" },
      { type: "list", items: ["Ask at a good moment: after a return is filed, a refund arrives, or a CRA or IRS notice is resolved.", "Send the direct review link by email or text. Make it a one-click ask.", "Ask every client, not only the ones you expect to be happy. Don't offer rewards for reviews. Google doesn't allow it.", "Ask what you helped them with. Reviews that mention your service and city tend to read as more useful."] },
      { type: "h3", text: "How to reply" },
      { type: "p", text: "Reply to every review, good or bad, on Google and on Facebook. Accounting has one extra rule: **never confirm that someone is a client or mention details about their file.** Even a friendly \"thanks for trusting us with your return\" can say too much." },
      { type: "h3", text: "A few more rules" },
      { type: "list", items: ["Don't review your own profile, and make sure no one who manages it does either.", "Check your professional body's rules on testimonials and reviews. They differ by state and province.", "Put a reviews page on your website with links to your Google, Facebook and directory profiles."] },
      { type: "h2", text: "Step 10: Answer the Phone and Track Missed Calls" },
      { type: "p", text: "Google removed chat and call history from Business Profile in 2024, so customers can't message you from your listing any more. What's left is calls and your website, which makes how you handle calls matter more." },
      { type: "list", items: ["Make sure someone answers during your listed hours, especially in tax season. If you can't, use a voicemail that promises a call back the same day.", "Call back missed calls quickly. A prospect who doesn't get an answer calls the next firm on the map.", "Track your calls. Use a call tracking number or your phone system's call log to see how many calls come in and which ones you miss."] },
      { type: "image", src: "/blog-gbp-missed-calls.webp", alt: "Missed calls report showing the worst weekday and hour for missed calls", width: 1000, height: 425 },
      { type: "p", text: "Look for patterns like that. If most of your missed calls come at lunchtime, move your lunch." },
      { type: "h2", text: "Step 11: Answer Client Questions on Your Website" },
      { type: "p", text: "The old Questions and Answers section is gone. Google has replaced it with an AI-powered **Ask** button on Maps. It answers questions about your firm using your profile, your website and your reviews, so your website is now where those answers come from." },
      { type: "p", text: "What to do:" },
      { type: "olist", items: [["Write the questions clients actually ask and answer them on your website, on an FAQ page and on your service pages.", ""], ["Search for your firm in Google Maps and use the Ask button yourself.", "Check whether the answers about your hours, services and fees are right."], ["If something is wrong, fix the source:", "your profile or your website."]] },
      { type: "p", text: "To find questions, search for your main service and look at **People also ask**. Click one and Google shows more." },
      { type: "p", text: "Good questions for accounting firms:" },
      { type: "list", items: ["How much does it cost to have my taxes done?", "Do you work with self-employed people and small businesses?", "Can you help if I haven't filed in several years?", "Do you represent clients in an IRS or CRA audit?", "Do you offer virtual appointments?", "What do I need to bring to my first meeting?"] },
      { type: "h2", text: "Step 12: Add an Appointment Link" },
      { type: "p", text: "Add a link to your consultation booking page so people can book from your profile. The native \"Book\" button only appears for certain categories and scheduling providers, but you can add your own appointment link whatever tool you use." },
      { type: "image", src: "/blog-gbp-booking-providers.webp", alt: "Reserve with Google scheduling providers that integrate with Google Business Profile", width: 1000, height: 625 },
      { type: "list", items: ["In your profile, open the booking or appointment section and add your link.", "Link to your consultation booking page, not your homepage.", "Add UTM parameters to the link (for example utm_source=google and utm_medium=organic) so you can see bookings from your profile in Google Analytics.", "Google's help page on bookings: [Set up bookings through a provider](https://support.google.com/business/answer/7475773)."] },
      { type: "p", text: "If you'd rather have people message you through your website, that works too. But an easy way to book usually gets more bookings than a contact form." },
      { type: "h2", text: "Step 13: Add Local Business Schema to Your Website" },
      { type: "p", text: "Schema markup is a snippet of code that tells Google your business details in a format it reads easily. It helps confirm that the name, address and phone on your website match your Business Profile. This one is best handled by whoever manages your website." },
      { type: "olist", items: [["Open a schema generator.", "Try [technicalseo.com's Schema Markup Generator](https://technicalseo.com/tools/schema-markup-generator/)."], ["Choose Local Business, then pick the most specific type available.", "For accounting firms that's AccountingService."], ["Fill in everything:", "name, address, phone, website, hours and social profiles. Use [latlong.net](https://www.latlong.net/) to find your latitude and longitude."], ["Copy the code and send it to your web developer.", ""]] },
      { type: "image", src: "/blog-gbp-schema-generator.webp", alt: "Schema markup generator form for a local business", width: 1000, height: 536 },
      { type: "p", text: "Here's what the finished code looks like, using made-up details:" },
      { type: "p", text: "Put it on your homepage and your contact page (and on each location page if you have more than one office). The details must match your Google profile exactly." },
      { type: "h2", text: "Step 14: Run Local Ads (After You Have Reviews)" },
      { type: "p", text: "If you're not showing up yet, or you want to show up beyond your own neighbourhood, paid local ads can fill the gap while your organic rankings build. Google Ads and Local Services Ads (available in some categories and regions) can put your firm at the top of the results. I go through the second one in [Google Local Services Ads for Accounting Firms](/blog/google-local-services-ads-accounting-firms)." },
      { type: "h2", text: "Step 15: Track Your Rankings with Local Falcon" },
      { type: "p", text: "[Local Falcon](https://www.localfalcon.com/) shows where your profile ranks across a grid of points around your office, for a keyword you choose. That matters because local rankings change from street to street. You might be #1 at your front door and nowhere ten blocks away." },
      { type: "image", src: "/blog-gbp-local-falcon.webp", alt: "Local Falcon grid showing Google Maps ranking at different points around a business", width: 1000, height: 528 },
      { type: "list", items: ["Pricing starts at $24.99 a month on the Starter plan, with 7,500 credits. Each pin on the grid uses a credit, so a 3x3 grid uses 9. It has a free trial, but no free plan.", "Track terms like \"accountant,\" \"tax preparation\" and \"bookkeeping\" around your office.", "Run the same scans once a month so you can see the effect of the steps above."] },
      { type: "h2", text: "Step 16 (Optional): Embed a Google Map on Your Website" },
      { type: "p", text: "You can add an interactive map to your contact page. It's helpful for visitors, and it keeps your location details in one place. I wouldn't expect a ranking boost from it, so treat it as low priority. Google's tools for this change from time to time, so your screens may look different from these." },
      { type: "olist", items: [["In your profile, find Add a map to your website and click it.", ""], ["Click Try it now.", ""], ["Choose the Basic design.", ""], ["Click Code, then HTML.", "Send that code to your web developer."], ["Finish the account setup so the map loads properly.", ""]] },
      { type: "image", src: "/blog-gbp-map-embed-basic.webp", alt: "Google Maps Platform quick builder with the Basic design selected", width: 1000, height: 541 },
      { type: "image", src: "/blog-gbp-map-embed-html.webp", alt: "Google Maps Platform embed code for the HTML option", width: 1000, height: 330 },
      { type: "h2", text: "Final Thought" },
      { type: "p", text: "That's the full checklist. If you only do four things, do these: choose your categories carefully, finish every section of the profile, build a steady flow of detailed reviews, and answer your phone. Everything else supports those." },
      { type: "cta", title: "Want us to look at your Google Business Profile?", text: "Send me your profile and I'll tell you what is holding it back and what to fix first. Book a call and we'll go through it together.", label: "Book a Strategy Call", to: "/strategy" },
      { type: "h3", text: "Keep reading" },
      { type: "list", items: ["[Local SEO for Accountants: How to Rank Your Google Business Profile](/blog/local-seo-accounting-firms)", "[Generate More Accounting Phone Calls](/blog/gbp-phone-calls)", "[Google Local Services Ads for Accounting Firms](/blog/google-local-services-ads-accounting-firms)"] },
    ],
  },
  {
    slug: "local-seo-accounting-firms",
    tag: "SEO/AEO",
    title: "Local SEO for Accountants: How to Rank Your Google Business Profile",
    date: "February 20, 2026",
    excerpt: "How accounting firms get into the map results for \"accountant near me\" and \"tax preparer in [city]\": categories, reviews, citations, location pages and what to post.",
    metaTitle: "Local SEO for Accountants: Rank Your Google Profile",
    metaDescription: "How accounting firms rank in Google's map results: Business Profile categories, reviews, citations, location pages and what actually moves rankings.",
    image: "/blog-local-seo-accounting-firms.webp",
    imageAlt: "Local SEO for accountants and Google Business Profile",
    summary: [
      "Google ranks local results on relevance, distance and prominence. You can't change distance, so focus on the other two.",
      "Your primary category, a complete profile and a steady flow of reviews are the biggest levers you control.",
      "Back it up with consistent listings across the web and a page on your website for each location you serve.",
    ],
    content: [
      {
        type: "p",
        text: "When someone searches \"accountant near me\" or \"tax preparer in Phoenix\", the first thing they usually see is the map, with three firms listed under it. Those three get most of the calls. Getting into that group is what local SEO is about.",
      },
      {
        type: "p",
        text: "The good news is that you're not competing with every accounting website in the country, just the firms near you. And most of them haven't done the basics. This guide covers what moves the map results and what doesn't. For how local SEO fits with the rest of your search strategy, see our [complete guide to SEO for accountants](/blog/seo-for-accountants).",
      },
      {
        type: "h2",
        text: "How Google ranks local results",
      },
      {
        type: "p",
        text: "Google says its local results are based mainly on three things:",
      },
      {
        type: "olist",
        items: [
          [
            "Relevance:",
            "how well your Business Profile matches what someone searched. Complete, detailed information helps Google make the match.",
          ],
          [
            "Distance:",
            "how far you are from the person searching, or from the place named in the search.",
          ],
          [
            "Prominence:",
            "how well known your firm is. Google says this includes information from across the web, like links, articles and directories, and that your review count and rating factor in.",
          ],
        ],
      },
      {
        type: "p",
        text: "Distance is mostly out of your hands. That's why a firm across town can outrank you for someone standing near their office. So the work is making your relevance and prominence strong enough to show up in a wider radius. Google also says plainly that there's no way to pay for a better local ranking.",
      },
      {
        type: "h2",
        text: "Get your categories right",
      },
      {
        type: "p",
        text: "Your primary category is one of the most important settings in your whole profile, and a lot of firms get it wrong. Pick the one that matches the searches you most want to show up for:",
      },
      {
        type: "table",
        head: [
          "If you mostly do",
          "Primary category to consider",
        ],
        rows: [
          [
            "General accounting for businesses",
            "Accountant",
          ],
          [
            "Work led by licensed CPAs",
            "Certified Public Accountant",
          ],
          [
            "Tax returns and tax help",
            "Tax Preparation Service",
          ],
          [
            "Monthly bookkeeping",
            "Bookkeeping Service",
          ],
        ],
      },
      {
        type: "p",
        text: "Then add secondary categories for other things you genuinely offer, like Tax Consultant or Payroll Service. Don't add categories for services you don't provide. It won't help, and it attracts the wrong calls.",
      },
      {
        type: "h2",
        text: "Fill in everything",
      },
      {
        type: "checklist",
        items: [
          "Business name exactly as it appears on your sign and website. No keywords stuffed in.",
          "Address, or a service area if you don't meet clients at your office.",
          "Phone number that rings somewhere it gets answered.",
          "Hours, including special hours for tax season and holidays.",
          "Services, each with a short description.",
          "A business description that says who you help, with what and where.",
          "Photos of your office, your team and your signage.",
          "Website link pointing to your home page or location page.",
          "Appointment link, if you use online booking.",
        ],
      },
      {
        type: "p",
        text: "Hours matter more than most firms realize. If you're closed when someone searches, Google may show a competitor who's open. We explain why evening availability can mean more calls in [how to get more phone calls from your Google Business Profile](/blog/gbp-phone-calls).",
      },
      {
        type: "p",
        text: "If you want the full walkthrough with screenshots, see our [step-by-step Google Business Profile guide for accountants](/blog/google-business-profile-for-accountants).",
      },
      {
        type: "h2",
        text: "Reviews: the lever you control most",
      },
      {
        type: "p",
        text: "Review count and rating are part of prominence, and they're also what people look at before they call. A firm with 120 reviews at 4.8 stars looks like the safe choice next to one with 9.",
      },
      {
        type: "p",
        text: "What works:",
      },
      {
        type: "list",
        items: [
          "Ask every client, at the moment they're happiest: right after you file, after you resolve a notice, after you save them money.",
          "Make it easy. Send the direct review link by text or email.",
          "Ask everyone the same way. Don't filter who gets asked based on whether they're happy. That's review gating, and it breaks Google's rules.",
          "Reply to every review within a few days, good or bad. Never confirm someone is a client or share details about their taxes in a reply.",
          "Aim for a steady flow, a few every month, rather than a burst once a year.",
        ],
      },
      {
        type: "p",
        text: "And never write fake reviews or pay for them. In the US, the FTC's rule on fake reviews took effect in 2024 and allows penalties for buying or faking them.",
      },
      {
        type: "h2",
        text: "Make your details match everywhere",
      },
      {
        type: "p",
        text: "Google cross-checks your firm against other sites. If your address is different on Yelp, your old phone number is on a directory and your firm name is spelled two ways, that weakens trust. These listings are called citations.",
      },
      {
        type: "checklist",
        items: [
          "Google Business Profile",
          "Bing Places and Apple Business Connect (Apple Maps)",
          "Yelp, BBB and your local chamber of commerce",
          "Professional directories, like your state CPA society or provincial CPA body where available",
          "Software directories, like QuickBooks ProAdvisor or Xero advisor listings",
          "Facebook and LinkedIn",
        ],
      },
      {
        type: "p",
        text: "Use the exact same name, address and phone number on all of them. Getting listed on associations and local groups also earns you links, which help your website too. We cover more of those in how accountants can earn backlinks.",
      },
      {
        type: "h2",
        text: "Back it up with your website",
      },
      {
        type: "p",
        text: "Your website and your profile work together. Google looks at your site to understand what you do and where. So:",
      },
      {
        type: "list",
        items: [
          "Link your profile to a page that clearly states your city and services.",
          "If you serve several cities, create a real page for each, with local details, not the same page with the city name swapped.",
          "Put your name, address and phone in the footer, matching your profile.",
          "Add LocalBusiness or AccountingService structured data.",
          "Embed a map on your contact page.",
        ],
      },
      {
        type: "p",
        text: "We go deeper into page structure and speed in how to design an accounting website for SEO.",
      },
      {
        type: "h2",
        text: "Posts, Q&A and photos",
      },
      {
        type: "p",
        text: "Google lets you post updates to your profile. They're not a huge ranking factor on their own, but they keep your profile fresh and give searchers more reasons to call. Post about deadlines, new services, office hours in tax season and short tips. Add new photos every few months.",
      },
      {
        type: "p",
        text: "If you don't have time to write posts every week, AI can help draft them, as long as you check them before they go live. We show how in how accountants can use Claude for SEO.",
      },
      {
        type: "h2",
        text: "Which searches to track",
      },
      {
        type: "p",
        text: "Local rankings change depending on where someone is standing, so one search from your office doesn't tell the whole story. Track a short list of searches across your area:",
      },
      {
        type: "list",
        items: [
          "\"accountant near me\" and \"accountant [city]\"",
          "\"tax preparer near me\" and \"tax preparation [city]\"",
          "\"CPA [city]\"",
          "\"bookkeeper [city]\", if you offer bookkeeping",
        ],
      },
      {
        type: "p",
        text: "Not sure which ones get searched in your area? Start with [SEO keyword research for accountants](/blog/seo-keyword-research-accountants). Then watch your Business Profile performance report for calls, direction requests and website clicks. That's the clearest sign local SEO is working.",
      },
      {
        type: "h2",
        text: "A 30-day local SEO checklist",
      },
      {
        type: "checklist",
        items: [
          "Pick the right primary and secondary categories.",
          "Fill in every field and add 10 or more real photos.",
          "Set tax-season and holiday hours.",
          "Fix your name, address and phone on your top 10 listings.",
          "Start asking every client for a review, the same way every time.",
          "Reply to every existing review.",
          "Link your profile to a page that names your city and services.",
          "Post one update a week.",
        ],
      },
      {
        type: "faq",
        items: [
          [
            "How do accountants rank higher on Google Maps?",
            "Choose the right primary category, complete every field in your Google Business Profile, earn a steady flow of reviews, keep your details consistent across the web and link to a strong local page on your website.",
          ],
          [
            "What Google Business Profile category should an accounting firm use?",
            "Pick the one that matches your main service, such as Accountant, Certified Public Accountant, Tax Preparation Service or Bookkeeping Service, and add secondary categories for other services you offer.",
          ],
          [
            "How many reviews does an accounting firm need?",
            "There's no magic number. Aim to have more recent reviews than the firms you compete with in the map results, and keep adding a few every month.",
          ],
          [
            "Can I rank in a city where I don't have an office?",
            "It's hard in the map results, because distance matters. A strong service-area setup and a genuinely useful page for that city can help you show up in the regular results there.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Want more calls from Google Maps?",
        text: "We set up and manage Google Business Profiles for accounting firms, from categories to reviews. Book a call and I'll show you what's holding your profile back.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "backlinks-for-accountants",
    tag: "SEO/AEO",
    title: "How Accountants Can Earn Backlinks and Build Site Authority",
    date: "February 6, 2026",
    excerpt: "Backlinks still tell Google your firm is trustworthy. Here are practical ways accounting firms can earn them without buying links or risking a penalty.",
    metaTitle: "Backlinks for Accountants: How to Build Authority",
    metaDescription: "Practical ways accounting firms earn backlinks: associations, partners, local media, guest articles and useful resources, plus which link tactics to avoid.",
    image: "/blog-backlinks-for-accountants.webp",
    imageAlt: "How accountants can earn backlinks and build site authority",
    summary: [
      "Backlinks are links from other websites to yours. Google treats good ones as a sign of trust, for both website rankings and local results.",
      "The best links for accountants come from relationships you already have: associations, local groups, referral partners, software directories and local media.",
      "Never buy links or join link schemes. Google's spam policies treat them as link spam, and a penalty can undo years of work.",
    ],
    content: [
      {
        type: "p",
        text: "Two firms can have equally good websites and still rank very differently. A big reason is backlinks: other websites linking to yours. To Google, a link from a trusted site is like a referral. The more trusted referrals you have, the more Google trusts you.",
      },
      {
        type: "p",
        text: "The good news for accountants is that you probably have more link opportunities than you think. You're part of associations, you work with other professionals and local media always need tax experts. This guide covers how to turn that into links. For how backlinks fit into the bigger picture, see our [complete guide to SEO for accountants](/blog/seo-for-accountants).",
      },
      {
        type: "h2",
        text: "Why backlinks still matter",
      },
      {
        type: "p",
        text: "Google has said for years that links help it discover pages and understand how important they are. For local results, Google says prominence is based partly on information from across the web, like links, articles and directories. So backlinks help both your website rankings and your spot in the map results.",
      },
      {
        type: "p",
        text: "They also matter for AI search. AI tools tend to recommend firms that are mentioned on other reputable sites, not just firms that describe themselves well.",
      },
      {
        type: "h2",
        text: "What makes a good link",
      },
      {
        type: "table",
        head: [
          "Good links",
          "Links to avoid",
        ],
        rows: [
          [
            "From real organizations you're connected to",
            "Paid links or \"guest posts\" sold by the hundred",
          ],
          [
            "Relevant to accounting, business or your city",
            "Random sites with no connection to you",
          ],
          [
            "On a page people actually read",
            "Link farms and directory networks",
          ],
          [
            "Earned because you're useful",
            "Link exchanges done just for links",
          ],
        ],
      },
      {
        type: "p",
        text: "One link from your state CPA society or a local newspaper is worth more than a hundred links from sites nobody visits.",
      },
      {
        type: "h2",
        text: "12 ways accountants can earn backlinks",
      },
      {
        type: "h3",
        text: "Links from organizations you belong to",
      },
      {
        type: "olist",
        items: [
          [
            "Professional associations.",
            "Many state CPA societies, provincial CPA bodies, the National Association of Enrolled Agents and bookkeeping associations have member directories.",
          ],
          [
            "Chambers of commerce and business groups.",
            "Most list members with a link. Many also feature members in newsletters.",
          ],
          [
            "Alumni associations.",
            "Your university may list alumni businesses or feature alumni in articles.",
          ],
          [
            "Software partner directories.",
            "If you're a QuickBooks ProAdvisor, Xero partner or similar, your listing usually links to your site.",
          ],
        ],
      },
      {
        type: "h3",
        text: "Links from relationships",
      },
      {
        type: "olist",
        items: [
          [
            "Referral partners.",
            "Lawyers, financial planners, mortgage brokers and real estate agents often have a \"trusted partners\" page. Offer to list them on yours too, but only where the referral is real.",
          ],
          [
            "Clients.",
            "Some business clients will happily mention you on their site, for example in a \"our partners\" section. Never make it a condition of anything.",
          ],
          [
            "Local sponsorships.",
            "Sponsoring a local team, charity event or school fundraiser often comes with a link from their site. Choose ones you'd support anyway.",
          ],
          [
            "Speaking and workshops.",
            "Teach a tax session for a local business group, library or university. Event pages usually link to the speaker.",
          ],
        ],
      },
      {
        type: "h3",
        text: "Links you earn by being useful",
      },
      {
        type: "olist",
        items: [
          [
            "Local media.",
            "Reporters need tax experts every tax season and every time rules change. Reach out to local news sites, and respond to journalist request services.",
          ],
          [
            "Guest articles.",
            "Write a genuinely useful article for an industry publication your clients read, like a trade association for contractors or a real estate investor group.",
          ],
          [
            "Tools and resources.",
            "A simple calculator, deadline calendar or checklist can attract links from people who want to share it. We cover ideas in website tools that bring in leads.",
          ],
          [
            "Original data.",
            "If you can share anonymized patterns from your work, like how far behind most catch-up clients are, other sites will cite it.",
          ],
        ],
      },
      {
        type: "h2",
        text: "Unlinked mentions and citations",
      },
      {
        type: "p",
        text: "Sometimes a site mentions your firm without linking. Search for your firm name now and then, and politely ask the site to add a link. It's one of the easiest wins.",
      },
      {
        type: "p",
        text: "Business listings (also called citations) matter too, especially for local results. Make sure your name, address and phone number are identical everywhere. We cover the full list in local SEO for accounting firms.",
      },
      {
        type: "h2",
        text: "What to never do",
      },
      {
        type: "p",
        text: "Google's spam policies say that buying or selling links meant to manipulate rankings, excessive link exchanges and automated link building count as link spam. Sites caught doing it can lose rankings or be removed from results.",
      },
      {
        type: "list",
        items: [
          "Don't buy links, \"SEO packages\" promising hundreds of backlinks, or private blog network links.",
          "Don't trade links with every firm that asks.",
          "Don't use keyword-stuffed anchor text everywhere, like \"best tax accountant in Dallas\".",
          "Don't buy expired domains to redirect their links to your site. Google added a specific policy on expired domain abuse in 2024.",
        ],
      },
      {
        type: "p",
        text: "If someone offers you hundreds of backlinks for a few hundred dollars, that's the kind Google penalizes.",
      },
      {
        type: "h2",
        text: "Make your site worth linking to",
      },
      {
        type: "p",
        text: "People link to pages that are useful. Before you start outreach, make sure you have something worth linking to:",
      },
      {
        type: "list",
        items: [
          "Clear service pages with real information, not just \"contact us for a quote\".",
          "Guides that answer specific questions better than anything else online.",
          "A professional, fast website that people trust at a glance.",
        ],
      },
      {
        type: "p",
        text: "If your site needs work first, start with [how to design an accounting website for SEO](/blog/accounting-website-design-seo). And if you're not sure which pages to build, SEO keyword research for accountants will tell you what people are searching for.",
      },
      {
        type: "h2",
        text: "A simple monthly routine",
      },
      {
        type: "checklist",
        items: [
          "Get listed on one new association, directory or partner site.",
          "Pitch one local journalist or publication.",
          "Ask one partner or client about a mention.",
          "Search for unlinked mentions of your firm name.",
          "Track new links in Google Search Console under Links.",
        ],
      },
      {
        type: "p",
        text: "You can speed up the research side, like finding publications and drafting pitches, with AI. We show how in how accountants can use Claude for SEO. Just write the final pitch yourself. Journalists can tell.",
      },
      {
        type: "faq",
        items: [
          [
            "How do accountants get backlinks?",
            "Start with organizations you already belong to, like associations, chambers of commerce and software partner directories. Then build links through referral partners, local media, speaking and useful resources on your site.",
          ],
          [
            "Should accountants buy backlinks?",
            "No. Google's spam policies treat paid links meant to manipulate rankings as link spam, which can cost you rankings.",
          ],
          [
            "How many backlinks does an accounting firm need?",
            "There's no set number. A handful of strong, relevant links often matters more than hundreds of weak ones. Compare yourself to the firms ranking above you.",
          ],
          [
            "Do directory listings count as backlinks?",
            "Some do, and consistent listings also help local SEO. Focus on real directories people use, like associations, chambers and software partner listings.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Want to build your firm's authority?",
        text: "We help accounting firms earn the links and mentions that move rankings. Book a call and I'll show you the best opportunities for your firm.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "claude-seo-accounting-firms",
    tag: "SEO/AEO",
    title: "How Accountants Can Use Claude to Handle Technical and Content SEO",
    date: "January 23, 2026",
    excerpt: "How accounting firms can use Claude, Anthropic's AI assistant, to speed up SEO: keyword research, page briefs, schema, Search Console analysis, technical fixes and content, without breaking Google's rules.",
    metaTitle: "How Accountants Can Use Claude for SEO",
    metaDescription: "How accounting firms use Claude for SEO: keywords, Search Console analysis, schema, technical fixes and content, plus where a human still has to check.",
    image: "/blog-claude-seo-accounting-firms.webp",
    imageAlt: "How accountants can use Claude for technical and content SEO",
    summary: [
      "Claude is good at the slow parts of SEO: grouping keywords, analyzing Search Console exports, writing schema, drafting briefs and checking pages.",
      "Google allows AI-assisted content, but publishing lots of pages without adding value breaks its scaled content abuse policy. Use AI to help, not to mass-produce.",
      "Accounting is a high-trust topic. A qualified person has to check every fact, number and rule before anything goes live.",
    ],
    content: [
      {
        type: "p",
        text: "SEO has a lot of slow, repetitive work: sorting keywords, writing meta descriptions, checking pages, formatting schema, turning a client question into a structured article. That's exactly the kind of work AI is good at.",
      },
      {
        type: "p",
        text: "We use Claude, Anthropic's AI assistant, for much of this at Shorecrest, and this guide shows how accountants can do the same. It also covers where you have to be careful, because accounting is a topic where one wrong number can cost a client money. For the full SEO picture, see our [complete guide to SEO for accountants](/blog/seo-for-accountants).",
      },
      {
        type: "h2",
        text: "First, the rules",
      },
      {
        type: "p",
        text: "Google's guidance is clear: AI-assisted content is fine, but using AI to generate many pages without adding value for users can violate its spam policy on scaled content abuse. Google judges the result, not the tool.",
      },
      {
        type: "p",
        text: "And finance is what Google calls a \"Your Money or Your Life\" topic. Google holds those pages to a higher standard of accuracy and expertise. So the rule for accountants is simple: Claude can do the drafting, sorting and checking. A qualified person owns every fact.",
      },
      {
        type: "h2",
        text: "Set it up once: a Project for your firm",
      },
      {
        type: "p",
        text: "In Claude, a Project lets you save instructions and reference files that apply to every chat inside it. Set one up for your firm's SEO with:",
      },
      {
        type: "list",
        items: [
          "A short description of your firm: services, locations, ideal clients and what makes you different.",
          "Your writing style: a few examples of emails or articles that sound like you.",
          "Rules: the jurisdictions you work in, terms to avoid (like \"guaranteed\"), and that every rule or number must be flagged for checking.",
          "Reference material: your service list, pricing approach and common client questions.",
        ],
      },
      {
        type: "p",
        text: "Now every request starts with that context, so you're not explaining your firm from scratch each time.",
      },
      {
        type: "h2",
        text: "Technical SEO tasks",
      },
      {
        type: "h3",
        text: "Analyze your Search Console data",
      },
      {
        type: "p",
        text: "Export your performance report from Google Search Console as a spreadsheet and give it to Claude. Ask things like:",
      },
      {
        type: "list",
        items: [
          "\"Which pages get lots of impressions but few clicks? Suggest better titles and meta descriptions for each.\"",
          "\"Which searches are we ranking on page two for? Group them by the page that should rank.\"",
          "\"Which pages lost clicks compared with the previous period?\"",
        ],
      },
      {
        type: "p",
        text: "This is usually where the fastest wins hide: pages already close to page one that need a better title or a bit more depth.",
      },
      {
        type: "h3",
        text: "Write structured data (schema)",
      },
      {
        type: "p",
        text: "Schema is code that tells Google your firm name, address, services, reviews and FAQs. Claude can write it for you. Give it your details and ask for AccountingService or LocalBusiness schema, plus FAQPage schema for a service page. Then test it with Google's Rich Results Test before adding it to your site.",
      },
      {
        type: "h3",
        text: "Audit pages",
      },
      {
        type: "p",
        text: "Paste in a page's text or HTML and ask Claude to check it against a list: one clear H1, a title under about 60 characters, a meta description, internal links, image alt text, a clear call to action. It's a fast way to review a whole site, page by page.",
      },
      {
        type: "h3",
        text: "Fix code",
      },
      {
        type: "p",
        text: "If your site is custom-built, Claude Code (Anthropic's coding tool) can make changes directly in your site's code, like adding schema, fixing broken links or compressing images. Have your developer review the changes before they go live. On platforms like WordPress, Squarespace or Wix, Claude can still tell you exactly which settings to change.",
      },
      {
        type: "h2",
        text: "Content SEO tasks",
      },
      {
        type: "h3",
        text: "Keyword grouping and page planning",
      },
      {
        type: "p",
        text: "Give Claude a keyword list from Google Keyword Planner and ask it to group the keywords by search intent and suggest which page should target each group. It's also good at spotting gaps, like a service you offer with no page. We cover the research side in [SEO keyword research for accountants](/blog/seo-keyword-research-accountants).",
      },
      {
        type: "h3",
        text: "Briefs before drafts",
      },
      {
        type: "p",
        text: "Instead of asking for a finished article, ask for a brief first: the main question, who's asking, the sections, the FAQs and what makes it different from what already ranks. Then you add your experience: the real example, the local rule, the mistake you see clients make. That's the part AI can't invent, and it's what makes content rank.",
      },
      {
        type: "h3",
        text: "Drafting and editing",
      },
      {
        type: "p",
        text: "Once the brief has your input, Claude can draft the article in your style. Then edit it. Check every number, deadline and rule against official sources like the IRS or CRA. Add your name and credentials as the author.",
      },
      {
        type: "h3",
        text: "The small stuff",
      },
      {
        type: "list",
        items: [
          "Titles and meta descriptions for every page.",
          "Image alt text.",
          "Google Business Profile posts. See local SEO for accounting firms for what to post.",
          "FAQ answers for service pages.",
          "Outreach emails to associations, partners and journalists. Rewrite them in your own words before sending. See how accountants can earn backlinks.",
        ],
      },
      {
        type: "h2",
        text: "Prompts you can copy",
      },
      {
        type: "table",
        head: [
          "Task",
          "Prompt",
        ],
        rows: [
          [
            "Titles",
            "\"Here are 10 pages with their current title and main keyword. Write a new title under 60 characters for each that includes the keyword and a reason to click.\"",
          ],
          [
            "Brief",
            "\"Create a brief for a service page on catch-up tax filing for small businesses in Texas. Include the questions clients ask, sections and FAQs. Flag anything that needs checking.\"",
          ],
          [
            "Schema",
            "\"Write AccountingService JSON-LD for our firm using these details. Include address, phone, hours and services.\"",
          ],
          [
            "Audit",
            "\"Review this page against our SEO checklist and list the top 5 fixes in order of impact.\"",
          ],
          [
            "Search Console",
            "\"From this export, list pages ranking 8 to 20 with over 200 impressions, and suggest what to add to each.\"",
          ],
        ],
      },
      {
        type: "h2",
        text: "Where you still need a human",
      },
      {
        type: "checklist",
        items: [
          "Every tax rule, deadline, threshold and number.",
          "Anything that sounds like advice for a specific situation.",
          "Your real examples and opinions.",
          "Compliance with your professional rules on advertising.",
          "The final decision on what gets published.",
        ],
      },
      {
        type: "p",
        text: "Also keep client information out of any AI tool unless your firm has approved it and you understand how the data is handled. You don't need client data for SEO anyway.",
      },
      {
        type: "h2",
        text: "How AI fits with the rest of your site",
      },
      {
        type: "p",
        text: "AI can help you produce better pages faster, but it can't fix a website that's hard to use or a structure Google can't understand. Make sure the foundation is right first. We cover that in [how to design an accounting website for SEO](/blog/accounting-website-design-seo).",
      },
      {
        type: "faq",
        items: [
          [
            "Can accountants use AI to write SEO content?",
            "Yes. Google allows AI-assisted content, but publishing many pages without adding value can break its spam policy on scaled content abuse. Use AI to research and draft, then add your expertise and check every fact.",
          ],
          [
            "Is Claude good for SEO?",
            "It's useful for keyword grouping, analyzing Search Console exports, writing schema, auditing pages and drafting content. A person still needs to check accuracy, especially for tax topics.",
          ],
          [
            "Will Google penalize AI-written accounting content?",
            "Google judges the content, not the tool. Thin, generic or inaccurate pages can rank poorly or break spam policies whether a person or AI wrote them.",
          ],
          [
            "What SEO tasks can AI not do for an accounting firm?",
            "It can't add your real experience, verify tax rules for you or decide what's right for your clients. Those still need a qualified person.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Want SEO done for you, with AI and a human?",
        text: "We use AI to move faster and people to make sure it's right. Book a call and I'll show you what we'd do first for your firm.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "accounting-website-design-seo",
    tag: "Website",
    title: "How to Design an Accounting Firm Website for SEO",
    date: "January 9, 2026",
    excerpt: "How to structure an accounting firm website so Google understands it and visitors call: service pages, location pages, speed, schema, internal links and calls to action.",
    metaTitle: "How to Design an Accounting Website for SEO",
    metaDescription: "How accounting firms should structure their website for SEO: service and location pages, speed, mobile, schema, internal links and calls to action.",
    image: "/blog-accounting-website-design-seo.webp",
    imageAlt: "How to design an accounting firm website for SEO",
    summary: [
      "Give every core service and every main location its own page. One \"Services\" page can't rank for ten services.",
      "Each page needs one clear topic, a clear heading, an FAQ, proof and a way to contact you, and it has to load fast on a phone.",
      "Tie it together with internal links, structured data and your Google Business Profile so Google understands exactly what you do and where.",
    ],
    content: [
      {
        type: "p",
        text: "A lot of accounting websites look fine and still don't rank. The usual reason isn't the design. It's the structure. Google can't tell what the firm does, for whom or where, because everything is crammed onto a few pages.",
      },
      {
        type: "p",
        text: "This guide covers how to structure an accounting website so it ranks and turns visitors into calls. If you're starting from scratch, read it before you hire a designer. For how the website fits into the rest of your SEO, see our [complete guide to SEO for accountants](/blog/seo-for-accountants).",
      },
      {
        type: "h2",
        text: "Start with the structure",
      },
      {
        type: "p",
        text: "Here's a simple structure that works for most firms:",
      },
      {
        type: "table",
        head: [
          "Page",
          "Purpose",
        ],
        rows: [
          [
            "Home",
            "Who you help, with what, where. Links to every service.",
          ],
          [
            "One page per core service",
            "Ranks for that service. Example: corporate tax, bookkeeping, catch-up filing, tax planning.",
          ],
          [
            "One page per location",
            "Only if you serve more than one city or have more than one office.",
          ],
          [
            "About",
            "Real bios, credentials and photos. Builds trust.",
          ],
          [
            "Reviews or results",
            "Proof, without promising outcomes.",
          ],
          [
            "Articles",
            "Answers to client questions. Supports your service pages.",
          ],
          [
            "Contact or booking",
            "Phone, form, map, hours.",
          ],
        ],
      },
      {
        type: "p",
        text: "Which services get their own page should come from what people search, not just what you offer. Some services get plenty of searches. Others barely any. We show how to check in SEO keyword research for accountants.",
      },
      {
        type: "h2",
        text: "How to build a service page",
      },
      {
        type: "p",
        text: "Each service page should focus on one service and answer everything someone would want to know before calling:",
      },
      {
        type: "olist",
        items: [
          [
            "A clear heading",
            "with the service and, if relevant, the location: \"Corporate Tax Accountant in Austin\".",
          ],
          [
            "Who it's for",
            "and the problems you solve, in the words clients use.",
          ],
          [
            "What's included",
            "and how the process works, step by step.",
          ],
          [
            "How pricing works.",
            "Even a range or \"flat fee per year\" builds trust.",
          ],
          [
            "Proof:",
            "reviews, credentials, types of clients you work with.",
          ],
          [
            "An FAQ",
            "with the questions you hear on calls.",
          ],
          [
            "Two calls to action:",
            "one for people ready to talk, one for people still researching.",
          ],
        ],
      },
      {
        type: "p",
        text: "That last point is easy to miss. Most visitors aren't ready to book today. Give them something to take with them, like a checklist or a guide. We cover this in your accounting website only talks to the 5% ready to buy.",
      },
      {
        type: "h2",
        text: "Location pages done right",
      },
      {
        type: "p",
        text: "If you serve several cities, a page for each can help you rank there. But Google treats near-identical pages with the city name swapped as low value. Each location page should have something real:",
      },
      {
        type: "list",
        items: [
          "Your office address and a map, if you have an office there.",
          "Local details: state or provincial rules, local industries you serve, local deadlines.",
          "Reviews from clients in that area.",
          "Photos of that office or team.",
        ],
      },
      {
        type: "p",
        text: "And it should match the Google Business Profile for that location. We explain how the two work together in local SEO for accounting firms.",
      },
      {
        type: "h2",
        text: "Speed and mobile",
      },
      {
        type: "p",
        text: "Most people looking for a local accountant are on their phone. Google measures page experience with Core Web Vitals, and gives clear targets:",
      },
      {
        type: "table",
        head: [
          "Metric",
          "What it measures",
          "Good score",
        ],
        rows: [
          [
            "Largest Contentful Paint (LCP)",
            "How fast the main content loads",
            "2.5 seconds or less",
          ],
          [
            "Interaction to Next Paint (INP)",
            "How fast the page responds to taps",
            "200 milliseconds or less",
          ],
          [
            "Cumulative Layout Shift (CLS)",
            "How much the page jumps around",
            "0.1 or less",
          ],
        ],
      },
      {
        type: "p",
        text: "Check your scores in Google Search Console or PageSpeed Insights. The usual fixes are compressing images, removing heavy sliders and video backgrounds, and cutting plugins you don't use.",
      },
      {
        type: "p",
        text: "On mobile, make the phone number tap-to-call and visible at the top. Many of your leads will call rather than fill out a form.",
      },
      {
        type: "h2",
        text: "The technical basics",
      },
      {
        type: "checklist",
        items: [
          "One H1 per page, describing the page's topic.",
          "A unique title (under about 60 characters) and meta description for every page.",
          "Clean, readable URLs, like /services/corporate-tax.",
          "Your name, address and phone in the footer, matching your Google Business Profile.",
          "AccountingService or LocalBusiness structured data, plus FAQPage on pages with FAQs.",
          "An XML sitemap submitted in Google Search Console.",
          "HTTPS on every page.",
          "Descriptive alt text on images.",
          "No broken links or pages that return errors.",
        ],
      },
      {
        type: "p",
        text: "If this list feels technical, AI can help with a lot of it, from writing schema to checking titles. We show how in [how accountants can use Claude for SEO](/blog/claude-seo-accounting-firms).",
      },
      {
        type: "h2",
        text: "Internal links",
      },
      {
        type: "p",
        text: "Internal links connect your pages and tell Google which ones matter most. Link from your home page to every service. Link from articles to the service they relate to. Link between related services. Use descriptive link text, like \"our catch-up filing service\", not \"click here\".",
      },
      {
        type: "h2",
        text: "Trust signals",
      },
      {
        type: "p",
        text: "Accounting is a high-trust decision. Google also looks for signs of experience and expertise on finance topics. Make them easy to find:",
      },
      {
        type: "list",
        items: [
          "Real team photos and bios with credentials (CPA, EA, CPA in Canada).",
          "Professional memberships, with links where possible.",
          "Reviews, embedded or quoted with permission.",
          "Author names and credentials on articles.",
          "A clear privacy policy, especially if you collect information on forms.",
        ],
      },
      {
        type: "p",
        text: "Memberships and partner listings are also a source of backlinks. See [how accountants can earn backlinks](/blog/backlinks-for-accountants).",
      },
      {
        type: "h2",
        text: "A quick website SEO audit",
      },
      {
        type: "checklist",
        items: [
          "Does every core service have its own page?",
          "Does each page have one clear topic and heading?",
          "Is the phone number tappable at the top on mobile?",
          "Do your pages pass Core Web Vitals?",
          "Do your name, address and phone match your Google Business Profile?",
          "Is structured data in place and valid?",
          "Do your articles link to your service pages?",
          "Is there a next step for people who aren't ready to book?",
        ],
      },
      {
        type: "faq",
        items: [
          [
            "What pages should an accounting firm website have?",
            "A home page, one page per core service, location pages if you serve several cities, an about page with bios, reviews, articles and a contact page.",
          ],
          [
            "Do accounting firms need a separate page for each service?",
            "Yes, for any service you want to rank for. One page covering ten services is hard for Google to rank for any of them.",
          ],
          [
            "How fast should an accounting website load?",
            "Google's target for Largest Contentful Paint is 2.5 seconds or less. Check your scores in Search Console or PageSpeed Insights.",
          ],
          [
            "Does website design affect SEO?",
            "Structure, speed, mobile usability and clear content all affect SEO. Colors and fonts matter less than whether Google and visitors can quickly understand what you do.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Want a website that ranks and brings in calls?",
        text: "We build and fix accounting firm websites with SEO built in from the start. Book a call and I'll review yours.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "seo-keyword-research-accountants",
    tag: "SEO/AEO",
    title: "SEO Keyword Research for Accountants: What to Target",
    date: "December 26, 2025",
    excerpt: "Which searches an accounting firm should actually target for SEO, how to find them for free and how to match each one to the right page, with real search volume data.",
    metaTitle: "SEO Keyword Research for Accountants",
    metaDescription: "How accounting firms find the right SEO keywords: local, service and situation searches, real search volumes, free tools and how to map keywords to pages.",
    image: "/blog-seo-keyword-research-accountants.webp",
    imageAlt: "SEO keyword research for accountants",
    summary: [
      "Target four kinds of searches: local (\"accountant near me\"), services (\"bookkeeping services\"), situations (\"unfiled tax returns\") and questions.",
      "Check volume before building pages. Industry terms barely get searched at the city level, while specific tax topics often do. A few industries, like \"dental cpa\", have real national volume.",
      "Give each group of keywords one page, and judge them by the clients they bring, not by search volume alone.",
    ],
    content: [
      {
        type: "p",
        text: "Most accounting firms pick SEO keywords by guessing. They write a page for \"accountant for dentists\" because they work with dentists, or target \"tax services\" because that's what they do. Then nothing happens.",
      },
      {
        type: "p",
        text: "Keyword research fixes that. It tells you what people actually type, how often, and which searches are worth a page. This guide covers how to do it for free, with real numbers from Google Keyword Planner. For where keywords fit in the bigger picture, see our [complete guide to SEO for accountants](/blog/seo-for-accountants).",
      },
      {
        type: "h2",
        text: "The four kinds of searches",
      },
      {
        type: "table",
        head: [
          "Type",
          "Example",
          "Best page",
        ],
        rows: [
          [
            "Local",
            "\"accountant near me\", \"CPA Denver\"",
            "Home page or location page, plus your Google Business Profile",
          ],
          [
            "Service",
            "\"bookkeeping services\", \"small business accountant\"",
            "A service page",
          ],
          [
            "Situation",
            "\"unfiled tax returns\", \"IRS letter help\"",
            "A service page or a detailed guide",
          ],
          [
            "Question",
            "\"do I need an accountant for my LLC\"",
            "An article that links to a service page",
          ],
        ],
      },
      {
        type: "p",
        text: "Local and situation searches usually bring the most ready-to-hire people. Question searches bring people earlier in the process, and many get answered by AI Overviews now, so pick those carefully.",
      },
      {
        type: "h2",
        text: "What people actually search",
      },
      {
        type: "p",
        text: "Here's what some common searches look like in the US, as monthly averages from Google Keyword Planner:",
      },
      {
        type: "table",
        head: [
          "Keyword (US)",
          "Monthly searches",
        ],
        rows: [
          [
            "tax preparation near me",
            "135,000 (much higher in tax season)",
          ],
          [
            "cpa near me",
            "90,500",
          ],
          [
            "accountant near me",
            "40,500",
          ],
          [
            "bookkeeping services",
            "18,100",
          ],
          [
            "tax accountant",
            "12,100",
          ],
          [
            "small business accountant",
            "6,600",
          ],
          [
            "tax planning services",
            "2,400",
          ],
          [
            "back taxes help",
            "1,600",
          ],
          [
            "real estate cpa",
            "1,000",
          ],
          [
            "unfiled tax returns",
            "480",
          ],
          [
            "crypto tax accountant",
            "210",
          ],
          [
            "s corp accountant",
            "90",
          ],
        ],
      },
      {
        type: "p",
        text: "A few patterns jump out. \"Near me\" searches are huge, which is why local SEO matters so much. We cover that in [local SEO for accounting firms](/blog/local-seo-accounting-firms). Business services have steady volume all year. And specific niches like real estate or crypto have smaller numbers, but the people searching know exactly what they need.",
      },
      {
        type: "p",
        text: "In Canada, very specific tax terms can be surprisingly popular. \"T1134\" gets about 1,600 searches a month and \"section 85 rollover\" about 880. Those are perfect topics for a firm that does that work.",
      },
      {
        type: "h2",
        text: "Industries vs. situations",
      },
      {
        type: "p",
        text: "This is the mistake we see most. Firms build pages for industries, like dentists, contractors or therapists, because that's how they think about their clients. But in our Keyword Planner research, most industry terms get close to zero searches at the city level.",
      },
      {
        type: "table",
        head: [
          "Industry keyword (US, national)",
          "Monthly searches",
        ],
        rows: [
          [
            "dental cpa",
            "720",
          ],
          [
            "accountant for contractors",
            "320",
          ],
          [
            "accountant for dentists",
            "260",
          ],
          [
            "accountant for therapists",
            "40",
          ],
          [
            "cpa for contractors",
            "40",
          ],
        ],
      },
      {
        type: "p",
        text: "Nationally, some of these have real volume, which is useful if you serve a niche across the country. But split 720 searches across every city in the US and there's almost nothing left for one town. Most people don't search by their industry. They search by their problem. A contractor types \"behind on business taxes\" or \"bookkeeper for small business\", not \"accountant for contractors\". So:",
      },
      {
        type: "list",
        items: [
          "Build pages around services and situations first.",
          "Mention the industries you serve on those pages, with examples.",
          "Build a dedicated industry page when you serve that niche nationally and the numbers justify it, like dental CPA work.",
        ],
      },
      {
        type: "p",
        text: "We saw the same pattern in paid search. On Google Ads, industry campaigns cost over 10x more per lead than service campaigns. We break that down in Google Ads for accountants.",
      },
      {
        type: "h2",
        text: "How to do keyword research for free",
      },
      {
        type: "olist",
        items: [
          [
            "List your services and the problems clients bring you.",
            "Use the words clients say on calls, not industry terms.",
          ],
          [
            "Check volume in Google Keyword Planner.",
            "It's free inside a Google Ads account. Enter your services and your city or state.",
          ],
          [
            "Look at Google itself.",
            "Type a keyword and note the autocomplete suggestions and the \"People also ask\" questions.",
          ],
          [
            "Check Google Search Console.",
            "If your site is live, it shows the searches you already appear for.",
          ],
          [
            "Look at who ranks.",
            "If the top results are big national sites, it's a hard keyword. If they're local firms, you have a chance.",
          ],
        ],
      },
      {
        type: "p",
        text: "AI can speed up steps 1 and 5, and group a long keyword list into pages in seconds. We show how in [how accountants can use Claude for SEO](/blog/claude-seo-accounting-firms).",
      },
      {
        type: "h2",
        text: "Map keywords to pages",
      },
      {
        type: "p",
        text: "Each page should target one main keyword and a few close variations. Don't make two pages compete for the same keyword. Here's an example for a firm in Houston:",
      },
      {
        type: "table",
        head: [
          "Page",
          "Main keyword",
          "Variations",
        ],
        rows: [
          [
            "Home",
            "accountant houston",
            "cpa houston, accounting firm houston",
          ],
          [
            "Bookkeeping service page",
            "bookkeeping services houston",
            "small business bookkeeper houston",
          ],
          [
            "Back taxes service page",
            "unfiled tax returns help",
            "behind on taxes, back tax filing",
          ],
          [
            "Article",
            "do I need a cpa for my llc",
            "llc tax accountant",
          ],
        ],
      },
      {
        type: "p",
        text: "Once you know your pages, structure your site around them. See how to design an accounting website for SEO.",
      },
      {
        type: "h2",
        text: "How to prioritize",
      },
      {
        type: "p",
        text: "Don't chase the biggest numbers. Score each keyword on three things:",
      },
      {
        type: "list",
        items: [
          "Value: how much is a client from this search worth to you?",
          "Intent: is this person ready to hire, or just curious?",
          "Difficulty: who's ranking now, and can you realistically beat them?",
        ],
      },
      {
        type: "p",
        text: "A keyword with 200 searches a month from business owners who need catch-up filing can be worth more than one with 20,000 from people looking for a free return.",
      },
      {
        type: "p",
        text: "Harder keywords usually need more authority behind them, which comes from links and mentions on other sites. That's covered in how accountants can earn backlinks.",
      },
      {
        type: "h2",
        text: "Keep it updated",
      },
      {
        type: "p",
        text: "Search behavior changes with the seasons and the rules. Tax preparation searches spike in tax season. New rules create new searches overnight. Check your Search Console data every month and revisit your keyword list every quarter.",
      },
      {
        type: "faq",
        items: [
          [
            "What keywords should accountants use for SEO?",
            "Local terms like accountant or CPA plus your city, service terms like bookkeeping services, situation terms like unfiled tax returns, and the questions clients ask you.",
          ],
          [
            "How do I find keywords for my accounting firm?",
            "Use Google Keyword Planner for volume, Google autocomplete and People also ask for ideas, and Google Search Console for searches you already appear in.",
          ],
          [
            "Should accountants target industry keywords?",
            "Usually not as the main SEO focus. Most industry terms get very few searches. Target services and situations, and mention industries on those pages.",
          ],
          [
            "How many keywords should one page target?",
            "One main keyword and a handful of close variations. Give different topics their own pages.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Want a keyword plan for your firm?",
        text: "We'll research what your clients actually search and map it to the pages you need. Book a call and I'll walk you through it.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "accounting-firm-sales-process",
    tag: "Conversions",
    title: "How Accountants Can Improve Their Sales Process and Close More Clients",
    date: "December 12, 2025",
    excerpt: "Most accounting firms don't have a lead problem, they have a sales process problem. Here's a step-by-step process for responding faster, running better discovery calls, handling objections and following up until you close.",
    metaTitle: "How Accountants Can Close More Clients: A Sales Process",
    metaDescription: "A practical sales process for accounting firms: speed to lead, discovery questions, objections, follow-up and the numbers to track.",
    image: "/blog-accounting-firm-sales-process.webp",
    imageAlt: "How accountants can improve their sales process and close more clients",
    summary: [
      "Most firms lose clients on the call, not in the ad or the website. Speed, discovery and follow-up decide who signs.",
      "Respond to new leads within 5 minutes, let the prospect do about 80% of the talking, and follow up with value until you get a clear yes or no.",
      "Track contact rate, show rate and close rate every week. The weakest number tells you what to fix first.",
    ],
    content: [
      {
        type: "p",
        text: "Are you an accountant who finds it hard to sell your services on a call with a prospect? You're not alone. From my experience working with firms, the accounting side is rarely the problem. Most owners are excellent at the work. It's the selling that's a completely different skillset, and it can quietly cost you new clients every month.",
      },
      {
        type: "p",
        text: "I've reviewed a lot of sales calls from the firms we work with, and the same patterns come up again and again. Most firms don't record their calls, don't track their close rate, and spend most of the call talking. So this article is a simple, practical sales process you can put in place this month, from the moment a lead comes in to the moment they sign.",
      },
      {
        type: "p",
        text: "If you're already getting leads and not signing enough of them, start with our article on why your Facebook leads aren't turning into clients to find out which stage is leaking. Then come back here for the fixes.",
      },
      {
        type: "h2",
        text: "Why accountants lose clients on the call",
      },
      {
        type: "p",
        text: "Your prospects aren't just buying accounting services. They're buying trust, reliability, empathy and the confidence that you can solve their problem.",
      },
      {
        type: "p",
        text: "The mistake I see most often is talking too much about accounting before understanding what the prospect actually needs. You want to prove your expertise, so you explain everything you know. But prospects already assume you're knowledgeable, and in a time when AI can answer almost any accounting question, knowledge alone doesn't set you apart. The relationship does.",
      },
      {
        type: "p",
        text: "The process below has seven steps. You don't need all seven on day one, but you do need all seven eventually.",
      },
      {
        type: "h2",
        text: "Step 1: Respond to every lead within 5 minutes",
      },
      {
        type: "p",
        text: "This is the single biggest lever, and it costs nothing. People who fill out a form or send a message are often contacting two or three firms at once. The first firm to reach them usually gets the conversation. Wait a few hours and you're interrupting their afternoon instead of catching them while the problem is top of mind.",
      },
      {
        type: "p",
        text: "The standard we use with firms is simple: respond within 5 minutes during business hours, every time. Here's what to do the moment a lead comes in:",
      },
      {
        type: "olist",
        items: [
          [
            "Check the lead source.",
            "Look at what they filled out and what they responded to, so you know what's on their mind before you dial.",
          ],
          [
            "Call first, don't text first.",
            "A live call is much more likely to turn into a booked conversation than a text.",
          ],
          [
            "No answer? Leave a short voicemail.",
            "Then send a text and an email within 10 minutes of the call attempt.",
          ],
          [
            "Set a callback task.",
            "Put a reminder in your CRM for about two hours later so the lead doesn't get forgotten.",
          ],
        ],
      },
      {
        type: "p",
        text: "If a lead comes in after hours, send a text and email within 10 minutes anyway, even if it's 9pm. Something as simple as \"I just saw your inquiry, I'll call you first thing tomorrow morning\" shows you're on it. Then call at 8 or 9am before the rest of your day gets in the way.",
      },
      {
        type: "p",
        text: "And keep the goal of that first call small. You're not trying to close the deal. You're trying to earn a discovery call. Lower the bar for the first contact and you'll hit it a lot more consistently.",
      },
      {
        type: "h2",
        text: "Step 2: Build trust before you talk about services",
      },
      {
        type: "p",
        text: "Most accounting conversations feel transactional. \"How can I help you?\" is fine, but what if you asked, \"So how did you start your business?\"",
      },
      {
        type: "p",
        text: "That one question changes the call. You go from a logical, slightly boring conversation to something more personal, where the prospect feels you genuinely care about their business. Which you do, but you need to show it.",
      },
      {
        type: "p",
        text: "The second part is asking open-ended questions so the prospect does most of the talking. A good target is an 80/20 split: they talk 80% of the time, and you steer with questions the other 20%.",
      },
      {
        type: "p",
        text: "A lot of accountants are passionate about their field, so they tend to pour out everything they know, as if they're talking to another accountant. That confuses and intimidates a business owner, and they walk away feeling like nobody listened. Simplify the language and speak theirs.",
      },
      {
        type: "h2",
        text: "Step 3: Run a real discovery call",
      },
      {
        type: "p",
        text: "Most people try to sell accounting services by explaining their services. That's backwards. A prospect doesn't sign because you explained your process well. They sign because they felt understood, and because the conversation showed a gap between where they are and where they want to be.",
      },
      {
        type: "p",
        text: "The best discovery call ends with the prospect saying, \"We really need to get this sorted out.\" They convinced themselves. A simple structure we teach is SPACE:",
      },
      {
        type: "table",
        head: [
          "Area",
          "What you're finding out",
          "Example question",
        ],
        rows: [
          [
            "Situation",
            "How things work today",
            "How do you handle your bookkeeping and taxes right now?",
          ],
          [
            "Pain",
            "What's not working",
            "What made you look into this now? Has something specific happened?",
          ],
          [
            "Aspiration",
            "Where they want to be",
            "What would you want this to look like six months from now?",
          ],
          [
            "Consequence",
            "The cost of doing nothing",
            "Have there been any close calls with the IRS or CRA, or any penalties?",
          ],
          [
            "Experience",
            "Their history with accountants",
            "What worked and what didn't with your last accountant?",
          ],
        ],
      },
      {
        type: "p",
        text: "Three rules make these questions work:",
      },
      {
        type: "list",
        items: [
          "Reflect the pain back before moving on. \"So the main issue is you're not getting current numbers and it's affecting your decisions. Is that right?\"",
          "Dig one level deeper on anything significant. \"Tell me more about that.\"",
          "Don't pitch the moment you see a fit. Let the pain fully surface first, and take notes so you can reference their exact words later.",
        ],
      },
      {
        type: "p",
        text: "When you've covered the five areas, summarize what you heard and ask if it's accurate. Only after they confirm do you present your services, and when you do, connect every feature back to something they said.",
      },
      {
        type: "h2",
        text: "Step 4: Sell value, not just price",
      },
      {
        type: "p",
        text: "A lot of business owners want the best deal, and that's fine. But generally you want to stand firm on your pricing and handle the concern by showing more value. A Lamborghini costs more than a Toyota because it offers more perceived and actual value. Your firm can work the same way. Here are four ways to show it:",
      },
      {
        type: "olist",
        items: [
          [
            "Online reputation.",
            "People buy what other people buy. Google reviews, social proof and a clear brand make you look more valuable before the call even starts.",
          ],
          [
            "Case studies.",
            "Tell them about a client with a similar problem and what you achieved. \"We helped X clients save Y% in taxes\" works on a call and on your service pages.",
          ],
          [
            "A pricing breakdown.",
            "Show where the value comes from. That level of transparency builds trust.",
          ],
          [
            "Lower the friction.",
            "If the prospect is hesitant, start small, like a personal tax return, and build the relationship from there. The clients that stick are usually the ones where the relationship is strong, not just the deliverables.",
          ],
        ],
      },
      {
        type: "p",
        text: "There's also a fifth move that most firms skip: go the extra mile before they sign. For a larger or higher-ticket client, put together a short customized plan, even 10 minutes of work, and walk them through it on a video call. It may be unnecessary for a simple service, but for a business client it separates you from every other accountant they talk to.",
      },
      {
        type: "h2",
        text: "Step 5: Handle objections without arguing",
      },
      {
        type: "p",
        text: "An objection isn't a rejection. It usually means the prospect still has an unanswered question. Most objections come down to price, trust, timing or fit. The method is simple: agree, ask a question to find out what's behind it, then connect back to what they told you in discovery. Never argue.",
      },
      {
        type: "table",
        head: [
          "Objection",
          "What it usually means",
          "First response",
        ],
        rows: [
          [
            "\"I need to think about it.\"",
            "Something is unresolved: price, trust or urgency",
            "\"Totally fair. Is there something specific you want to think through, like the investment or something we discussed?\"",
          ],
          [
            "\"That's too expensive.\"",
            "They don't see the value yet",
            "Bring back their pain from discovery and ask what the problem costs them over the next 12 months.",
          ],
          [
            "\"We already have someone.\"",
            "Maybe a real gap, maybe curiosity",
            "\"What made you look into this now?\" The answer tells you if there's an opportunity.",
          ],
          [
            "\"I need to ask my partner.\"",
            "Could be a real decision maker or a courtesy",
            "Ask if the partner is involved day to day. If yes, offer a quick three-way call.",
          ],
          [
            "\"Not right now.\"",
            "Cash flow or waiting on something",
            "\"What would need to be true for this to feel like the right time?\"",
          ],
          [
            "\"I've had bad experiences.\"",
            "Trust was broken before",
            "Ask what went wrong, let them talk fully, then show how your process is different.",
          ],
        ],
      },
      {
        type: "h2",
        text: "Step 6: Follow up until you get a yes or a no",
      },
      {
        type: "p",
        text: "A common saying in sales is that the sale is in the follow up, and it's just as true for accounting. Prospects have every right to think about it, especially if they're price shopping. The firms that win are the ones that follow up consistently without being pushy.",
      },
      {
        type: "p",
        text: "The difference between persistence and annoyance is value. Every follow-up should add something: an article about the problem they described, a useful tip, or a question that references your last conversation. Because you're following up, you stay top of mind, and your competitors usually don't.",
      },
      {
        type: "h3",
        text: "If you haven't reached them yet",
      },
      {
        type: "table",
        head: [
          "When",
          "What to do",
        ],
        rows: [
          [
            "Day 1",
            "Call and leave a voicemail, then a text and an intro email",
          ],
          [
            "Day 2",
            "Second call attempt, no voicemail",
          ],
          [
            "Day 3",
            "Short text offering two specific times",
          ],
          [
            "Day 5",
            "Value email with one useful tip for their business type",
          ],
          [
            "Day 8",
            "Call and leave a voicemail from a different angle",
          ],
          [
            "Day 10",
            "Low pressure final text",
          ],
          [
            "Day 14",
            "Break-up email. It gets a surprisingly high reply rate because people respond to closure",
          ],
        ],
      },
      {
        type: "h3",
        text: "After the discovery call",
      },
      {
        type: "list",
        items: [
          "Send a recap email within 2 hours, referencing their specific pain points.",
          "Send the proposal within 24 hours, tied to their situation and not a generic template.",
          "Follow up at 48 hours, 4 days, 7 days, 12 days and 18 days. After that, move them to a nurture list or mark the lead lost and note why.",
        ],
      },
      {
        type: "p",
        text: "Keep every one of these touches in your CRM. If it isn't logged, it didn't happen, and leads fall through the cracks. We cover the bigger picture of how leads leak between stages in our article on the accounting firm client acquisition funnel.",
      },
      {
        type: "h2",
        text: "Step 7: Track your numbers every week",
      },
      {
        type: "p",
        text: "You can't improve what you don't measure, and most firms I talk to don't know their close rate. Track these weekly, not monthly. The targets below are the ones we use when we set up firms, so treat them as starting points rather than industry guarantees.",
      },
      {
        type: "table",
        head: [
          "Metric",
          "What it measures",
          "Target we use",
        ],
        rows: [
          [
            "Speed to lead",
            "Time from lead to first contact",
            "Under 5 minutes in business hours",
          ],
          [
            "Contact rate",
            "Leads you actually reach by phone",
            "50% or more within 48 hours",
          ],
          [
            "Discovery call rate",
            "Contacts who book a call",
            "40% to 60%",
          ],
          [
            "Show rate",
            "Booked calls that happen",
            "75% or more",
          ],
          [
            "Close rate",
            "Discovery calls that become clients",
            "20% to 35%",
          ],
        ],
      },
      {
        type: "p",
        text: "Your weakest number tells you what to fix. Low contact rate usually means you're too slow. A low show rate means you need confirmation and reminder texts, one the evening before and one two hours before. A low close rate usually means discovery is shallow and you're pitching before the pain has surfaced. Long time to close means the follow-up is too passive.",
      },
      {
        type: "p",
        text: "It also helps to record your calls, with permission, and listen back to a few each week. You'll hear how much you actually talk, and that alone usually changes the next call.",
      },
      {
        type: "h2",
        text: "You won't win every client, and that's fine",
      },
      {
        type: "p",
        text: "Some firms simply have a better reputation than you in a specific area, and some prospects can't afford your fees or don't connect with how you work. That's completely normal. The goal isn't to close everyone. It's to make sure that the people who should have signed with you did.",
      },
      {
        type: "h2",
        text: "Where to start",
      },
      {
        type: "p",
        text: "Don't try to fix all seven steps at once. Pick the one that matches your weakest number. For most firms that's speed to lead or follow-up, because both are free to fix and both show up in your results within a few weeks. Then add the discovery framework, then the tracking.",
      },
      {
        type: "p",
        text: "Better leads help too, but a stronger sales process makes every lead you already pay for worth more. That's usually the cheapest growth available to a firm.",
      },
      {
        type: "faq",
        items: [
          [
            "How fast should an accounting firm respond to a new lead?",
            "We recommend within 5 minutes during business hours, and within 10 minutes by text and email for after-hours leads, with a call the next morning. Leads often contact several firms, and the first to respond usually gets the conversation.",
          ],
          [
            "What is a good close rate for an accounting firm?",
            "We aim for 20% to 35% of discovery calls turning into signed clients. That's a target we use with firms, not a guarantee, and it varies by lead source and service. The important thing is to measure yours so you know where you stand.",
          ],
          [
            "How many times should I follow up with a prospect?",
            "Enough to get a clear yes or no. We use about seven touches over 14 days for leads you haven't reached, and five touches over about 18 days after sending a proposal. Make every touch add value instead of just checking in.",
          ],
          [
            "What should I ask on a discovery call?",
            "Cover their situation, pain, aspirations, the consequence of doing nothing, and their experience with past accountants. Let them do about 80% of the talking and reflect their pain back before you present your services.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Want help turning more of your leads into clients?",
        text: "Book a call and I'll walk you through where your firm is losing prospects, and what to fix first.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "accountant-communication-skills",
    tag: "Strategy",
    title: "Your Firm Will Only Grow as Far as You Do: Why Communication Skills Matter More Than Technical Skills",
    date: "November 28, 2025",
    excerpt: "Most accounting firms don't stall because of leads or the market. They stall because the owner never developed the communication skills it takes to win clients. Here's how to fix it.",
    metaTitle: "Why Communication Skills Grow an Accounting Firm",
    metaDescription: "Technical skill only gets an accountant so far. Why communication and EQ drive referrals and closed clients, and a simple 30-day plan to build them.",
    image: "/blog-accountant-communication-skills.webp",
    imageAlt: "Your firm will only grow as far as you do: why communication skills matter for accountants",
    summary: [
      "Most firms don't stall because of leads, lead quality or the market. They stall because the owner never developed the communication skills it takes to sign and keep clients.",
      "Technical skill gets you in the room, but thousands of accountants have the same credentials. People choose the one they like and trust.",
      "Being introverted isn't the problem. Making it your identity and refusing to work on it is.",
    ],
    content: [
      {
        type: "h2",
        text: "Most accountants I talk to are introverted",
      },
      {
        type: "p",
        text: "And that's fine. Being introverted isn't a problem. Some of the best accountants I know are quiet, thoughtful and careful, which is exactly what you want when someone is handing you their taxes.",
      },
      {
        type: "p",
        text: "The problem starts when introversion becomes an identity. \"I'm just not a people person\" turns into a reason to never work on your social or communication skills. And that's where I see firms get stuck.",
      },
      {
        type: "p",
        text: "I work with accountants to help them grow their business, and one of the biggest challenges I see isn't a lack of leads. It isn't that lead quality is bad, and it isn't that the market is tough. It's that the person on the other end of the call doesn't feel a connection.",
      },
      {
        type: "h2",
        text: "You are the bottleneck",
      },
      {
        type: "p",
        text: "This is the part nobody wants to hear, so I'll say it plainly. Your firm will only grow as far as your own self-development.",
      },
      {
        type: "p",
        text: "Many accountants who want to scale simply can't, and they stay stuck with personal returns and friends of the family. They expect marketing to solve everything, and when it doesn't, they blame the leads, the referrals or the marketing agency. But from my experience working with firms, the biggest bottleneck is usually the owner.",
      },
      {
        type: "p",
        text: "If you've already fixed the basics of your [sales process](/blog/accounting-firm-sales-process) and you're still not signing the clients you want, the next place to look is how you show up on the call.",
      },
      {
        type: "h2",
        text: "Why being the best accountant isn't enough",
      },
      {
        type: "p",
        text: "A lot of accountants focus on becoming the best technician they can be. More certifications, more technical depth, more education. And to be fair, that matters. You need to be competent.",
      },
      {
        type: "p",
        text: "But here's the reality. You're competing in a pool of thousands of other accountants. Most of them have the same background, often years at a large firm, and most of them are not highly specialized. To a business owner shopping for an accountant, every one of you looks qualified. Competence is the entry ticket, not the differentiator.",
      },
      {
        type: "p",
        text: "Prospects already assume you know your stuff. And in a time when AI can answer almost any accounting question, knowledge alone isn't going to set you apart. What sets you apart is whether they feel understood, whether they trust you, and whether they like dealing with you. Accounting is a high-trust vertical, and people don't trust firms, they trust people.",
      },
      {
        type: "h2",
        text: "The education-first trap",
      },
      {
        type: "p",
        text: "Many accountants, and I've seen this a lot with accountants who came to the US or Canada from other countries, come from a background where success meant education. Study hard, get the credentials, and the work will speak for itself. It's a great foundation, and it's how many of them built careers.",
      },
      {
        type: "p",
        text: "Then they open their own firm and get surprised. They have the credentials, the experience and the technical skills, and people still don't choose them. Nobody ever taught them that running a firm is also about selling, building relationships and being easy to talk to.",
      },
      {
        type: "p",
        text: "That isn't a flaw in you. It's a gap nobody told you about. And like any gap, you can close it.",
      },
      {
        type: "h2",
        text: "What this looks like on a sales call",
      },
      {
        type: "p",
        text: "I've been on calls with firm owners who were clearly very smart and still struggled to connect. Here are the patterns I see:",
      },
      {
        type: "list",
        items: [
          "They talk most of the time, and they explain everything instead of asking questions.",
          "They use technical language with business owners who don't speak it.",
          "They speak quickly, run long without pausing, and never check if the other person is following.",
          "The call feels like a presentation, not a conversation. There's no back and forth, no curiosity about the person's business.",
        ],
      },
      {
        type: "p",
        text: "Some of these owners had strong accents, and I'll be direct about that. The accent usually isn't the real issue. Plenty of people with strong accents are great communicators and plenty of native speakers are hard to follow. What makes a call hard is pace, clarity and whether it feels like a conversation. Slow down, use plain words, pause, and ask questions, and most of the gap closes. If you're ever unsure, ask a friend to listen to a recorded call and tell you honestly where they got lost.",
      },
      {
        type: "p",
        text: "The result is predictable. These firms struggle to close clients, and they struggle to grow outside their own community or existing client base.",
      },
      {
        type: "h2",
        text: "Why charismatic accountants win",
      },
      {
        type: "p",
        text: "The accountants who get referrals on autopilot aren't always the best technicians. They're the ones people gravitate toward. When they show up to an event, a dinner or a call, people want to talk to them and want to do business with them.",
      },
      {
        type: "p",
        text: "That's what happens when competence and communication come together. You get:",
      },
      {
        type: "list",
        items: [
          "More referrals, because clients enjoy talking about you.",
          "Higher close rates, because prospects feel safe with you.",
          "Better pricing power, because people pay more for someone they trust.",
          "Growth beyond your own community, because it doesn't depend on a shared background.",
        ],
      },
      {
        type: "p",
        text: "If you have both, you're very hard to compete with.",
      },
      {
        type: "h2",
        text: "What to work on first",
      },
      {
        type: "p",
        text: "You don't need to become a different person. You need to build a few specific skills, and every one of them can be practiced.",
      },
      {
        type: "olist",
        items: [
          [
            "Listening.",
            "Ask open-ended questions and aim to have the prospect talk about 80% of the time. Reflect back what you heard before you move on.",
          ],
          [
            "Plain language.",
            "Explain things the way you'd explain them to a friend who runs a business, not another accountant.",
          ],
          [
            "Pace and clarity.",
            "Slow down, pause, and check in with \"does that make sense?\" People can't trust what they can't follow.",
          ],
          [
            "Curiosity and small talk.",
            "Start with \"how did you start your business?\" It takes a cold call and makes it personal.",
          ],
          [
            "Presence.",
            "Eye contact on video, a warm tone on the phone, and a genuine smile you can hear.",
          ],
        ],
      },
      {
        type: "h2",
        text: "A simple 30-day plan",
      },
      {
        type: "table",
        head: [
          "Week",
          "What to do",
        ],
        rows: [
          [
            "1",
            "Record your next three sales calls, with permission. Listen back and note how much you talk and where you lose people.",
          ],
          [
            "2",
            "Pick one skill, like asking more questions, and practice it on every call and conversation.",
          ],
          [
            "3",
            "Ask a trusted friend or client for honest feedback on how you come across. Join a group like Toastmasters or a local networking group.",
          ],
          [
            "4",
            "Go to one event or networking meeting and start at least three conversations. Then review your recordings again and compare.",
          ],
        ],
      },
      {
        type: "p",
        text: "None of this is complicated. It's just uncomfortable, and that's why most people don't do it.",
      },
      {
        type: "h2",
        text: "You're the reason it's working, or not",
      },
      {
        type: "p",
        text: "If your firm isn't growing, it's tempting to look outside. The referrals are slow, the marketing isn't working, the leads aren't great. Sometimes that's true, and we cover the marketing side across this blog.",
      },
      {
        type: "p",
        text: "But if you've fixed those and the growth still isn't there, take an honest look at yourself. The good news is that it's the one variable you fully control. Work on your communication, combine it with your technical skill, and you'll be unstoppable.",
      },
      {
        type: "faq",
        items: [
          [
            "Can introverts succeed in accounting sales?",
            "Yes. Introverts are often excellent listeners, which is the most important sales skill. The issue isn't being introverted, it's refusing to develop communication skills because of it.",
          ],
          [
            "Does having an accent hurt my ability to win clients?",
            "Not by itself. What matters is clarity, pace and whether the conversation feels natural. Slowing down, using simple words and asking questions helps anyone, whatever their accent.",
          ],
          [
            "How do I improve my communication skills as an accountant?",
            "Record and review your sales calls, practice asking open-ended questions, simplify your language, and join a group like Toastmasters or a networking group for regular practice. Small, consistent practice beats a big one-time effort.",
          ],
          [
            "Is technical skill still important?",
            "Absolutely. You need to be competent. But competence is the baseline, and communication is what turns it into signed clients and referrals.",
          ],
        ],
      },
      {
        type: "cta",
        title: "Want to grow your firm beyond referrals?",
        text: "Book a call and I'll walk you through where your firm is getting stuck, and what to fix first.",
        label: "Book a Strategy Call",
        to: "/strategy",
      },
    ],
  },
  {
    slug: "how-much-should-accounting-firms-spend-on-google-ads",
    tag: "Google Ads",
    title: "How Much Should an Accounting Firm Spend on Google Ads?",
    date: "October 17, 2025",
    excerpt: "A straight answer on Google Ads budgets for accounting, tax and bookkeeping firms, and the simple math to work out your own number.",
    metaTitle: "How Much Should an Accounting Firm Spend on Google Ads?",
    metaDescription: "Most accounting firms should start Google Ads at $750 to $3,000 a month. Here's how to work out your own budget from click costs and client value.",
    image: "/blog-how-much-should-accounting-firms-spend-on-google-ads.webp",
    imageAlt: "How much an accounting firm should spend on Google Ads, with starting budgets by market",
    summary: [
      "Most accounting firms should start with about $750 to $3,000 a month in ad spend, depending on city size and the services they advertise.",
      "Work your budget backward from client value: cost per click, how many clicks become calls, and how many calls become clients.",
      "A smaller budget on one or two services beats a bigger budget spread across five campaigns.",
    ],
    content: [
      {
        type: "p",
        text: "Short answer: most accounting firms should start Google Ads with about $750 to $3,000 a month in ad spend. A small city with one or two services sits at the low end. A major city, or competitive services like small business accounting and tax planning, sits at the high end.",
      },
      {
        type: "p",
        text: "Now, that range is only useful if you know where your firm fits. So let's work out your number.",
      },
      {
        type: "h2",
        text: "Starting budgets by situation",
      },
      {
        type: "table",
        head: [
          "Situation",
          "Starting ad spend",
        ],
        rows: [
          [
            "Small or mid-size city, local keywords, one or two services",
            "About $750 to $1,000 a month",
          ],
          [
            "State- or province-wide niche service (non-resident tax, crypto, active traders)",
            "About $1,000 to $2,000 a month",
          ],
          [
            "Major city, or competitive services",
            "About $1,500 to $3,000 a month",
          ],
        ],
      },
      {
        type: "p",
        text: "These come from the accounts we manage for accounting, tax and bookkeeping firms. If you hire an agency, their management fee is on top of this.",
      },
      {
        type: "h2",
        text: "Work it out backward from a client",
      },
      {
        type: "p",
        text: "The right budget isn't a round number. It's the amount that buys you enough clients to be worth it. Here's the math I walk firms through on calls.",
      },
      {
        type: "olist",
        items: [
          [
            "Find your cost per click.",
            "In the firms we manage, local keywords like \"tax accountant [city]\" cost about $3 to $6 a click. Competitive terms like \"small business accountant\" can cost $80 or more.",
          ],
          [
            "Estimate how many clicks become a call or form.",
            "For a decent landing page, about 1 in 15 is a fair starting point.",
          ],
          [
            "Estimate how many of those become clients.",
            "If you call back fast, 1 in 4 is realistic for good leads.",
          ],
          [
            "Multiply it out.",
            "$6 a click x 15 clicks = $90 per lead. $90 x 4 leads = $360 per client.",
          ],
        ],
      },
      {
        type: "p",
        text: "So a $1,500 monthly budget at those numbers buys you about 4 clients a month. If they're corporate tax clients worth $2,000 a year, that's a great trade. If they're $250 personal returns, it isn't, and no budget fixes that.",
      },
      {
        type: "h2",
        text: "Is $500 a month enough for Google Ads?",
      },
      {
        type: "p",
        text: "It can be, in a small city, for one tightly built campaign on local keywords. At $500 you get maybe 80 to 150 clicks a month, which is enough for a few leads if every click is relevant.",
      },
      {
        type: "p",
        text: "In a major city it usually isn't. Competitive keywords can burn $500 in a week, and you won't get enough data to know what's working. In that case, spend the $500 on one niche service rather than general \"accountant\" keywords.",
      },
      {
        type: "h2",
        text: "Why fewer campaigns beat a bigger budget",
      },
      {
        type: "p",
        text: "I've seen this time and time again when I audit accounts. A firm spends $1,500 a month across five campaigns: personal tax, corporate tax, bookkeeping, payroll and tax planning. Every campaign runs out of budget by lunchtime, and none of them gets enough clicks to learn anything.",
      },
      {
        type: "p",
        text: "Two campaigns at $750 each will almost always do better. Pick the services where one client covers months of ad spend, and leave the rest for later.",
      },
      {
        type: "p",
        text: "Google shows you this in a metric called impression share, which is how often your ads showed when they could have. If a campaign is losing most of its impressions to budget, you either need more budget or fewer campaigns. Most of the time it's fewer campaigns.",
      },
      {
        type: "h2",
        text: "What changes the number",
      },
      {
        type: "list",
        items: [
          "**City size.** Big cities have more firms bidding on the same keywords, which pushes click costs up.",
          "**Services.** High-value services like corporate tax, back taxes and cross-border work justify higher click costs.",
          "**Season.** Clicks get more expensive from February to April in the US and Canada, when every firm turns ads on.",
          "**Follow-up.** If calls go to voicemail, you need more budget to get the same number of clients. Fixing follow-up is cheaper.",
        ],
      },
      {
        type: "p",
        text: "You can see how we set up campaigns, keywords and tracking in our [complete guide to Google Ads for accountants](/blog/google-ads-for-accountants).",
      },
      {
        type: "h2",
        text: "How long before you judge it",
      },
      {
        type: "p",
        text: "Give a new campaign 60 to 90 days at a steady budget. The first month is mostly learning which searches bring in the right people and adding negative keywords. Judge it on cost per signed client, not cost per click.",
      },
      {
        type: "cta",
        title: "Not sure what budget your market needs?",
        text: "Book a call and I'll show you what clicks cost for the services you want to grow, and what that budget would buy you.",
        label: "Book a strategy call",
        to: "/strategy",
      },
      {
        type: "faq",
        items: [
          [
            "What's a good monthly Google Ads budget for a CPA firm?",
            "About $750 to $3,000 a month in ad spend for most firms. Small cities and one or two services sit at the low end; big cities and competitive services at the high end.",
          ],
          [
            "Is $10 a day enough for Google Ads?",
            "$10 a day is about $300 a month. That's only enough for a very narrow local campaign in a small market, and it will take a long time to learn what works.",
          ],
          [
            "Should I include the agency fee in my budget?",
            "Yes, when you work out return. Count ad spend plus management together as your total cost, then compare it to the client value it brings in.",
          ],
        ],
      },
    ],
  },
  {
    slug: "is-google-ads-worth-it-for-accounting-firms",
    tag: "Google Ads",
    title: "Is Google Ads Worth It for a Small Accounting Firm?",
    date: "October 3, 2025",
    excerpt: "When Google Ads pays off for a small accounting or tax firm, when it doesn't, and a quick checklist to decide before you spend a dollar.",
    metaTitle: "Is Google Ads Worth It for a Small Accounting Firm?",
    metaDescription: "Google Ads is worth it for small accounting firms that sell high-value services and answer leads fast. Here's when it pays off and when it doesn't.",
    image: "/blog-is-google-ads-worth-it-for-accounting-firms.webp",
    imageAlt: "Is Google Ads worth it for a small accounting firm: a yes and no checklist",
    summary: [
      "Yes, if you sell services worth $1,500+ a year per client, can answer calls fast, and can commit about 90 days.",
      "No, if you mainly do personal returns, want to target an industry like dentists, or need clients in two weeks.",
      "Most failed campaigns come down to broad keywords, the wrong service and slow follow-up, not Google Ads itself.",
    ],
    content: [
      {
        type: "p",
        text: "Short answer: yes, Google Ads is worth it for a small accounting firm if you sell services where one client is worth $1,500 or more a year, you can answer calls quickly, and you can give it about 90 days. If none of those are true, it probably isn't worth it yet.",
      },
      {
        type: "p",
        text: "And the reason being is simple. On Google, people are already looking for help. Nobody searches \"corporate tax accountant\" for fun. But that intent only pays off if the client is worth enough and someone picks up the phone.",
      },
      {
        type: "h2",
        text: "When Google Ads is worth it",
      },
      {
        type: "checklist",
        items: [
          "You sell at least one service worth $1,500+ a year per client (corporate tax, bookkeeping, back taxes, tax planning, cross-border).",
          "Someone can answer calls during business hours, or call back within minutes.",
          "You can spend at least $750 to $1,000 a month for 90 days without needing it to pay back in month one.",
          "People in your area actually search for what you sell.",
          "You can take on 3 or more new clients a month.",
        ],
      },
      {
        type: "p",
        text: "If you checked four or five of those, Google Ads is very likely worth testing.",
      },
      {
        type: "h2",
        text: "When it isn't (yet)",
      },
      {
        type: "h3",
        text: "You mainly do personal returns",
      },
      {
        type: "p",
        text: "A personal return client costs about the same to get on Google as a corporate client. But in one firm's CRM, Google clients for corporate tax were worth about $2,000 in fees, while personal tax clients were worth $200 to $300. Same cost, roughly 9x the value. If personal returns are all you sell, the math rarely works outside of tax season.",
      },
      {
        type: "h3",
        text: "You want to target an industry",
      },
      {
        type: "p",
        text: "\"Accountant for dentists\" sounds smart, but very few people search that way. Across four firms we manage, six industry campaigns spent about $3,330 and brought in 3 conversions, about $1,110 each. Service campaigns in the same accounts cost $50 to $159 per conversion. Industry targeting works better on Facebook, where you can reach dentists without waiting for them to search.",
      },
      {
        type: "h3",
        text: "Nobody can answer the phone",
      },
      {
        type: "p",
        text: "About two thirds of the Google conversions in our accounts are phone calls. A missed call is a click you paid for that went to the next firm on the list. If you can't answer, fix that before you spend on ads.",
      },
      {
        type: "h3",
        text: "You need clients in two weeks",
      },
      {
        type: "p",
        text: "Ads can bring in leads within days. But the first month is about learning which searches are worth paying for. Firms that judge it at week three usually turn it off right before it starts working.",
      },
      {
        type: "h2",
        text: "Why it \"didn't work\" before",
      },
      {
        type: "p",
        text: "When firms tell me they tried Google Ads and it didn't work, I usually find the same three things in the account:",
      },
      {
        type: "olist",
        items: [
          [
            "Broad keywords.",
            "Everyone's bidding on the same broad terms, and Google spends the budget on searches that were never going to hire you.",
          ],
          [
            "The wrong service.",
            "Advertising personal returns or general \"accounting services\" instead of one high-value service.",
          ],
          [
            "Slow follow-up.",
            "Leads called back the next day, after they've already booked with someone else.",
          ],
        ],
      },
      {
        type: "p",
        text: "None of those are a Google Ads problem. They're setup and process problems, and they're fixable. We go through how to set it up properly in our [complete guide to Google Ads for accountants](/blog/google-ads-for-accountants).",
      },
      {
        type: "h2",
        text: "A quick way to decide",
      },
      {
        type: "p",
        text: "Take your average client value for the service you'd advertise. If one new client a month would cover your ad spend, it's worth a 90-day test. So if a corporate client is worth $2,000 a year and you plan to spend $1,500 a month, one client a month already gets you close, and anything above that is profit.",
      },
      {
        type: "p",
        text: "If you'd need 8 or 10 clients a month just to break even, start with a higher-value service or a different channel.",
      },
      {
        type: "cta",
        title: "Want an honest answer for your firm?",
        text: "Book a call. I'll look at your services, market and capacity and tell you straight whether Google Ads makes sense right now.",
        label: "Book a strategy call",
        to: "/strategy",
      },
      {
        type: "faq",
        items: [
          [
            "Is Google Ads worth it for a solo accountant?",
            "It can be, if you sell a high-value service and can handle the calls. Start with one campaign in your local area and a budget you can keep for 90 days.",
          ],
          [
            "Is Google Ads better than SEO for a small firm?",
            "Google Ads brings in leads faster. SEO takes months but keeps working without paying per click. Many small firms run ads first while SEO builds.",
          ],
          [
            "How do I know if it's working?",
            "Match your Google leads to signed clients in your CRM every month and look at cost per client, not cost per click.",
          ],
        ],
      },
    ],
  },
  {
    slug: "google-ads-roi-for-accountants",
    tag: "Google Ads",
    title: "Google Ads ROI for Accountants: How to Calculate Your Return",
    date: "September 19, 2025",
    excerpt: "How to calculate the return on Google Ads for an accounting firm, what a good return looks like, and why most firms measure it wrong.",
    metaTitle: "Google Ads ROI for Accountants: How to Calculate It",
    metaDescription: "How accounting firms calculate Google Ads return, what counts as a good multiple, and the tracking you need to measure signed clients, not leads.",
    image: "/blog-google-ads-roi-for-accountants.webp",
    imageAlt: "Google Ads ROI for accountants: how to calculate your return multiple",
    summary: [
      "Return = client value brought in divided by total cost (ad spend plus management). Measure it as a multiple, like 3x.",
      "Use client value over a realistic lifetime, not one invoice. Recurring clients change the math completely.",
      "You can't calculate return without matching Google leads to signed clients in your CRM.",
    ],
    content: [
      {
        type: "p",
        text: "Most accounting firms judge Google Ads on cost per click or cost per lead. Those are leading metrics. They tell you something, but not whether the ads made you money.",
      },
      {
        type: "p",
        text: "So let's work out the number that actually matters: how much client value you get back for every dollar you put in.",
      },
      {
        type: "h2",
        text: "The formula",
      },
      {
        type: "p",
        text: "**Return multiple = client value brought in / total cost.**",
      },
      {
        type: "list",
        items: [
          "**Total cost** is your ad spend plus any management fee.",
          "**Client value** is the fees you'll earn from the clients those ads brought in.",
        ],
      },
      {
        type: "p",
        text: "So if you spend $6,000 over three months and the clients you sign are worth $18,000, that's a 3x return.",
      },
      {
        type: "h2",
        text: "The part most firms get wrong: client value",
      },
      {
        type: "p",
        text: "Here's where it gets interesting. Most firms only count the first invoice. But accounting clients usually stay for years, and that changes everything.",
      },
      {
        type: "table",
        head: [
          "Client type",
          "Year 1 fees",
          "If they stay 3 years",
        ],
        rows: [
          [
            "Personal return",
            "$250",
            "$750",
          ],
          [
            "Corporate tax",
            "$2,000",
            "$6,000",
          ],
          [
            "Corporate tax + monthly bookkeeping",
            "$6,800",
            "$20,400",
          ],
        ],
      },
      {
        type: "p",
        text: "Now let's say you spend $1,500 a month for three months, $4,500 in total, and sign four corporate tax clients.",
      },
      {
        type: "list",
        items: [
          "Year one: 4 x $2,000 = $8,000. That's about a **1.8x** return.",
          "Over three years: 4 x $6,000 = $24,000. That's about a **5.3x** return.",
          "Same campaign with four personal return clients: $1,000 in year one. About **0.2x**.",
        ],
      },
      {
        type: "p",
        text: "Same spend, very different answer. That's why the service you advertise matters more than your bid strategy. You can see how we pick services and keywords in our [complete guide to Google Ads for accountants](/blog/google-ads-for-accountants).",
      },
      {
        type: "h2",
        text: "What's a good return?",
      },
      {
        type: "p",
        text: "From my experience working with firms, here's a rough way to think about it:",
      },
      {
        type: "table",
        head: [
          "Return (year one)",
          "What it means",
        ],
        rows: [
          [
            "Under 1x",
            "Normal in the first 60 to 90 days. A problem if it stays there.",
          ],
          [
            "1x to 2x",
            "Paying for itself. Recurring clients will push it higher over time.",
          ],
          [
            "3x and up",
            "Working well. Usually time to look at more budget or a second service.",
          ],
        ],
      },
      {
        type: "p",
        text: "For a real example, one bookkeeping firm we work with saw a 4.2x return in its first 90 days from Google Ads.",
      },
      {
        type: "p",
        text: "One more thing. Return on revenue isn't return on profit. If your margin on a client is 40%, a 2x return on revenue is less impressive than it sounds. Look at both.",
      },
      {
        type: "h2",
        text: "What you need to measure it",
      },
      {
        type: "p",
        text: "You can't calculate return from inside Google Ads alone. Google sees clicks, calls and forms. It doesn't see who signed. So you need:",
      },
      {
        type: "checklist",
        items: [
          "Call tracking and form tracking, so every lead has a source.",
          "A CRM (or even a spreadsheet) where each lead is marked as Google Ads.",
          "A monthly check: which Google leads became clients, and what they're worth.",
          "Ideally, offline conversion imports, so Google learns which leads became clients and finds more like them.",
        ],
      },
      {
        type: "p",
        text: "If you only track one thing, track lead to client by campaign. Leads to clients doesn't paint the full picture on its own, but it's the step most firms skip.",
      },
      {
        type: "h2",
        text: "Common mistakes that hide your real return",
      },
      {
        type: "list",
        items: [
          "Counting page views or button clicks as conversions, which makes Google look better than it is.",
          "Judging the campaign in week three, before it has enough data.",
          "Ignoring clients who searched your firm's name later. Ask every new client how they found you.",
          "Forgetting the management fee when working out the return.",
        ],
      },
      {
        type: "cta",
        title: "Want to know your real return?",
        text: "Book a call and I'll walk you through how to connect your Google Ads to signed clients, so you know exactly what each client costs.",
        label: "Book a strategy call",
        to: "/strategy",
      },
      {
        type: "faq",
        items: [
          [
            "What's the average ROI of Google Ads for accountants?",
            "It varies a lot by service and follow-up. Firms advertising high-value, recurring services with fast follow-up often reach 3x or more once campaigns settle in. Firms advertising personal returns often stay under 1x.",
          ],
          [
            "How long does it take to see a return?",
            "Usually 60 to 90 days. The first month is for learning which searches convert. Recurring clients keep adding value well after that.",
          ],
          [
            "Should I measure ROI on revenue or profit?",
            "Both. Revenue is easier to track, but profit tells you what you actually kept.",
          ],
        ],
      },
    ],
  },
  {
    slug: "google-ads-account-suspended-accountants",
    tag: "Google Ads",
    title: "How to Fix a Suspended Google Ads Account (for Accountants)",
    date: "September 5, 2025",
    excerpt: "Why accounting and tax firms get their Google Ads accounts suspended, how to appeal the right way, and what not to do while you wait.",
    metaTitle: "Google Ads Account Suspended? A Fix Guide for Accountants",
    metaDescription: "Why accounting firms' Google Ads accounts get suspended, how to read the notice, write an appeal that works, and avoid making the suspension worse.",
    image: "/blog-google-ads-account-suspended-accountants.webp",
    imageAlt: "How to fix a suspended Google Ads account for accounting and tax firms",
    summary: [
      "Read the suspension email first. It names the policy, and your appeal has to fix that exact issue.",
      "Fix the problem, complete any verification Google asks for, then submit one clear appeal.",
      "Don't open a new account. Google can suspend related and new accounts too, which makes it worse.",
    ],
    content: [
      {
        type: "p",
        text: "A suspended Google Ads account is stressful. Your ads stop, the phone goes quiet, and Google's emails don't tell you much. I've had firm owners on calls who lost most of their lead flow overnight because of a suspension they didn't understand.",
      },
      {
        type: "p",
        text: "So here's what a suspension actually means, why accounting firms get hit, and how to get your account back.",
      },
      {
        type: "h2",
        text: "What a suspension means",
      },
      {
        type: "p",
        text: "When Google suspends an account, all ads in it stop running. You can still log in and see your reports. Google sends an email and an in-account notice that names the policy you're suspended for, with a link to appeal.",
      },
      {
        type: "p",
        text: "Google treats suspensions as permanent unless an appeal is approved. You have at least 6 months to appeal, but don't wait. Every week without ads is lost clients.",
      },
      {
        type: "h2",
        text: "Why accounting firms get suspended",
      },
      {
        type: "h3",
        text: "Circumventing systems",
      },
      {
        type: "p",
        text: "This is the one that scares people, because the notice is vague. It covers things like running multiple accounts to get around rules, or showing Google different content than visitors see. For accounting firms, it often comes from something innocent: an old account that was suspended years ago, a second account for the same business, or a landing page tool that redirects in a way Google doesn't like.",
      },
      {
        type: "h3",
        text: "Misrepresentation and unacceptable business practices",
      },
      {
        type: "p",
        text: "Tax firms need to be careful here. Ads or landing pages that look like they come from the IRS or CRA, promise to make tax debt disappear, or guarantee a refund can get flagged. So can a landing page with no clear business name, address or contact details.",
      },
      {
        type: "h3",
        text: "Billing and payment",
      },
      {
        type: "p",
        text: "A declined card, a payment method Google can't verify, or a sudden change in who pays can trigger a billing suspension. These are usually the easiest to fix: verify the payment method and appeal.",
      },
      {
        type: "h3",
        text: "Linked accounts",
      },
      {
        type: "p",
        text: "Accounts connected to a suspended account can be suspended too, including accounts using the same email, payment method or manager account. If an agency's manager account has a problem account in it, others linked to it can get caught up.",
      },
      {
        type: "h2",
        text: "How to fix it, step by step",
      },
      {
        type: "olist",
        items: [
          [
            "Read the email carefully.",
            "Find the exact policy named. Your appeal has to address that policy, not a different one.",
          ],
          [
            "Fix the actual problem first.",
            "Update the landing page, remove the risky claim, add your business details, or remove the redirect. Appealing before you fix it wastes your appeal.",
          ],
          [
            "Complete verification if Google asks.",
            "Some advertisers must pass advertiser verification before they can appeal. If Google can't verify you after three attempts, you can't appeal, so get your documents right the first time.",
          ],
          [
            "Submit one appeal.",
            "Explain briefly what happened, what you changed, and why it won't happen again. Be honest and specific.",
          ],
          [
            "Wait, and don't spam appeals.",
            "Google says submitting too many appeals for the same suspension can stop them being processed. One clear appeal at a time.",
          ],
        ],
      },
      {
        type: "p",
        text: "If the appeal is rejected, you can appeal again, but only once you've found something you missed the first time.",
      },
      {
        type: "h2",
        text: "What not to do",
      },
      {
        type: "list",
        items: [
          "**Don't open a new account.** Google says new accounts created by a suspended advertiser may be suspended too. It also looks exactly like circumventing systems.",
          "**Don't change payment methods mid-appeal** unless Google asks you to.",
          "**Don't copy and paste a template appeal** that doesn't match what happened.",
        ],
      },
      {
        type: "h2",
        text: "What about Local Services Ads?",
      },
      {
        type: "p",
        text: "Local Services Ads (the ads with the \"Google Screened\" badge) have their own suspensions and appeal process. Firms often find these frustrating because the reasons are even less specific. Keep your license, insurance and business details up to date there, and appeal through the Local Services account, not the regular Google Ads account.",
      },
      {
        type: "h2",
        text: "How to avoid it next time",
      },
      {
        type: "checklist",
        items: [
          "One Google Ads account per business, owned by the firm.",
          "Landing pages with your firm name, address, phone number and privacy policy.",
          "No promises of guaranteed outcomes, refunds or debt relief.",
          "No wording or design that looks like a government agency.",
          "A payment method that matches the business name on the account.",
        ],
      },
      {
        type: "p",
        text: "For how we set up accounts and campaigns from the start, see our [complete guide to Google Ads for accountants](/blog/google-ads-for-accountants).",
      },
      {
        type: "cta",
        title: "Account suspended and not sure why?",
        text: "Book a call. I'll look at the notice and your landing pages with you and help you figure out what to fix before you appeal.",
        label: "Book a strategy call",
        to: "/strategy",
      },
      {
        type: "faq",
        items: [
          [
            "How long does a Google Ads appeal take?",
            "It varies. Some come back in a few days; others take longer, especially if verification is needed. Submit one complete appeal and wait for the email.",
          ],
          [
            "Can I just create a new Google Ads account?",
            "No. Google may suspend new accounts made by a suspended advertiser, and it can make your original suspension harder to reverse.",
          ],
          [
            "Why was my account suspended for circumventing systems?",
            "Common causes are multiple accounts for the same business, a link to a previously suspended account, or landing pages that redirect or show Google different content than visitors.",
          ],
        ],
      },
    ],
  },
  {
    slug: "google-ads-low-quality-leads-accountants",
    tag: "Google Ads",
    title: "How to Fix Low-Quality Leads From Google Ads (for Accountants)",
    date: "August 22, 2025",
    excerpt: "Getting price shoppers, free-advice seekers and wrong-fit calls from Google Ads? Here's why it happens to accounting firms and how to fix it.",
    metaTitle: "Low-Quality Google Ads Leads? A Fix Guide for Accountants",
    metaDescription: "Why accounting firms get price shoppers and wrong-fit leads from Google Ads, and the keyword, ad and form changes that bring in better clients.",
    image: "/blog-google-ads-low-quality-leads-accountants.webp",
    imageAlt: "How to fix low-quality leads from Google Ads for accounting firms",
    summary: [
      "Low-quality leads usually come from broad keywords, the wrong service, and ads that don't filter anyone out.",
      "Check your search terms weekly, tighten match types, and turn off Search Partners and Display.",
      "Filter in the ad and on the form, then tell Google which leads became clients.",
    ],
    content: [
      {
        type: "p",
        text: "\"We're getting a lot of leads, but most of them aren't qualified.\" I hear some version of this on almost every sales call with a firm that already runs Google Ads. One firm I spoke with was spending about $10,000 a month and said most of the leads didn't fit the clients they actually wanted.",
      },
      {
        type: "p",
        text: "Now, the leads aren't random. Google is doing exactly what the account tells it to do. So let's fix what it's being told.",
      },
      {
        type: "h2",
        text: "Why it happens",
      },
      {
        type: "olist",
        items: [
          [
            "Broad keywords and match types.",
            "Broad match and AI Max let Google decide what your keyword means. That's how \"corporate tax accountant\" ends up showing for \"free tax filing\" and \"accounting jobs\".",
          ],
          [
            "Advertising the wrong service.",
            "General \"accounting services\" or personal returns attract price shoppers by default.",
          ],
          [
            "Ads that welcome everyone.",
            "\"Free consultation\" with no price or criteria invites people looking for free advice.",
          ],
          [
            "Counting junk as conversions.",
            "If Google counts page views or every button click as a conversion, it gets very good at finding people who click buttons.",
          ],
          [
            "Search Partners and Display.",
            "These networks often bring cheaper clicks with much lower intent.",
          ],
        ],
      },
      {
        type: "h2",
        text: "The fixes",
      },
      {
        type: "h3",
        text: "1. Check your search terms every week",
      },
      {
        type: "p",
        text: "Open the search terms report and look at what people actually typed. You'll usually find some version of: free, cheap, jobs, salary, course, software, login, and other firms' names. Add them as negative keywords. Do this weekly for the first two months, then every two weeks.",
      },
      {
        type: "h3",
        text: "2. Tighten match types",
      },
      {
        type: "p",
        text: "Use exact and phrase match for your core keywords. Let broad match back in later, only on campaigns with good conversion tracking and enough volume to learn from.",
      },
      {
        type: "h3",
        text: "3. Turn off Search Partners and Display",
      },
      {
        type: "p",
        text: "For a search campaign, uncheck both in the campaign settings. You'll get fewer clicks, but the ones you get will come from people searching on Google.",
      },
      {
        type: "h3",
        text: "4. Advertise a specific, high-value service",
      },
      {
        type: "p",
        text: "A campaign for \"corporate tax return\" or \"back taxes help\" attracts a different person than one for \"accountant\". Pick the services where one client is worth thousands, not hundreds. We cover how to pick them in our [complete guide to Google Ads for accountants](/blog/google-ads-for-accountants).",
      },
      {
        type: "h3",
        text: "5. Filter in the ad itself",
      },
      {
        type: "p",
        text: "Your ad has two jobs: get the right people to click, and put off the wrong people. A click from someone who wants a free return costs the same as one from a business owner who's three years behind. Try lines like:",
      },
      {
        type: "list",
        items: [
          "\"For incorporated businesses and self-employed professionals\"",
          "\"Corporate returns from $1,500\"",
          "\"Not for simple personal returns\"",
        ],
      },
      {
        type: "p",
        text: "You'll get fewer clicks. That's the point.",
      },
      {
        type: "h3",
        text: "6. Add qualifying questions to your form",
      },
      {
        type: "p",
        text: "Two or three questions on your landing page form go a long way: what service they need, whether they own a business, and roughly what their revenue is. The wrong fits filter themselves out before they reach your calendar, and you can see who to call first.",
      },
      {
        type: "h3",
        text: "7. Fix your conversion tracking",
      },
      {
        type: "p",
        text: "Only count real leads: calls over 60 seconds, submitted forms and booked consultations. Remove anything else from your primary conversions.",
      },
      {
        type: "h3",
        text: "8. Tell Google which leads became clients",
      },
      {
        type: "p",
        text: "With offline conversion imports, your CRM tells Google which leads signed. Over time, Google bids more for searches that look like your actual clients and less for the price shoppers. For most firms, this is the biggest upgrade.",
      },
      {
        type: "h2",
        text: "Is it a lead problem or a follow-up problem?",
      },
      {
        type: "p",
        text: "Before you blame the leads, check how fast they're getting a call back. From my experience working with firms, leads that wait until the next day often look \"low quality\" because they've already booked with someone else and stop answering. Leads are a vanity metric if half of them fall through the cracks.",
      },
      {
        type: "p",
        text: "Try this for two weeks: call every form within 15 minutes and answer every call live. Then judge lead quality again.",
      },
      {
        type: "h2",
        text: "A simple weekly routine",
      },
      {
        type: "checklist",
        items: [
          "Review search terms and add negatives.",
          "Check which keywords spent money with no leads.",
          "Listen to a few call recordings.",
          "Mark each lead as good fit, bad fit or no answer.",
          "Once a month, match leads to signed clients by campaign.",
        ],
      },
      {
        type: "cta",
        title: "Tired of price shoppers?",
        text: "Book a call and I'll go through your search terms and lead forms with you and show you where the low-quality leads are coming from.",
        label: "Book a strategy call",
        to: "/strategy",
      },
      {
        type: "faq",
        items: [
          [
            "Why am I getting so many spam leads from Google Ads?",
            "Usually from Search Partners, Display, or broad match. Turn off the extra networks, tighten match types, and add a qualifying question or two to your form.",
          ],
          [
            "What negative keywords should accountants use?",
            "Start with free, cheap, jobs, salary, course, software, login, and the names of tax software brands and competitors. Then add what you find in your search terms report each week.",
          ],
          [
            "Will filtering leads lower my lead volume?",
            "Yes, and that's fine. Fewer, better leads usually means more signed clients and less time wasted on calls.",
          ],
        ],
      },
    ],
  },
  {
    slug: "bing-ads-for-accountants",
    tag: "Google Ads",
    title: "Bing Ads for Accountants: The Complete Guide",
    date: "August 8, 2025",
    excerpt: "How accounting and tax firms can use Microsoft Advertising (Bing Ads) to reach business owners on desktop, often for less per click than Google.",
    metaTitle: "Bing Ads for Accountants: The Complete Guide",
    metaDescription: "How accounting firms use Bing Ads (Microsoft Advertising): who's on Bing, importing Google campaigns, LinkedIn profile targeting, budgets and tracking.",
    image: "/blog-bing-ads-for-accountants.webp",
    imageAlt: "Bing Ads for accountants: the complete guide to Microsoft Advertising",
    summary: [
      "Bing Ads (now Microsoft Advertising) shows your ads on Bing, Yahoo, DuckDuckGo and Microsoft's other properties.",
      "The audience skews older, on desktop and at work, which suits business tax and bookkeeping services.",
      "Start by importing a Google campaign that already works, then add LinkedIn profile targeting.",
    ],
    content: [
      {
        type: "p",
        text: "Most accounting firms never touch Bing Ads. That's exactly why it can be worth a look. Fewer firms bidding means less competition for the same searches.",
      },
      {
        type: "p",
        text: "Now, Bing isn't a replacement for Google. It's a smaller network. But for some firms, it's a cheap way to pick up extra clients once Google is already working.",
      },
      {
        type: "h2",
        text: "What Bing Ads is now",
      },
      {
        type: "p",
        text: "Bing Ads was renamed Microsoft Advertising. It shows your search ads on Bing, plus partner search engines like Yahoo and DuckDuckGo, and across Microsoft's own products, including Copilot. You manage it all from one Microsoft Advertising account.",
      },
      {
        type: "h2",
        text: "Who's searching on Bing",
      },
      {
        type: "p",
        text: "Bing's share of search is small compared to Google's, but it's noticeably bigger on desktop. That matters for accountants. A lot of Bing searches happen on work computers, where Edge and Bing are the defaults.",
      },
      {
        type: "p",
        text: "In practice, the audience tends to skew older and more professional. That's a good fit for services like corporate tax, bookkeeping and tax planning, where the person searching is often a business owner at their desk. It's a weaker fit for younger individuals looking for a cheap personal return.",
      },
      {
        type: "h2",
        text: "Is Bing Ads worth it for accountants?",
      },
      {
        type: "p",
        text: "It's worth testing if:",
      },
      {
        type: "checklist",
        items: [
          "Your Google Ads campaigns are already profitable.",
          "You sell business-focused services.",
          "Your Google campaigns are limited by competition or cost per click, not budget.",
        ],
      },
      {
        type: "p",
        text: "It's not worth it if your Google Ads aren't working yet. Bing won't fix a bad offer, slow follow-up or loose keywords. It'll just copy the same problems to a smaller network.",
      },
      {
        type: "h2",
        text: "How to set it up",
      },
      {
        type: "h3",
        text: "1. Import your Google campaigns",
      },
      {
        type: "p",
        text: "Microsoft Advertising can import campaigns straight from Google Ads, including keywords, ads and extensions. Import only campaigns that already work. Then review everything before turning it on, because some settings don't carry over cleanly.",
      },
      {
        type: "h3",
        text: "2. Check the settings after import",
      },
      {
        type: "list",
        items: [
          "**Budget:** set it lower to start. Bing volume is smaller, so a Google budget may never spend.",
          "**Locations:** confirm targeting is \"people in\" your area, not \"people interested in\" it.",
          "**Networks:** decide whether to include the partner network. Start with Microsoft sites only if lead quality matters more than volume.",
          "**Negative keywords:** bring your Google negative list across too.",
        ],
      },
      {
        type: "h3",
        text: "3. Add LinkedIn profile targeting",
      },
      {
        type: "p",
        text: "This is Bing's best feature for accountants. Because Microsoft owns LinkedIn, you can layer LinkedIn profile data on top of search keywords: company, industry and job function, with job seniority being added in some markets. So a search for \"corporate tax accountant\" from a business owner or a finance manager can get a higher bid than the same search from someone else.",
      },
      {
        type: "p",
        text: "Start with bid adjustments rather than strict targeting. That way you still show to everyone, but you pay more for the people you want most.",
      },
      {
        type: "h3",
        text: "4. Set up conversion tracking",
      },
      {
        type: "p",
        text: "Install Microsoft's UET tag on your website and set up conversions for forms and booked calls. Use call tracking so you can see which calls came from Bing, separate from Google. Without this, you can't tell whether Bing is pulling its weight.",
      },
      {
        type: "h2",
        text: "Budget and expectations",
      },
      {
        type: "p",
        text: "Start small. For most firms, a few hundred dollars a month is enough to see whether Bing brings in leads in your market. Clicks are often cheaper than on Google, but volume is lower, so don't expect the same number of leads.",
      },
      {
        type: "p",
        text: "Give it 60 to 90 days, the same as any new campaign, and judge it on cost per signed client.",
      },
      {
        type: "h2",
        text: "Common mistakes",
      },
      {
        type: "list",
        items: [
          "Importing every Google campaign, including the ones that don't work.",
          "Leaving the imported Google budget, which won't spend and gives a false sense of scale.",
          "Skipping UET and call tracking, then guessing whether it works.",
          "Ignoring the search terms report. Bing's matching can be just as loose as Google's.",
        ],
      },
      {
        type: "h2",
        text: "Your first 30 days",
      },
      {
        type: "checklist",
        items: [
          "Pick your best-performing Google campaign.",
          "Import it into Microsoft Advertising.",
          "Lower the budget and check location and network settings.",
          "Add your negative keyword list.",
          "Install the UET tag and set up call tracking.",
          "Add LinkedIn profile bid adjustments for business owners and finance roles.",
          "Review search terms weekly.",
          "At day 30, compare cost per lead to Google.",
        ],
      },
      {
        type: "cta",
        title: "Thinking about adding Bing?",
        text: "Book a call. I'll look at your current paid search and tell you whether Bing is likely to add clients in your market.",
        label: "Book a strategy call",
        to: "/strategy",
      },
      {
        type: "faq",
        items: [
          [
            "Is Bing Ads cheaper than Google Ads for accountants?",
            "Clicks are often cheaper because fewer firms bid on Bing, but there are fewer searches. Test it alongside Google, not instead of it.",
          ],
          [
            "Can I copy my Google Ads campaigns to Bing?",
            "Yes. Microsoft Advertising has a Google import tool. Review budgets, locations and networks after importing.",
          ],
          [
            "Do Bing Ads show up in Copilot?",
            "Microsoft shows ads across its search and AI products, including Copilot. Your search campaigns can appear there depending on your settings.",
          ],
        ],
      },
    ],
  },
  {
    slug: "meta-ads-account-restricted-accounting-firms",
    tag: "Facebook Ads",
    title: "How to Fix a Restricted Meta Ads Account (for Accounting Firms)",
    date: "July 25, 2025",
    excerpt: "Your Meta ad account got restricted. Here's why it happens to accounting and tax firms, how to request a review, and how to stay out of trouble after.",
    metaTitle: "Meta Ads Account Restricted? A Fix Guide for Accounting Firms",
    metaDescription: "Why accounting and tax firms get Meta ad accounts restricted, how to request a review in Account Quality, and what to change so it doesn't happen again.",
    image: "/blog-meta-ads-account-restricted-accounting-firms.webp",
    imageAlt: "How to fix a restricted Meta ads account for accounting and tax firms",
    summary: [
      "Check Account Quality first. It tells you what's restricted and why, and where to request a review.",
      "Tax ads get flagged for implying someone's financial situation, promising outcomes, or the wrong ad category.",
      "Don't open a new ad account to get around it. Fix the issue, request one review, and keep records.",
    ],
    content: [
      {
        type: "p",
        text: "Meta is strict with anything that looks like financial services, and tax and accounting ads land right in that zone. I've seen a client's ad account deactivated because one ad implied a guarantee. One ad, and the whole account went down.",
      },
      {
        type: "p",
        text: "So if your account got restricted, you're not alone. Here's how to get it back.",
      },
      {
        type: "h2",
        text: "First, find out what's actually restricted",
      },
      {
        type: "p",
        text: "A restriction can apply to an ad, an ad account, your personal profile, a Page or the whole Business Account. Each one is handled a little differently. Open Account Quality (now part of Business Support Home in Meta Business Suite) and look at:",
      },
      {
        type: "list",
        items: [
          "Which asset is restricted.",
          "The reason Meta gives.",
          "Whether there's a \"Request review\" option.",
        ],
      },
      {
        type: "p",
        text: "Only admins can request a review, so make sure the right person is logged in.",
      },
      {
        type: "h2",
        text: "Why accounting and tax firms get restricted",
      },
      {
        type: "h3",
        text: "Implying someone's personal financial situation",
      },
      {
        type: "p",
        text: "Meta doesn't allow ads that assert or imply personal attributes, and that includes financial status. \"Are you behind on your taxes?\" or \"Drowning in tax debt?\" talks directly about the reader's finances. Rewrite to talk about the situation instead: \"Help for business owners with unfiled returns.\"",
      },
      {
        type: "h3",
        text: "Promising outcomes",
      },
      {
        type: "p",
        text: "Guaranteed refunds, guaranteed savings, or \"we'll make your IRS problem go away\" can get ads rejected and accounts restricted. This is the one that took down my client's account.",
      },
      {
        type: "h3",
        text: "The wrong special ad category",
      },
      {
        type: "p",
        text: "Meta requires advertisers based in or targeting the US to use the Financial products and services special ad category for ads in that category. That category limits some targeting options. If Meta decides your campaign belongs there and you didn't select it, ads can get rejected. If you advertise to US audiences and get flagged, select it rather than fight it.",
      },
      {
        type: "h3",
        text: "Account and payment issues",
      },
      {
        type: "p",
        text: "New ad accounts that spend a lot quickly, failed payments, or logins from unusual places can all trigger restrictions that have nothing to do with your ads. These are usually solved with identity or payment verification.",
      },
      {
        type: "h2",
        text: "How to request a review",
      },
      {
        type: "olist",
        items: [
          [
            "Fix the problem first.",
            "Edit or delete the flagged ads and check your landing page for the same wording.",
          ],
          [
            "Open Account Quality.",
            "Go to the restricted asset and select Request review.",
          ],
          [
            "Follow the steps.",
            "Meta may ask you to confirm your identity or business. Use documents that match your business name exactly.",
          ],
          [
            "Keep it short and factual.",
            "Say what was flagged, what you changed, and that you've reviewed the policy.",
          ],
          [
            "Wait for the decision.",
            "Don't keep submitting while a review is open.",
          ],
        ],
      },
      {
        type: "p",
        text: "Act quickly. You generally have about 180 days to request a review, and accounts that stay restricted can end up permanently disabled.",
      },
      {
        type: "h2",
        text: "What not to do",
      },
      {
        type: "list",
        items: [
          "**Don't create a new ad account or Business Account to get around it.** Meta can see the connection, and it can turn a temporary restriction into a permanent ban.",
          "**Don't run the same ad copy on another account.** Fix the copy first.",
          "**Don't use someone else's profile to keep advertising** without being added properly to the business.",
        ],
      },
      {
        type: "h2",
        text: "How to stay out of trouble",
      },
      {
        type: "checklist",
        items: [
          "Write about situations, not the reader's finances (\"business owners with unfiled returns\", not \"your tax debt\").",
          "No guarantees, refunds or outcome promises.",
          "Use the Financial products and services category for US audiences when it applies.",
          "Keep your landing page consistent with your ad, with your firm name and contact details.",
          "Verify your Business Account before you scale spend.",
          "Add a second admin so you're never locked out.",
        ],
      },
      {
        type: "p",
        text: "For how we structure Facebook campaigns for accounting firms from the start, see our [complete guide to Facebook ads for accountants](/blog/facebook-ads-for-accountants).",
      },
      {
        type: "cta",
        title: "Account restricted and stuck?",
        text: "Book a call. I'll look at the notice and your ads with you and help you work out what to change before you request a review.",
        label: "Book a strategy call",
        to: "/strategy",
      },
      {
        type: "faq",
        items: [
          [
            "How long does a Meta account review take?",
            "It varies from a day to a few weeks. Submit one request with the fix already made and wait for the decision.",
          ],
          [
            "Do accounting firms have to use the special ad category?",
            "If you're based in or targeting the US and your ads fall under financial products and services, Meta requires it. Tax and accounting ads are often treated that way.",
          ],
          [
            "Can I appeal again if the review fails?",
            "Sometimes, depending on what Meta shows in Account Quality. Only do it if you've found and fixed something new.",
          ],
        ],
      },
    ],
  },
  {
    slug: "claude-seo-for-accountants",
    tag: "GEO (AI SEO)",
    title: "Claude SEO for Accountants: How to Get Recommended by Claude",
    date: "November 14, 2025",
    excerpt: "How Claude finds and cites websites, and what accounting and tax firms can do to show up when someone asks Claude for an accountant.",
    metaTitle: "Claude SEO for Accountants: Get Recommended by Claude",
    metaDescription: "How Claude's web search works and what accounting firms can do to get cited: Brave Search, crawler access, clear service pages and third-party mentions.",
    image: "/blog-claude-seo-for-accountants.webp",
    imageAlt: "Claude SEO for accountants: how to get your firm recommended by Claude",
    summary: [
      "When Claude searches the web, it uses Brave Search. If you don't show up in Brave, Claude can't cite you.",
      "Claude searches less often than ChatGPT, mostly for local, comparison and \"best\" type questions.",
      "Allow Claude's crawlers, build clear service and location pages, and earn mentions on other sites.",
    ],
    content: [
      {
        type: "p",
        text: "More business owners are asking AI tools for recommendations. Two of my biggest leads this year came from ChatGPT. Claude works differently from ChatGPT, though, so it's worth understanding how it finds firms.",
      },
      {
        type: "h2",
        text: "How Claude finds websites",
      },
      {
        type: "p",
        text: "When Claude decides a question needs current information, it searches the web and cites its sources. Anthropic lists Brave Search as its web search provider. So for Claude, ranking in Brave Search matters more than ranking in Google or Bing.",
      },
      {
        type: "p",
        text: "That's the big difference. Most firms have never checked how they show up on Brave. Go to search.brave.com and search for your main services and city. That's roughly what Claude sees.",
      },
      {
        type: "h2",
        text: "When Claude searches (and when it doesn't)",
      },
      {
        type: "p",
        text: "Claude doesn't search for every question. One study reported by Search Engine Land found Claude used web search in about 37% of prompts, compared to about 90% for ChatGPT. It searched most when the prompt asked about rankings, comparisons, locations or anything recent.",
      },
      {
        type: "p",
        text: "For accountants, that's good news. The questions that matter to you are exactly the ones that trigger a search:",
      },
      {
        type: "list",
        items: [
          "\"Best CPA for small businesses in Austin\"",
          "\"Accountant who handles back taxes near me\"",
          "\"Cross-border tax accountant for US citizens in Canada\"",
        ],
      },
      {
        type: "p",
        text: "General questions like \"what is a 1099\" usually get answered from Claude's own knowledge, with no citations.",
      },
      {
        type: "h2",
        text: "Step 1: Let Claude's crawlers in",
      },
      {
        type: "p",
        text: "Check your robots.txt file. Anthropic uses ClaudeBot for training, Claude-SearchBot for search and Claude-User when a person asks Claude to fetch a page. If you block them, you're making it harder to be found.",
      },
      {
        type: "p",
        text: "Brave's own crawler follows the rules you set for Googlebot, so if Google can't crawl a page, Brave won't either.",
      },
      {
        type: "h2",
        text: "Step 2: Make your service pages easy to quote",
      },
      {
        type: "p",
        text: "AI tools pull from pages that answer a question clearly. For each main service, have a page that says in plain words:",
      },
      {
        type: "checklist",
        items: [
          "What the service is and who it's for.",
          "Where you serve (city, state, or remote across the US and Canada).",
          "What it costs, or at least a starting price.",
          "What makes you different, in one or two sentences.",
          "A short FAQ with real questions clients ask.",
        ],
      },
      {
        type: "p",
        text: "A page titled \"Services\" with a list of 20 bullet points is hard to cite. A page called \"Back Tax Help for Business Owners in Dallas\" is easy.",
      },
      {
        type: "h2",
        text: "Step 3: Get mentioned on other sites",
      },
      {
        type: "p",
        text: "AI tools trust what other sites say about you. Reviews, local directories, industry associations, podcast guest spots and articles that mention your firm all help. People don't trust companies, people trust people, and AI tools work the same way. A firm mentioned in five trusted places looks more credible than one that only talks about itself.",
      },
      {
        type: "h2",
        text: "Step 4: Keep your details consistent",
      },
      {
        type: "p",
        text: "Your firm name, address, phone number and services should match across your website, Google Business Profile, Bing Places, Apple Business Connect and directories. Mismatched details make it harder for any AI tool to be confident it has the right firm.",
      },
      {
        type: "p",
        text: "We cover the same groundwork for ChatGPT in our [ChatGPT SEO guide for accountants](/blog/chatgpt-seo-for-accountants).",
      },
      {
        type: "h2",
        text: "Step 5: Track it",
      },
      {
        type: "p",
        text: "You can test manually by asking Claude the questions your clients would ask, every month, and noting who it recommends. That gets tedious fast. Tools like [Search Atlas](nofollow:https://searchatlas.com) track how often AI tools mention and cite your firm across many prompts, which makes it much easier to see if your changes are working.",
      },
      {
        type: "cta",
        title: "Want to know if AI tools recommend your firm?",
        text: "Book a call and I'll show you how your firm shows up in Claude, ChatGPT and Google's AI answers, and what to fix first.",
        label: "Book a strategy call",
        to: "/strategy",
      },
      {
        type: "faq",
        items: [
          [
            "Does Claude use Google search results?",
            "No. Anthropic lists Brave Search as Claude's web search provider, so Brave rankings matter most.",
          ],
          [
            "Should I block ClaudeBot?",
            "Blocking ClaudeBot only affects training. Claude-SearchBot and Claude-User are the ones tied to search and live page fetches. Most firms that want to be found should allow them.",
          ],
          [
            "Is Claude SEO different from regular SEO?",
            "The basics are the same: clear pages, crawl access, reviews and mentions. The difference is checking Brave Search, and writing pages that answer local and comparison questions directly.",
          ],
        ],
      },
    ],
  },
  {
    slug: "google-ai-search-aeo-for-accountants",
    tag: "GEO (AI SEO)",
    title: "Google AI Search (AEO) for Accountants: How to Show Up in AI Overviews",
    date: "October 31, 2025",
    excerpt: "How Google's AI Overviews and AI Mode pick sources, and what accounting and tax firms can do to get cited in Google's AI answers.",
    metaTitle: "Google AI Search (AEO) for Accountants: AI Overviews Guide",
    metaDescription: "How accounting firms get cited in Google AI Overviews and AI Mode: indexing, answer-first pages, FAQs, Google Business Profile, reviews and tracking.",
    image: "/blog-google-ai-search-aeo-for-accountants.webp",
    imageAlt: "Google AI search (AEO) for accountants: how to show up in AI Overviews and AI Mode",
    summary: [
      "Google's AI Overviews and AI Mode are built on its normal ranking systems. Good SEO is still the foundation.",
      "To be cited, a page has to be indexed and eligible for a snippet. Then it has to answer the question clearly.",
      "Answer-first pages, real FAQs, a strong Google Business Profile and reviews do most of the work.",
    ],
    content: [
      {
        type: "p",
        text: "Search \"how much does a CPA charge for a business tax return\" and Google often answers before you scroll. That's an AI Overview. Google's AI Mode goes further and turns search into a conversation. Both cite websites. The question is whether one of them is yours.",
      },
      {
        type: "p",
        text: "This is what people call AEO, answer engine optimization. Now, it sounds new, but most of it is SEO done properly.",
      },
      {
        type: "h2",
        text: "How Google picks sources for AI answers",
      },
      {
        type: "p",
        text: "Google says its AI features are built on its core ranking and quality systems, so its usual SEO guidance still applies. To be shown as a supporting link, a page has to be indexed and eligible to appear in Google Search with a snippet.",
      },
      {
        type: "p",
        text: "So if your site has technical problems, thin pages or no clear answers, fix those first. There's no special AI trick that skips them.",
      },
      {
        type: "h2",
        text: "What accountants can do",
      },
      {
        type: "h3",
        text: "1. Answer the question in the first two sentences",
      },
      {
        type: "p",
        text: "AI Overviews pull short, direct answers. Put the answer first, then explain. Instead of a long intro about your firm's history, start with: \"Most CPAs charge $1,000 to $3,000 for a small business tax return, depending on complexity.\"",
      },
      {
        type: "h3",
        text: "2. Build pages around real client questions",
      },
      {
        type: "p",
        text: "Look at the \"People also ask\" box for your services, and at the questions clients ask on sales calls. Each important question deserves a clear answer on your site, either on its own page or in a section of a service page.",
      },
      {
        type: "list",
        items: [
          "\"How far back can I file unfiled tax returns?\"",
          "\"Do I need a CPA for an S corp?\"",
          "\"What happens if I don't file a T2 on time?\"",
        ],
      },
      {
        type: "h3",
        text: "3. Add a short FAQ to each service page",
      },
      {
        type: "p",
        text: "Four to six real questions, answered in two or three sentences each. Keep answers in plain text on the page, not hidden behind images or accordions that don't load. If you add FAQ structured data, make sure it matches what's visible on the page.",
      },
      {
        type: "h3",
        text: "4. Strengthen your Google Business Profile",
      },
      {
        type: "p",
        text: "For local searches, Google's AI answers lean on Business Profiles and reviews. Make sure your categories, services, hours and description are complete, and ask happy clients for reviews that mention the service they used.",
      },
      {
        type: "h3",
        text: "5. Show you're the real thing",
      },
      {
        type: "p",
        text: "Accounting is a high-trust vertical. Add author names with credentials to articles, a real About page, your license or designation where relevant, and real client results. Pages that show experience are easier for Google to trust and cite.",
      },
      {
        type: "h3",
        text: "6. Keep important information current",
      },
      {
        type: "p",
        text: "Tax content goes stale fast. Update deadlines, thresholds and IRS or CRA rules each year, and change the date when you do.",
      },
      {
        type: "h2",
        text: "How to track it",
      },
      {
        type: "p",
        text: "Google counts traffic from AI Overviews and AI Mode inside the regular Web search numbers in Search Console. It doesn't split them out, so watch for pages that gain impressions on question-style searches.",
      },
      {
        type: "p",
        text: "To see whether you're actually being cited, you need a separate tool. [Search Atlas](nofollow:https://searchatlas.com) tracks your visibility in AI answers across Google and other AI tools, so you can see which questions mention you and which mention your competitors.",
      },
      {
        type: "h2",
        text: "AEO vs. GEO",
      },
      {
        type: "p",
        text: "You'll see both terms. AEO usually means showing up in answer features like Google's AI Overviews. GEO, generative engine optimization, usually means AI chat tools like ChatGPT and Claude. The work overlaps a lot. If you want the ChatGPT side, start with our [ChatGPT SEO guide for accountants](/blog/chatgpt-seo-for-accountants).",
      },
      {
        type: "h2",
        text: "Quick checklist",
      },
      {
        type: "checklist",
        items: [
          "Key pages indexed in Google Search Console.",
          "Each service page answers the main question in its first two sentences.",
          "A real FAQ on every service page.",
          "Google Business Profile complete, with recent reviews.",
          "Author names and credentials on articles.",
          "Tax figures and deadlines updated this year.",
          "AI visibility tracked monthly.",
        ],
      },
      {
        type: "cta",
        title: "Want to see where Google's AI answers mention you?",
        text: "Book a call and I'll show you how your firm shows up in AI Overviews, ChatGPT and Claude, and the pages to fix first.",
        label: "Book a strategy call",
        to: "/strategy",
      },
      {
        type: "faq",
        items: [
          [
            "What is AEO for accountants?",
            "Answer engine optimization means structuring your site so Google's AI Overviews and AI Mode can quote and cite it. It's built on regular SEO.",
          ],
          [
            "Can I opt in to AI Overviews?",
            "There's no opt-in. If your page is indexed and eligible for a snippet, it can be used. Google does give site owners controls to limit how content appears in its AI features.",
          ],
          [
            "Do AI Overviews reduce clicks to my site?",
            "Often, for simple questions. But being the cited source still builds trust, and people who click through tend to be further along.",
          ],
        ],
      },
    ],
  },
];

/** Old article slugs that now redirect (301) to their new slug. */
export const LEGACY_SLUGS: Record<string, string> = {
  "accounting-firm-website-tools": "accounting-website-tools",
  "accounting-firm-website-conversion": "accounting-website-conversion",
  "google-business-profile-phone-calls": "gbp-phone-calls",
  "how-firms-can-attract-qualified-corporate-tax-clients": "sell-corporate-tax-services",
};

export function getBlogPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
