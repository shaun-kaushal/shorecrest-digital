import type { PersonaData } from "@/components/persona-page";

/* Page-specific copy for the Industries and Tax Services pages, so no two pages share boilerplate. */

type Copy = {
  whyIntro: string;
  why: { title: string; body: string }[];
  processIntro: string;
  steps: { title: string; body: string }[];
  call: { title: string; body: string }[];
  paths: string[];
  faq: Record<"fb" | "low" | "cam" | "know" | "long" | "promise" | "other", string>;
};

const copy: Record<string, Copy> = {
  "cpa-firms": {
    "whyIntro": "A CPA firm's best new clients are owners who compare partners carefully. We build the offer, the proof and the screening around that kind of buyer.",
    "why": [
      {
        "title": "Built For CPA Partners",
        "body": "We work only with accounting and tax firms, so we already understand advisory retainers, tiered fees and how partners really sell."
      },
      {
        "title": "Marketing Off Your Desk",
        "body": "Our team writes every ad and landing page. Partners join a kickoff call, approve the message and then take the consultations."
      },
      {
        "title": "Fit Checked Before Booking",
        "body": "Short survey questions on revenue, entity type and service need keep out the owners your firm would never take on."
      },
      {
        "title": "Cost Per Client, Not Per Click",
        "body": "Reports follow each lead from first ad to engagement letter, so you judge marketing on signed retainers."
      }
    ],
    "processIntro": "From picking the right retainer to filling partner calendars, this is how the work is laid out.",
    "steps": [
      {
        "title": "Choose The Retainers To Grow",
        "body": "Decide which business tax and advisory services deserve more clients this year."
      },
      {
        "title": "Write The Message",
        "body": "We draft ads, video scripts and pages that speak to owners comparing firms."
      },
      {
        "title": "Launch With A Fit Survey",
        "body": "Campaigns go live with questions that sort real prospects from curious browsers."
      },
      {
        "title": "Partners Take Calls",
        "body": "Screened owners book directly onto the calendar of the right partner."
      },
      {
        "title": "Review And Expand",
        "body": "We compare cost per signed retainer by channel and move budget to the winners."
      }
    ],
    "call": [
      {
        "title": "Ideal Retainer Map",
        "body": "Which owner profiles bring the most lifetime value to your partners."
      },
      {
        "title": "Offer And Channel Fit",
        "body": "Where your firm should begin: Facebook, Google or search content."
      },
      {
        "title": "Capacity Check",
        "body": "How many new consultations your partners can handle each month."
      }
    ],
    "paths": [
      "A targeted ad reaches an owner, who lands on a page and answers a short survey before booking with a partner.",
      "A search for a business tax accountant lands on a dedicated page, then a call or form.",
      "Search and AI answers send ready-to-buy owners straight to your site."
    ],
    "faq": {
      "fb": "Facebook lets you speak to owners who are not searching yet, which is where most CPA growth hides. Google captures people already shopping. We often run both once the first channel is steady.",
      "low": "Every prospect answers questions about revenue, structure and the help they need. Anyone below your minimum is tagged before a partner spends time on them.",
      "cam": "Not for every campaign. Some partners choose a short video because it builds trust fast, and we script and edit it. Written and image ads work too.",
      "know": "You get a shared dashboard showing leads, booked calls and signed retainers, along with a monthly review where we explain what moved and why.",
      "long": "Campaigns usually launch within a few weeks of kickoff. Early lead data arrives soon after, though signed retainers follow your sales cycle and how quickly partners respond.",
      "promise": "No. Anyone guaranteeing lead counts for an advisory practice is guessing. We commit to the work and the tracking, and the numbers come from your offer and follow-up.",
      "other": "Yes. The same system supports Enrolled Agents, tax preparation, resolution, planning and cross-border firms, each with its own offer and message."
    }
  },
  "cross-border-firms": {
    "whyIntro": "Cross-border clients are hard to find because they often do not know the rules apply to them. Our job is to explain the problem simply and reach them early.",
    "why": [
      {
        "title": "Understands Dual Filers",
        "body": "We focus on tax and accounting firms, so US and Canada filing, treaties and foreign reporting are not new to us."
      },
      {
        "title": "Video And Pages Handled",
        "body": "We script, edit and publish the explainer content, so your team is not learning ad tools between client files."
      },
      {
        "title": "Residency Checked Up Front",
        "body": "Survey questions ask where the person lives, earns and files, so only genuine cross-border cases reach your calendar."
      },
      {
        "title": "Results Tied To Engagements",
        "body": "Reporting connects each ad to the booked consult and the signed return, not just form fills."
      }
    ],
    "processIntro": "Here is how a cross-border campaign moves from a good explainer idea to booked consultations.",
    "steps": [
      {
        "title": "Pick The Situations To Target",
        "body": "Select the cases you handle best, such as expats, US citizens abroad or cross-border earners."
      },
      {
        "title": "Produce The Explainers",
        "body": "We prepare short videos and pages that explain the filing duty in plain language."
      },
      {
        "title": "Launch With Residency Questions",
        "body": "Ads go live with a form that captures residency and income sources."
      },
      {
        "title": "Book Matched Consults",
        "body": "Prospects who fit your specialties land on the right calendar."
      },
      {
        "title": "Refine By Country And Case",
        "body": "We compare results by country pair and situation, then focus spend where it pays."
      }
    ],
    "call": [
      {
        "title": "Case Type Priorities",
        "body": "Which cross-border situations suit your team and pay best."
      },
      {
        "title": "Country Pair Plan",
        "body": "Which regions and audiences to reach first."
      },
      {
        "title": "Explainer Content Ideas",
        "body": "Video and page topics that earn attention from dual filers."
      }
    ],
    "paths": [
      "A video explainer leads to a page with a clear offer, then a screened consultation.",
      "A search for cross-border filing help lands on a dedicated page, then a call or form.",
      "Guides and AI answers about dual filing send informed prospects to you."
    ],
    "faq": {
      "fb": "Many cross-border earners never search for help because nobody told them they owe a filing. Facebook reaches them with education first. Google handles the ones who already know and are searching.",
      "low": "A short form asks for residency, citizenship and income sources. Answers that do not match your services are flagged, so calls go to people with a real cross-border filing need.",
      "cam": "No. Video works well for this topic since the rules confuse people, but we can use animated explainers, written guides or a team member voice-over.",
      "know": "You see leads by country pair, booked consultations and signed clients in one report, reviewed with you monthly.",
      "long": "Plan for a few weeks to build the explainers and pages, then launch. Cross-border decisions are not rushed, so expect a longer nurture window than urgent notice work.",
      "promise": "No. Cross-border demand varies by season and region, so a fixed guarantee would be misleading. We guarantee the build, the screening and honest reporting.",
      "other": "Yes. We also serve CPA firms, Enrolled Agents, preparers, resolution and planning firms, and we adapt the messaging for each."
    }
  },
  "enrolled-agents": {
    "whyIntro": "Enrolled Agents are trusted with IRS matters, but many still rely on word of mouth. We give your practice a second source of clients.",
    "why": [
      {
        "title": "Knows The EA Practice",
        "body": "We understand IRS representation rights, so the ads explain what an EA can do that other preparers cannot."
      },
      {
        "title": "No Learning Curve For You",
        "body": "We build the campaigns, pages and scripts. You focus on clients and on the calls we deliver."
      },
      {
        "title": "Serious Inquiries Only",
        "body": "Short qualifying questions separate people with real IRS issues from anyone only comparing prices."
      },
      {
        "title": "Know What Each Client Cost",
        "body": "Reports show spend per consultation and per signed client, so a solo practice can budget with confidence."
      }
    ],
    "processIntro": "A solo or small EA practice can run this without hiring staff. The path looks like this.",
    "steps": [
      {
        "title": "Decide Your Core Services",
        "body": "Choose the representation and preparation work you want more of."
      },
      {
        "title": "Draft Credentials-First Ads",
        "body": "We write messages that highlight what Enrolled Agent status allows."
      },
      {
        "title": "Launch With A Short Survey",
        "body": "Questions on the issue and urgency sort serious inquiries from casual ones."
      },
      {
        "title": "Return Calls Quickly",
        "body": "Leads arrive with details so your first call starts with substance."
      },
      {
        "title": "Adjust By Service",
        "body": "We watch which services produce signed clients and shift spend to them."
      }
    ],
    "call": [
      {
        "title": "Service Priorities",
        "body": "Which EA services deserve the next client campaign."
      },
      {
        "title": "Credential Positioning",
        "body": "How to present your status so it builds trust at once."
      },
      {
        "title": "Budget Sizing",
        "body": "A starting spend that suits a smaller practice."
      }
    ],
    "paths": [
      "A direct ad leads to a page or instant form, then a screened consultation.",
      "A search for IRS representation lands on a dedicated page, then a call or form.",
      "Credential-led pages and AI answers send ready-to-buy clients your way."
    ],
    "faq": {
      "fb": "People who owe back taxes or fear an IRS letter often avoid searching for help. Facebook reaches them before the stress peaks. Google then picks up those actively looking for an EA.",
      "low": "Prospects answer a few questions about the tax issue and timing. Those who only want the cheapest return are filtered away from your calendar.",
      "cam": "Not unless you prefer it. Many EAs start with written ads and simple graphics, then add a short video once they are comfortable.",
      "know": "A simple report lists leads, calls booked and clients signed, alongside what each cost. We walk through it with you every month.",
      "long": "Launch usually takes a few weeks. Calls can begin soon after, and signed clients depend on how quickly you respond and how urgent the problems are.",
      "promise": "No. We will not promise a fixed number, because results depend on your offer and market. We do promise clear tracking and steady improvement.",
      "other": "Yes. We also help CPA firms, preparation firms, resolution firms, planners and cross-border practices."
    }
  },
  "tax-planning-firms": {
    "whyIntro": "Tax planning is a hard sell because the client has to see a problem they have not felt yet. Our campaigns make the overpayment visible.",
    "why": [
      {
        "title": "Planning Specialists",
        "body": "We market for tax firms only, so we know how proactive planning differs from compliance and how to explain it."
      },
      {
        "title": "Content Built For You",
        "body": "We write the savings explainers, scripts and pages so owners understand the gap before the first call."
      },
      {
        "title": "Revenue Level Screening",
        "body": "Questions about income, entity and goals confirm the owner has enough to plan around."
      },
      {
        "title": "Value Tracked To Retainer",
        "body": "Reports follow each lead through the strategy meeting to the signed planning engagement."
      }
    ],
    "processIntro": "A planning campaign has to educate before it sells. This sequence does both.",
    "steps": [
      {
        "title": "Define The Planning Offer",
        "body": "Package your strategy work into a clear review owners can say yes to."
      },
      {
        "title": "Show The Overpayment",
        "body": "We create ads and short videos that illustrate where owners lose money to tax."
      },
      {
        "title": "Screen By Income",
        "body": "Forms capture revenue and structure before a strategy call is booked."
      },
      {
        "title": "Run The Strategy Session",
        "body": "Owners arrive understanding the problem and open to a paid plan."
      },
      {
        "title": "Measure Retainer Value",
        "body": "We compare cost per strategy call with revenue per planning client."
      }
    ],
    "call": [
      {
        "title": "Planning Offer Design",
        "body": "How to package a review that is easy to buy."
      },
      {
        "title": "Owner Profile",
        "body": "The income range and entity type that suit your service."
      },
      {
        "title": "Education Plan",
        "body": "Which ideas should be explained before the first call."
      }
    ],
    "paths": [
      "A savings video leads to a page with a clear offer, then a screened strategy call.",
      "A search for tax reduction help lands on a dedicated page, then a call or form.",
      "Planning guides and AI answers send informed owners to your firm."
    ],
    "faq": {
      "fb": "Most owners are not searching for planning because they do not know they overpay. Facebook lets you show them first. Google then serves those who search for tax reduction.",
      "low": "We ask about revenue, entity type and goals before booking. Owners too small for planning are guided to other options instead of your calendar.",
      "cam": "Short video is the strongest format here, but it is not required. We can script it for you or use animated and written alternatives.",
      "know": "A single report shows cost per strategy call and revenue per planning client, so you can see whether the education is paying off.",
      "long": "Allow a few weeks for content and launch. Planning decisions take time, so expect people to watch, think and book over a longer window.",
      "promise": "No. We never promise lead counts for planning work, since owner readiness varies. We promise strong content, strict screening and honest numbers.",
      "other": "Yes. The same approach supports CPA firms, EAs, preparers, resolution firms and cross-border practices."
    }
  },
  "tax-preparation-firms": {
    "whyIntro": "A preparation firm lives on volume and repeat clients. We help you fill the quiet months and keep clients from leaving after filing.",
    "why": [
      {
        "title": "Preparation Firm Focus",
        "body": "We only market for tax and accounting firms, so we know your calendar, your peaks and your price points."
      },
      {
        "title": "Campaigns Without The Work",
        "body": "We build the ads, pages and reminders. Your staff keeps preparing returns during the rush."
      },
      {
        "title": "Worth-Their-Time Clients",
        "body": "Survey questions about return type and income steer you toward clients who suit your pricing."
      },
      {
        "title": "Season By Season Reporting",
        "body": "You see results month by month, so slow periods and busy ones are planned for."
      }
    ],
    "processIntro": "Seasonal firms need a plan that works around the filing calendar. Here is the order we follow.",
    "steps": [
      {
        "title": "Map Your Calendar",
        "body": "Mark peak weeks, slow months and capacity so spend matches demand."
      },
      {
        "title": "Build Seasonal Offers",
        "body": "We create offers for filing season and others for the quiet months."
      },
      {
        "title": "Launch And Screen",
        "body": "Campaigns go live with questions on return type and complexity."
      },
      {
        "title": "Fill Appointments",
        "body": "Booked slots appear across your open weeks, not just the final deadline."
      },
      {
        "title": "Keep Them Year-Round",
        "body": "We add follow-up that turns one return into ongoing work."
      }
    ],
    "call": [
      {
        "title": "Seasonal Calendar Review",
        "body": "Where your firm has open capacity worth filling."
      },
      {
        "title": "Client Mix Goals",
        "body": "Which return types you want more of."
      },
      {
        "title": "Retention Ideas",
        "body": "How to turn single filers into recurring clients."
      }
    ],
    "paths": [
      "A seasonal ad leads to a booking page, then a screened appointment.",
      "A local search for a tax preparer lands on a dedicated page, then a call or form.",
      "Local listings and AI search send nearby ready-to-buy clients to you."
    ],
    "faq": {
      "fb": "Facebook reaches households and owners well before they start shopping, which helps fill the months outside filing season. Google captures people already looking near the deadline.",
      "low": "Questions about return type, income and timing screen out one-time bargain hunters, so appointments go to clients who fit your pricing.",
      "cam": "No. Photos, graphics and written copy work well for preparation. A short team video is optional and often builds trust.",
      "know": "We share a report showing leads, appointments and completed engagements by month, then compare it with last season.",
      "long": "Launch takes a few weeks. Because demand moves with the calendar, we plan the start so ads are live before your next busy stretch.",
      "promise": "No. A fixed number cannot account for local competition and timing. We commit to disciplined campaigns and clear reporting.",
      "other": "Yes. We also work with CPA firms, EAs, resolution, planning and cross-border practices."
    }
  },
  "tax-resolution-firms": {
    "whyIntro": "Resolution clients are scared and moving fast. They respond to clear reassurance and quick contact, so speed and compliance both matter.",
    "why": [
      {
        "title": "Resolution Experience",
        "body": "We market for tax and accounting firms and understand the fear that drives a notice-driven inquiry."
      },
      {
        "title": "Compliant Copy Written For You",
        "body": "We draft ad language that fits platform rules, so campaigns are less likely to be rejected."
      },
      {
        "title": "Triage Before The Call",
        "body": "Forms capture the notice type and amount owed so your team calls the strongest cases first."
      },
      {
        "title": "Tracked To Retained Case",
        "body": "You see cost per call and per retained case, not clicks that never convert."
      }
    ],
    "processIntro": "Urgent clients cannot wait, so this process is built for quick response and clean compliance.",
    "steps": [
      {
        "title": "Select Cases To Pursue",
        "body": "Choose the notice types and balance ranges your team handles best."
      },
      {
        "title": "Draft Compliant Ads",
        "body": "We write messages that reassure without making claims platforms reject."
      },
      {
        "title": "Launch With Triage Questions",
        "body": "Forms capture the notice and urgency before anyone calls."
      },
      {
        "title": "Call Within Minutes",
        "body": "Alerts help your team reach the person while the problem is top of mind."
      },
      {
        "title": "Optimize By Case Type",
        "body": "We review retained cases by source and increase what produces them."
      }
    ],
    "call": [
      {
        "title": "Case Mix Review",
        "body": "Which notice types and balances you want most."
      },
      {
        "title": "Compliance Check",
        "body": "How to word ads so campaigns stay live."
      },
      {
        "title": "Response Workflow",
        "body": "How fast your team should reach each new lead."
      }
    ],
    "paths": [
      "A direct ad leads to an instant form, then a fast, screened call.",
      "A search for help with an IRS notice lands on a dedicated page, then a call or form.",
      "Notice guides and AI answers send worried prospects to your site."
    ],
    "faq": {
      "fb": "Many people with a notice avoid searching because they are frightened. Facebook meets them with calm, clear messaging. Google then captures those who go looking for a resolution firm.",
      "low": "Intake questions ask about the notice, the amount and the timeline. Price shoppers and incomplete leads are marked, so your team calls the likeliest cases first.",
      "cam": "No. Many resolution ads perform well with text and simple visuals. A video from a team member can help but is optional.",
      "know": "Reports show leads, calls reached and retained cases with cost per retained case, and we review them with you monthly.",
      "long": "Launch typically takes a couple of weeks, since the offer is simple. Urgent prospects convert quickly, so you learn fast what is working.",
      "promise": "No. We will not guarantee lead or case counts, because tax debt demand varies and ad rules change. We do promise careful tracking.",
      "other": "Yes. We also support CPA firms, EAs, preparation, planning and cross-border practices."
    }
  },
  "cra-irs-audit": {
    "whyIntro": "Audit work arrives in a rush. Owners need a calm, credible professional the day a letter shows up, so we position your firm for that moment.",
    "why": [
      {
        "title": "Audit Work Understood",
        "body": "We market for tax firms only and know the difference between an HST review, a payroll audit and an IRS exam."
      },
      {
        "title": "Letters, Pages And Ads Built",
        "body": "We write the review-specific ads and pages. Your team handles the letters and the clients."
      },
      {
        "title": "Scope Confirmed Early",
        "body": "Intake asks which agency wrote, what type of review it is and the deadline, so your call starts informed."
      },
      {
        "title": "Engagements Counted",
        "body": "You see how many calls became signed audit engagements and what each cost."
      }
    ],
    "processIntro": "Audit leads are time-sensitive, so every step here is designed around a fast, informed first call.",
    "steps": [
      {
        "title": "Pick The Reviews You Handle",
        "body": "List the audit types your team defends, from HST to payroll to IRS exams."
      },
      {
        "title": "Write Calm, Specific Ads",
        "body": "We create messages for each review type that explain what happens next."
      },
      {
        "title": "Launch With Letter Details",
        "body": "Forms capture the agency, the review type and the response deadline."
      },
      {
        "title": "Respond The Same Day",
        "body": "Your team sees the details first and calls with a clear plan."
      },
      {
        "title": "Track Engagements By Review Type",
        "body": "We learn which audits pay best and push more budget there."
      }
    ],
    "call": [
      {
        "title": "Review Types To Target",
        "body": "Which audit situations suit your team and fee model."
      },
      {
        "title": "Urgency Workflow",
        "body": "How to answer letters with deadlines fast."
      },
      {
        "title": "Country Split",
        "body": "Where to focus between CRA and IRS work."
      }
    ],
    "paths": [
      "An ad naming the review type leads to a page or form, then a screened consultation.",
      "A search for audit help lands on a dedicated page, then a call or form.",
      "Review-specific guides and AI answers send informed prospects to you."
    ],
    "faq": {
      "fb": "Most owners do not search until a letter arrives. Facebook lets you educate them about reviews beforehand, and Google catches anyone who panics and starts looking after the letter lands.",
      "low": "Prospects tell us which agency contacted them, the review type and the deadline. Unrelated requests are filtered, so calls concern work you actually do.",
      "cam": "No. Audit pages convert well on clear writing and reassurance. A short explainer from your team is a bonus, not a requirement.",
      "know": "You get leads, calls and signed audit engagements in one report, with cost per engagement, reviewed with you monthly.",
      "long": "Pages and ads usually take a few weeks to build and launch. Audit inquiries are urgent, so early calls can come soon after going live.",
      "promise": "No. Audit demand is unpredictable, and promising numbers would be dishonest. We promise careful setup and transparent tracking.",
      "other": "Yes. We also work with CPA firms, EAs, preparers, resolution, planning and cross-border practices."
    }
  },
  "rd-tax-credits": {
    "whyIntro": "Many eligible companies never claim R&D credits because they assume the work does not count. We help you reach them and explain the value.",
    "why": [
      {
        "title": "Credit Work Specialists",
        "body": "We only serve tax and accounting firms, so SR&ED and the US R&D credit are familiar terms, not a stretch."
      },
      {
        "title": "Education Content Provided",
        "body": "We write the explainers that show founders what qualifies, so you do not spend hours on the basics."
      },
      {
        "title": "Eligibility Screened First",
        "body": "Questions about team, projects and spend filter out companies that would not qualify."
      },
      {
        "title": "Claim Value Tracked",
        "body": "Reports follow leads through to signed credit engagements and estimated claim value."
      }
    ],
    "processIntro": "R&D clients need education before a conversation. This order puts that education first.",
    "steps": [
      {
        "title": "Choose Your Ideal Claimants",
        "body": "Decide which industries and company sizes you serve best."
      },
      {
        "title": "Explain What Qualifies",
        "body": "We create short pieces that show everyday work that can count."
      },
      {
        "title": "Launch With Eligibility Questions",
        "body": "Forms confirm development activity and approximate spend."
      },
      {
        "title": "Book Claim Reviews",
        "body": "Qualified founders get a call about their likely claim."
      },
      {
        "title": "Measure By Claim Size",
        "body": "We compare cost per call with the size of the credits you win."
      }
    ],
    "call": [
      {
        "title": "Ideal Claimant Profile",
        "body": "Which industries and teams are worth pursuing."
      },
      {
        "title": "Qualification Questions",
        "body": "How to confirm eligibility before the first call."
      },
      {
        "title": "Education Angles",
        "body": "Examples of work that makes founders say it might qualify."
      }
    ],
    "paths": [
      "An explainer video leads to a page with a clear offer, then a screened claim review.",
      "A search for R&D credit help lands on a dedicated page, then a call or form.",
      "Eligibility guides and AI answers send informed founders to your site."
    ],
    "faq": {
      "fb": "Most founders do not search for R&D credits because they do not know they exist for them. Facebook introduces the idea. Google reaches the ones who already know the term.",
      "low": "Prospects describe their product work, headcount and spend. Companies without real development activity are flagged before they use your time.",
      "cam": "No. Illustrated explainers and written examples work well for this topic. Video helps but we can build the campaign without it.",
      "know": "A monthly report shows leads, claim reviews and signed engagements, including the estimated credit value tied to each source.",
      "long": "Allow a few weeks to prepare explainers and pages. Claims often involve several stakeholders, so booked calls may precede signed work by a while.",
      "promise": "No. Eligible companies vary widely by market, so we do not promise counts. We promise sound education, screening and tracking.",
      "other": "Yes. We also serve CPA firms, EAs, preparers, resolution, planning and cross-border firms."
    }
  },
  "real-estate-tax": {
    "whyIntro": "Investors want an accountant who understands property, not a generalist. We make your specialism obvious and put it in front of the right owners.",
    "why": [
      {
        "title": "Property Tax Know-How",
        "body": "We work only with tax firms and understand rentals, flips and developments, which keeps your messaging credible."
      },
      {
        "title": "Pages And Ads Prepared",
        "body": "We handle creative for each investor type while your team handles returns and planning."
      },
      {
        "title": "Portfolio Checked Up Front",
        "body": "Forms ask about property count, structure and goals so calls focus on investors who need your help."
      },
      {
        "title": "Return Per Investor Visible",
        "body": "Reports connect each lead to the engagement and the ongoing work that follows."
      }
    ],
    "processIntro": "Investors usually come back for more than one service, so the plan aims at long relationships.",
    "steps": [
      {
        "title": "Pick Your Investor Types",
        "body": "Choose landlords, flippers, developers or short-term hosts."
      },
      {
        "title": "Write To Each Investor",
        "body": "We produce messages for the specific tax issues each type faces."
      },
      {
        "title": "Launch With Portfolio Questions",
        "body": "Forms capture property count, entity setup and location."
      },
      {
        "title": "Win The First Engagement",
        "body": "Qualified investors book a call about structure and filing."
      },
      {
        "title": "Grow The Relationship",
        "body": "We track repeat work as portfolios and fees grow."
      }
    ],
    "call": [
      {
        "title": "Investor Segments",
        "body": "Which property owners suit your firm best."
      },
      {
        "title": "Structure Talking Points",
        "body": "How to show you understand holding companies and rentals."
      },
      {
        "title": "Repeat Revenue Plan",
        "body": "How the first filing turns into annual work."
      }
    ],
    "paths": [
      "An investor-focused ad leads to a page or instant form, then a screened consultation.",
      "A search for a real estate accountant lands on a dedicated page, then a call or form.",
      "Property tax pages and AI answers send informed investors to your site."
    ],
    "faq": {
      "fb": "Investors scroll Facebook and Instagram in groups and communities, long before they pick an accountant. Google works best once they search for rental or property tax help.",
      "low": "Prospects share property count, structure and goals. Owners with a single basic rental are handled differently from active investors.",
      "cam": "No. Property images, simple graphics and written copy do the job. Video from your team is useful but not required.",
      "know": "You see leads, consultations and signed investors in one view, with cost per investor client, discussed each month.",
      "long": "Expect a few weeks to build and launch. Investors often decide around purchase and filing moments, so activity can vary by season.",
      "promise": "No. Real estate markets swing, so any fixed promise would mislead you. We guarantee the build, the screening and honest reports.",
      "other": "Yes. We also help CPA firms, EAs, preparation, resolution, planning and cross-border practices."
    }
  },
  "backfile-taxes": {
    "whyIntro": "People behind on filings feel shame and delay. The right message removes judgment and makes the first step small.",
    "why": [
      {
        "title": "Catch-Up Filing Focus",
        "body": "We market for tax firms only and know how to frame overdue returns as a fixable problem, not a failure."
      },
      {
        "title": "Copy That Lowers Fear",
        "body": "We write messages that answer the worry about penalties and reporting before the person has to ask."
      },
      {
        "title": "Years Behind Captured",
        "body": "Forms record how many years are missing and which agency is involved, so you can scope the work."
      },
      {
        "title": "Cost Per Filing Client",
        "body": "Reports show what each caught-up client cost, and how many stay for ongoing work."
      }
    ],
    "processIntro": "Backfile clients need reassurance first and logistics second. This process follows that order.",
    "steps": [
      {
        "title": "Define Your Catch-Up Offer",
        "body": "Set a clear package with staged or flat pricing for missing years."
      },
      {
        "title": "Write Without Judgment",
        "body": "We draft ads that welcome people who have fallen behind."
      },
      {
        "title": "Launch With Year Counts",
        "body": "Forms ask how many years are outstanding and whether notices arrived."
      },
      {
        "title": "Call Within The Hour",
        "body": "Fast contact keeps anxious prospects from drifting away."
      },
      {
        "title": "Convert To Ongoing Work",
        "body": "We track how many catch-up clients stay for yearly filing."
      }
    ],
    "call": [
      {
        "title": "Offer And Pricing",
        "body": "How to package missing-year returns clearly."
      },
      {
        "title": "Messaging Without Shame",
        "body": "Words that make people feel safe to reach out."
      },
      {
        "title": "Follow-Up Rhythm",
        "body": "How quickly each lead should hear from you."
      }
    ],
    "paths": [
      "A reassuring ad leads to a short form or page, then a quick, screened call.",
      "A search for help filing late returns lands on a dedicated page, then a call or form.",
      "Late-filing guides and AI answers send informed prospects to your site."
    ],
    "faq": {
      "fb": "People behind on returns usually avoid searching, because it feels uncomfortable. Facebook reaches them gently and early. Google then serves those who finally decide to look.",
      "low": "We ask how many years are missing and whether the agency has written. Vague or off-topic leads are separated from real filing cases.",
      "cam": "No. Plain, empathetic written ads often outperform polished video here. Video is an option if a team member wants to be the face.",
      "know": "Reports show leads, calls and signed catch-up clients with cost for each, reviewed with you every month.",
      "long": "Backfile offers are simple, so campaigns often launch within a few weeks. Anxious prospects act quickly once reassured.",
      "promise": "No. Counts depend on your area and how fast you reply, so we avoid fixed promises. We guarantee honest tracking and careful setup.",
      "other": "Yes. We also support CPA firms, EAs, preparers, resolution, planning and cross-border practices."
    }
  },
  "corporate-tax": {
    "whyIntro": "Corporate clients stay for years and pay for ongoing work. The goal is to reach owners who are ready to move from a basic filer to a real advisor.",
    "why": [
      {
        "title": "Corporate Work Specialists",
        "body": "We serve only tax and accounting firms, so T2, 1120 and owner-compensation questions are ordinary topics."
      },
      {
        "title": "Messaging Prepared",
        "body": "We create ads and pages for incorporated owners, so your team can concentrate on filings and advice."
      },
      {
        "title": "Revenue And Entity Screened",
        "body": "Forms capture revenue, structure and current accountant status before a partner books time."
      },
      {
        "title": "Retention Tracked",
        "body": "Reports follow clients beyond the first filing, so you can see lifetime value by source."
      }
    ],
    "processIntro": "Corporate clients usually take longer to decide, so the process builds trust before it asks for a call.",
    "steps": [
      {
        "title": "Pick The Entities You Want",
        "body": "Choose the sizes and industries of corporations you prefer."
      },
      {
        "title": "Show You Understand Owners",
        "body": "We write ads around salary versus dividends, deadlines and tax savings."
      },
      {
        "title": "Launch With Entity Questions",
        "body": "Forms confirm incorporation, revenue band and current provider."
      },
      {
        "title": "Meet Ready Owners",
        "body": "Prospects book a consult prepared to discuss a switch."
      },
      {
        "title": "Track Lifetime Value",
        "body": "We compare cost per consultation with recurring fees over time."
      }
    ],
    "call": [
      {
        "title": "Target Corporation Profile",
        "body": "Which incorporated owners suit your fees."
      },
      {
        "title": "Switching Story",
        "body": "How to persuade owners to leave a current accountant."
      },
      {
        "title": "Lifetime Value Model",
        "body": "How to judge marketing against multi-year revenue."
      }
    ],
    "paths": [
      "An owner-focused ad leads to a page or instant form, then a screened consultation.",
      "A search for a corporate accountant lands on a dedicated page, then a call or form.",
      "Corporate tax pages and AI answers send informed owners to your firm."
    ],
    "faq": {
      "fb": "Owners with a corporation often have an accountant already, so they do not search. Facebook lets you reach them with a better offer. Google serves those actively seeking a switch.",
      "low": "Prospects confirm incorporation, revenue range and current setup. Anyone outside your minimums is routed away from partner calendars.",
      "cam": "No. Written ads and clean visuals suit corporate audiences well. A short partner video can help but is optional.",
      "know": "You see leads, consultations and new corporate clients in one report with cost per client and recurring revenue added over time.",
      "long": "Plan on a few weeks to build and launch. Owners compare options before switching, so signed work may trail the first calls.",
      "promise": "No. Corporate decisions vary too much for a fixed promise. We guarantee strong setup, firm screening and clear numbers.",
      "other": "Yes. We also work with CPA firms, EAs, preparers, resolution, planning and cross-border practices."
    }
  }
};

