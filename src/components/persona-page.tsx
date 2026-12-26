import type { ReactNode } from "react";
import { BadgeCheck, ChartLine, Target, Users } from "lucide-react";
import {
  BookCall,
  Faq,
  FloatingPill,
  Problems,
  Process,
  ServiceHero,
  Solutions,
  WhyChannel,
  WhyShorecrest,
  type HeroImage,
  type Solution,
  type Step,
  type Testimonial,
} from "@/components/service-landing";
import { IndustryLeadCard, type IndustryLead } from "@/components/industry-hero-visual";

/* One template for every "Industries" page. Each page passes its own copy. */

export type PersonaHero =
  | { kind: "photo"; image: HeroImage }
  | { kind: "stat"; firm: string; stat: string; statLabel: string; detail: string }
  | { kind: "steps"; title: string; steps: string[] }
  | { kind: "lead"; lead: IndustryLead };

export type PersonaData = {
  eyebrow: string;
  title: string;
  lede: string;
  badges: string[];
  hero: PersonaHero;
  whyFacebook: {
    title: string;
    intro: string;
    reasons: { title: string; body: string }[];
    ad: { firm: string; copy: string; headline: string; sub: string; offer: string };
  };
  problems: {
    title: string;
    intro: string;
    items: { title: string; body: string }[];
    callout: string;
  };
  channels: { title: string; intro: string; items: Solution[] };
  steps: Step[];
  whyTitle: string;
  testimonial: Testimonial;
  callTitle: string;
  callText: string;
  callCard: string;
  faqTitle: string;
  faqs: [string, string][];
  /** Optional per-page copy that replaces the shared defaults below. */
  why?: { intro: string; items: { title: string; body: string }[] };
  processIntro?: string;
  callIncludes?: { title: string; body: string }[];
};

const whyUs = [
  {
    icon: Target,
    title: "Accounting Firm Specialists",
    body: "We only work with accounting, bookkeeping and tax firms, so we know which offers make clients act.",
  },
  {
    icon: Users,
    title: "Done For You",
    body: "We write the ads, scripts, landing pages and follow-up. Your time goes into a kickoff call and the consultations.",
  },
  {
    icon: BadgeCheck,
    title: "Every Lead Screened",
    body: "Survey questions and fast follow-up filter out price shoppers and fake numbers before they reach your calendar.",
  },
  {
    icon: ChartLine,
    title: "Tracked To The Client",
    body: "From ad click to signed engagement, you always know your cost per consultation and per client.",
  },
];

const callIncludes = [
  {
    icon: Users,
    title: "Ideal Client Map",
    body: "Who your best clients are and where to reach them.",
  },
  {
    icon: Target,
    title: "Offer Strategy",
    body: "The offer that would get their attention, matched to how urgent the problem feels.",
  },
  {
    icon: BadgeCheck,
    title: "Lead Screening Plan",
    body: "How we’d keep your time for real fits only.",
  },
];

function HeroCard({ hero }: { hero: Exclude<PersonaHero, { kind: "photo" }> }) {
  if (hero.kind === "lead") return <IndustryLeadCard lead={hero.lead} />;
  return (
    <figure className="relative mx-auto w-full max-w-[440px]">
      <div className="rounded-[14px] border border-white/10 bg-navy p-8 shadow-[10px_10px_0_0_var(--color-gold)] sm:p-10">
        {hero.kind === "stat" ? (
          <>
            <p className="text-xs font-bold tracking-[0.14em] text-gold">
              CLIENT RESULT
            </p>
            <p className="mt-6 font-display text-[72px] leading-none font-bold text-foreground [font-variant-numeric:lining-nums]">
              {hero.stat}
            </p>
            <p className="mt-3 text-lg font-semibold text-foreground/85">
              {hero.statLabel}
            </p>
            <span className="mt-6 block h-[2px] w-10 bg-gold" />
            <p className="mt-5 font-display text-xl text-foreground">
              {hero.firm}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{hero.detail}</p>
          </>
        ) : (
          <>
            <p className="text-xs font-bold tracking-[0.14em] text-gold">
              {hero.title.toUpperCase()}
            </p>
            <ol className="mt-6 space-y-4">
              {hero.steps.map((s, i) => (
                <li key={s} className="flex items-center gap-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold/60 font-display text-sm font-bold text-gold [font-variant-numeric:lining-nums]">
                    {i + 1}
                  </span>
                  <span className="text-base font-semibold text-foreground/90">
                    {s}
                  </span>
                </li>
              ))}
            </ol>
          </>
        )}
      </div>
    </figure>
  );
}