const faqKind: [RegExp, keyof Copy["faq"]][] = [
  [/^Why start with Facebook/i, "fb"],
  [/on camera|produce video/i, "cam"],
  [/know it.s working/i, "know"],
  [/how long until|how fast can campaigns/i, "long"],
  [/promise a number/i, "promise"],
  [/other types of firms/i, "other"],
  [/low-quality|price.?shopper|good leads|a fit\?|qualify/i, "low"],
];

export function copyFor(key: string) {
  return copy[key];
}

export function answerFor(key: string, question: string, original: string) {
  const c = copy[key];
  const hit = faqKind.find(([re]) => re.test(question));
  return c && hit ? c.faq[hit[1]] : original;
}

export function callTextFor(key: string, original: string) {
  const c = copy[key];
  if (!c) return original;
  const [a, b, d] = c.call.map((x) => x.title.toLowerCase());
  return `On a free strategy call we will cover your ${a}, ${b} and ${d}, then sketch a realistic first 90 days.`;
}

/** Whole sentences of each real testimonial, so pages do not all repeat the same quote. */
const quoteSentences: Record<string, number[]> = {
  "enrolled-agents": [0, 1],
  "tax-resolution-firms": [2, 3],
  "backfile-taxes": [1],
  "corporate-tax": [0],
  "rd-tax-credits": [3],
  "tax-planning-firms": [0, 1],
  "tax-preparation-firms": [1],
  "cra-irs-audit": [0],
  "real-estate-tax": [0],
};

function excerpt(quote: string, key: string) {
  const idx = quoteSentences[key];
  if (!idx) return quote;
  const parts = quote.split(/(?<=[.!?])\s+/);
  return idx.map((i) => parts[i]).filter(Boolean).join(" ") || quote;
}

/** Swap the shared template text on a page for its own copy. */
export function withCopy(base: PersonaData, key: string): PersonaData {
  const c = copy[key];
  if (!c) return base;
  return {
    ...base,
    why: { intro: c.whyIntro, items: c.why },
    testimonial: { ...base.testimonial, quote: excerpt(base.testimonial.quote, key) },
    processIntro: c.processIntro,
    callText: callTextFor(key, base.callText),
    steps: c.steps.map((s, i) => ({ when: `Step ${i + 1}`, ...s })),
    callIncludes: c.call,
    channels: {
      ...base.channels,
      items: base.channels.items.map((it, i) => ({ ...it, path: c.paths[i] ?? it.path })),
    },
    faqs: base.faqs.map(([q, a]) => {
      const hit = faqKind.find(([re]) => re.test(q));
      return [q, hit ? c.faq[hit[1]] : a] as [string, string];
    }),
  };
}