/** A feed ad drawn in the brand colours, written for this page's audience. */
function AdMockup({ ad }: { ad: PersonaData["whyFacebook"]["ad"] }) {
  const initials = ad.firm
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
  return (
    <div className="relative mx-auto w-full max-w-[400px]" aria-hidden="true">
      <div className="overflow-hidden rounded-[12px] border border-cream-foreground/10 bg-white shadow-[8px_8px_0_0_var(--color-navy-deep)]">
        <div className="flex items-center gap-3 px-4 pt-4">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-navy-deep font-display text-sm font-bold text-gold">
            {initials}
          </span>
          <div className="leading-tight">
            <p className="text-sm font-bold">{ad.firm}</p>
            <p className="text-xs text-cream-foreground/55">Sponsored</p>
          </div>
        </div>
        <p className="px-4 pt-3 pb-3 text-[14px] leading-relaxed">{ad.copy}</p>
        <div className="hero-bg relative grid aspect-[1.25] place-items-center px-8 text-center">
          <div>
            <p className="font-display text-[28px] leading-tight text-foreground">
              {ad.headline}
            </p>
            <p className="mt-3 text-sm text-foreground/75">{ad.sub}</p>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 bg-[#f1ede4] px-4 py-3">
          <p className="text-sm font-bold">{ad.offer}</p>
          <span className="rounded-[4px] bg-navy-deep px-3 py-2 text-xs font-bold text-foreground">
            Learn more
          </span>
        </div>
      </div>
      <FloatingPill icon={BadgeCheck} className="-bottom-5 -left-3 sm:-left-8">
        Lead screened before it reaches you
      </FloatingPill>
    </div>
  );
}

export function PersonaPage({ data }: { data: PersonaData }): ReactNode {
  const { hero } = data;
  return (
    <main>
      <ServiceHero
        eyebrow={data.eyebrow}
        title={data.title}
        lede={data.lede}
        badges={data.badges}
        image={hero.kind === "photo" ? hero.image : undefined}
        visual={hero.kind === "photo" ? undefined : <HeroCard hero={hero} />}
      />
      <WhyChannel
        title={data.whyFacebook.title}
        intro={data.whyFacebook.intro}
        reasons={data.whyFacebook.reasons}
        visual={<AdMockup ad={data.whyFacebook.ad} />}
      />
      <Problems
        title={data.problems.title}
        intro={data.problems.intro}
        items={data.problems.items}
        callout={data.problems.callout}
      />
      <Solutions
        title={data.channels.title}
        intro={data.channels.intro}
        items={data.channels.items}
      />
      <Process
        intro={
          data.processIntro ??
          "Done for you, from the first offer idea to booked consultations. Here’s how it comes together."
        }
        steps={data.steps}
      />
      <WhyShorecrest
        title={data.whyTitle}
        intro={
          data.why?.intro ??
          "We don’t just run ads. We build the offer, the creative, the screening and the follow-up so the right clients end up on your calendar."
        }
        items={
          data.why
            ? data.why.items.map((w, i) => ({ icon: whyUs[i % whyUs.length].icon, ...w }))
            : whyUs
        }
        testimonial={data.testimonial}
      />
      <BookCall
        title={data.callTitle}
        text={data.callText}
        includes={
          data.callIncludes
            ? data.callIncludes.map((w, i) => ({ icon: callIncludes[i % callIncludes.length].icon, ...w }))
            : callIncludes
        }
        cardTitle={data.callCard}
      />
      <Faq title={data.faqTitle} faqs={data.faqs} />
    </main>
  );
}

export const defaultSteps: Step[] = [
  { when: "Step 1", title: "Pick The Clients You Want", body: "Choose the services and clients worth going after." },
  { when: "Step 2", title: "We Build The Creative", body: "Ads, scripts and landing pages written and produced for you." },
  { when: "Step 3", title: "Launch With Screening", body: "Campaigns go live with lead screening and fast follow-up." },
  { when: "Step 4", title: "Consultations Land", body: "Qualified consultations show up on your calendar." },
  { when: "Step 5", title: "Track And Scale", body: "We track cost per consultation and per client, then scale what works." },
];

export const wajahat: Testimonial = {
  src: "/wajahat-t-ledger.webp",
  alt: "Wajahat Ajmal, Owner of T-Ledger Accounting",
  width: 300,
  height: 300,
  position: "object-[50%_20%]",
  quote:
    "Our sales have gone 4x since I brought Shaun on board. Once he learned how our firm works, he adjusted the campaigns and we started seeing tangible results. November was one of our highest revenue months. Things are moving in the right direction.",
  name: "Wajahat Ajmal",
  role: "Owner, T-Ledger Accounting",
};

export const ada: Testimonial = {
  src: "/ada-zhang-streamline.webp",
  alt: "Ada Z., Director at Streamline Accounting",
  width: 760,
  height: 953,
  quote:
    "We’d worked with other SEO optimizers before and didn’t see results for a long time. With Shorecrest, we started seeing real results within just three to four months, and I’d highly recommend them to other small business owners.",
  name: "Ada Z.",
  role: "Director, Streamline Accounting",
};

export const danny: Testimonial = {
  src: "/danny-mybookly.webp",
  alt: "Danny Khanna, Managing Director at MyBookly",
  width: 640,
  height: 853,
  quote:
    "Working with Shaun has been a great experience. He really knows his stuff when it comes to accounting marketing, and his honest, straightforward feedback on our sales and marketing process was exactly what we needed.",
  name: "Danny Khanna",
  role: "Managing Director, MyBookly",
};
