import type { ComponentType, ReactNode, SVGProps } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUp,
  Building2,
  Calculator,
  Check,
  ChevronDown,
  Clock,
  FileClock,
  FileText,
  FileWarning,
  FlaskConical,
  Globe,
  Landmark,
  MessageSquareText,
  Scale,
  Video,
} from "lucide-react";
import shaun from "@/assets/shaun-kaushal-shorecrest.webp";

/*
 * Shared sections for the marketing service pages (Facebook Ads, Google Ads,
 * SEO/GEO/AEO). Each page passes its own copy; the layout and styling live here.
 */

export type IconType = ComponentType<SVGProps<SVGSVGElement>>;

export const PAPER = "bg-[#fbf8f2]";
export const INK_SOFT = "text-[#46546c]";
export const GOLD_INK = "text-[#a8823a]";
const DOTS_DARK =
  "bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:22px_22px]";
const DOTS_LIGHT =
  "bg-[radial-gradient(rgba(20,36,66,0.09)_1px,transparent_1px)] [background-size:22px_22px]";
const outlineBtn =
  "inline-flex items-center justify-center rounded-[4px] border border-gold px-7 py-[0.85rem] text-[0.95rem] font-bold text-gold transition-colors hover:bg-gold/10";
export const H2 = "text-[clamp(30px,4vw,46px)] leading-[1.15]";

function SectionIntro({
  title,
  intro,
  dark,
  eyebrow,
}: {
  title: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
  eyebrow?: string;
}) {
  return (
    <div className="mx-auto max-w-[760px] text-center">
      {eyebrow && <span className="eyebrow mb-5">{eyebrow}</span>}
      <h2 className={`${H2} text-balance`}>{title}</h2>
      {intro && (
        <p
          className={`mt-[18px] text-lg ${dark ? "text-muted-foreground" : INK_SOFT}`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

/* ---------- Hero ---------- */

/** Stops words like "Pre-Qualified" from breaking across lines at the hyphen. */
function keepHyphenatedWordsTogether(text: string) {
  return text.split(/(\S+-\S+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export type HeroImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position, as a Tailwind class. */
  position?: string;
  caption: string;
  subcaption: string;
  stat: string;
  statLabel: string;
};

export function ServiceHero({
  eyebrow,
  title,
  lede,
  badges,
  image,
  visual,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  badges: string[];
  /** Photo with caption and stat. Used when no custom visual is given. */
  image?: HeroImage;
  /** Custom illustration shown instead of the photo (e.g. a product mockup). */
  visual?: ReactNode;
}) {
  return (
    <section className="hero-bg relative overflow-hidden pt-36 pb-20 md:pt-48 md:pb-28">
      <div aria-hidden="true" className={`absolute inset-0 ${DOTS_DARK}`} />
      <div className="relative mx-auto grid max-w-[1120px] items-center gap-14 px-6 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-6 text-[clamp(34px,4.6vw,56px)] leading-[1.08] text-balance">
            {keepHyphenatedWordsTogether(title)}
          </h1>
          <p className="mt-6 max-w-[560px] text-lg leading-relaxed text-muted-foreground">
            {lede}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/strategy" className="btn-gold">
              Get my custom strategy
            </Link>
            <Link to="/results" className={outlineBtn}>
              View Client Results
            </Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-foreground/85">
            {badges.map((b) => (
              <li key={b} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-gold" strokeWidth={3} />
                {b}
              </li>
            ))}
          </ul>
        </div>

        {visual ?? (image && (
        <figure className="relative mx-auto w-full max-w-[440px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] border border-white/10 shadow-[10px_10px_0_0_var(--color-gold)]">
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              decoding="async"
              fetchPriority="high"
              className={`absolute inset-0 h-full w-full object-cover ${image.position ?? "object-[50%_15%]"}`}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/60 to-transparent px-6 pt-16 pb-5">
              <figcaption className="font-display text-lg text-foreground">
                {image.caption}
              </figcaption>
              <p className="text-xs font-semibold text-foreground/70">
                {image.subcaption}
              </p>
            </div>
          </div>
          <div className="absolute -top-5 -right-3 rounded-[10px] bg-[#fbf8f2] px-4 py-3 text-center text-cream-foreground shadow-[0_18px_40px_-16px_rgba(0,0,0,0.6)] sm:-right-6">
            <p className="flex items-center justify-center gap-1 font-display text-2xl leading-none font-bold [font-variant-numeric:lining-nums]">
              <ArrowUp className="h-5 w-5 text-[#94701f]" strokeWidth={2.6} />{" "}
              {image.stat}
            </p>
            <p className="mt-1 text-[11px] font-bold text-cream-foreground/70">
              {image.statLabel}
            </p>
          </div>
        </figure>
        ))}
      </div>
    </section>
  );
}

/* ---------- Firm strip ---------- */

const firms = [
  "MyBookly Accounting",
  "Streamline Accounting",
  "George K CPA",
  "Magid Financial",
  "T-Ledger Accounting",
  "DS CPA",
  "Resolve Accounting",
  "SunPro Alliance Financial",
  "Adian CPA",
];

export function FirmStrip() {
  return (
    <div className="overflow-hidden border-y border-border/60 bg-navy py-[22px]">
      <div className="animate-marquee flex w-max gap-14 text-[15px] font-bold whitespace-nowrap text-muted-foreground">
        {[...firms, ...firms].map((f, i) => (
          <span
            key={`${f}-${i}`}
            aria-hidden={i >= firms.length}
            className="flex items-center gap-3"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            {f}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Why this channel: copy + checklist on the left, a visual on the right ---------- */

export function WhyChannel({
  title,
  intro,
  reasons,
  visual,
  cta = "See if we’re a fit",
}: {
  title: ReactNode;
  intro: ReactNode;
  reasons: { title: string; body: string }[];
  visual: ReactNode;
  cta?: string;
}) {
  return (
    <section className={`${PAPER} py-[104px] text-cream-foreground`}>
      <div className="mx-auto max-w-[1120px] px-6">
        <h2 className={`${H2} mx-auto max-w-[820px] text-center text-balance`}>
          {title}
        </h2>
        <div className="mt-14 grid items-center gap-14 md:grid-cols-[1.1fr_0.9fr] md:gap-[72px]">
          <div>
            <p className={`text-[17px] leading-relaxed ${INK_SOFT}`}>{intro}</p>
            <ul className="mt-8 space-y-3">
              {reasons.map((r) => (
                <li
                  key={r.title}
                  className="flex gap-3 rounded-[6px] border-l-[3px] border-[#a8823a] bg-white px-5 py-4 shadow-[0_1px_0_rgba(20,36,66,0.06)]"
                >
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-[#a8823a] text-[#94701f]">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <p className="text-[15px] leading-relaxed">
                    <span className="font-bold">{r.title}.</span>{" "}
                    <span className={INK_SOFT}>{r.body}</span>
                  </p>
                </li>
              ))}
            </ul>
            <Link to="/strategy" className="btn-gold mt-9">
              {cta}
            </Link>
          </div>
          {visual}
        </div>
      </div>
    </section>
  );
}

/** Small navy pill that sits on the corner of a mockup. */
export function FloatingPill({
  icon: Icon,
  children,
  className = "",
}: {
  icon: IconType;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`absolute flex items-center gap-2 rounded-full bg-navy-deep px-4 py-2.5 text-xs font-bold text-foreground shadow-[0_14px_30px_-12px_rgba(0,0,0,0.5)] ${className}`}
    >
      <Icon className="h-4 w-4 text-gold" />
      {children}
    </div>
  );
}

/* ---------- Problems (navy) ---------- */

export function Problems({
  title,
  intro,
  items,
  callout,
}: {
  title: ReactNode;
  intro: ReactNode;
  items: { title: string; body: string }[];
  callout: ReactNode;
}) {
  return (
    <section className="bg-navy-deep py-[104px]">
      <div className="mx-auto max-w-[1120px] px-6">
        <SectionIntro title={title} intro={intro} dark />
        <ol className="mt-14 grid gap-6 lg:grid-cols-3">
          {items.map((p, i) => (
            <li key={p.title} className="card-gold p-8">
              <span className="font-display text-sm font-bold text-gold">
                0{i + 1}
              </span>
              <h3 className="mt-3 text-[22px] leading-snug">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                {p.body}
              </p>
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-12 max-w-3xl border-l-[3px] border-gold pl-5 font-display text-xl leading-snug text-foreground/95 sm:text-2xl">
          {callout}
        </p>
      </div>
    </section>
  );
}

/* ---------- Solutions (cream) ---------- */

export type Solution = {
  title: string;
  body: string;
  examples: string[];
  label?: string;
  path?: string;
};

export function Solutions({
  title,
  intro,
  items,
}: {
  title: ReactNode;
  intro: ReactNode;
  items: Solution[];
}) {
  return (
    <section className="bg-cream py-[104px] text-cream-foreground">
      <div className="mx-auto max-w-[1120px] px-6">
        <SectionIntro title={title} intro={intro} />
        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {items.map((s, i) => (
            <article
              key={s.title}
              className={`${PAPER} flex flex-col rounded-[6px] border border-cream-foreground/12 p-8 shadow-[8px_8px_0_0_var(--color-navy-deep)] sm:p-10`}
            >
              {s.label ? (
                <span className="w-fit rounded-full bg-navy-deep px-3 py-1 text-[11px] font-bold tracking-[0.08em] text-gold">
                  {s.label}
                </span>
              ) : (
                <span className="grid h-10 w-10 place-items-center rounded-full bg-navy-deep font-display text-base font-bold text-gold [font-variant-numeric:lining-nums]">
                  {i + 1}
                </span>
              )}
              <h3 className="mt-5 text-2xl leading-snug sm:text-[1.7rem]">
                {s.title}
              </h3>
              <p className={`mt-3 text-base leading-relaxed ${INK_SOFT}`}>
                {s.body}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {s.examples.map((e) => (
                  <li
                    key={e}
                    className="rounded-full border border-[#a8823a]/50 bg-white px-3 py-1.5 text-sm font-semibold text-[#7a5c18]"
                  >
                    {e}
                  </li>
                ))}
              </ul>
              {s.path && (
                <div className="mt-auto pt-6">
                  <p className="border-t border-cream-foreground/12 pt-5 text-sm">
                    <span className="font-bold text-[#7a5c18]">
                      How it works:{" "}
                    </span>
                    {s.path}
                  </p>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Process timeline (navy) ---------- */

export type Step = { when: string; title: string; body: string };

export function Process({
  intro,
  steps,
  cta = "Start my campaign plan",
}: {
  intro: ReactNode;
  steps: Step[];
  cta?: string;
}) {
  const cols = steps.length + 1; // a spare column so the last card fits
  const grid = { gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` };
  return (
    <section className="relative overflow-hidden bg-navy-deep py-[104px]">
      <div aria-hidden="true" className={`absolute inset-0 ${DOTS_DARK}`} />
      <div className="relative mx-auto max-w-[1180px] px-6">
        <SectionIntro title="Our Process" intro={intro} dark />

        {/* Desktop: alternating timeline */}
        <div className="relative mt-16 hidden lg:block">
          <div className="grid h-[132px]" style={grid}>
            {steps.map((s, i) => (
              <div key={s.title} className="relative">
                {i % 2 === 0 && <StepCard step={s} n={i + 1} position="top" />}
              </div>
            ))}
          </div>
          <div className="relative grid h-24" style={grid}>
            <div className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-gold/60" />
            {steps.map((s, i) => (
              <div key={s.title} className="relative flex justify-center">
                <span
                  className={`absolute left-1/2 w-px -translate-x-1/2 bg-gold/60 ${
                    i % 2 === 0 ? "top-0 h-1/2" : "top-1/2 h-1/2"
                  }`}
                />
                <span
                  className={`absolute top-1/2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-gold ${
                    i === steps.length - 1 ? "bg-navy-deep" : "bg-gold"
                  }`}
                />
                <span
                  className={`absolute left-1/2 -translate-x-1/2 text-[11px] font-bold whitespace-nowrap text-gold ${
                    i % 2 === 0
                      ? "top-[calc(50%+14px)]"
                      : "bottom-[calc(50%+14px)]"
                  }`}
                >
                  {s.when}
                </span>
              </div>
            ))}
          </div>
          <div className="grid h-[132px]" style={grid}>
            {steps.map((s, i) => (
              <div key={s.title} className="relative">
                {i % 2 === 1 && (
                  <StepCard step={s} n={i + 1} position="bottom" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile and tablet: vertical list */}
        <ol className="relative mt-12 space-y-5 border-l-2 border-gold/60 pl-7 lg:hidden">
          {steps.map((s, i) => (
            <li key={s.title} className="relative">
              <span className="absolute top-5 -left-[36px] h-3.5 w-3.5 rounded-full border-2 border-gold bg-gold" />
              <p className="text-[11px] font-bold text-gold">{s.when}</p>
              <div className="card-gold mt-2 p-5">
                <p className="font-display text-sm font-bold text-gold">
                  0{i + 1}
                </p>
                <h3 className="mt-1 text-lg">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-14 text-center">
          <Link to="/strategy" className="btn-gold">
            {cta}
          </Link>
        </div>
      </div>
    </section>
  );
}

function StepCard({
  step,
  n,
  position,
}: {
  step: Step;
  n: number;
  position: "top" | "bottom";
}) {
  // Cards hang off their timeline node, with the stem 24px in from the
  // card's left edge.
  return (
    <div
      className={`card-gold absolute left-[calc(50%-24px)] w-[205px] p-4 ${
        position === "top" ? "bottom-0" : "top-0"
      }`}
    >
      <p className="font-display text-base font-bold text-gold">0{n}</p>
      <h3 className="mt-1 font-sans text-sm font-extrabold tracking-wide">
        {step.title}
      </h3>
      <p className="mt-1 text-[13px] leading-snug text-muted-foreground">
        {step.body}
      </p>
    </div>
  );
}

/* ---------- Transparency (cream with dots) ---------- */

export function Transparency({
  title = "You’ll See Exactly Where Your Money Goes",
  intro,
  children,
}: {
  title?: ReactNode;
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      className={`${PAPER} relative overflow-hidden py-[104px] text-cream-foreground`}
    >
      <div aria-hidden="true" className={`absolute inset-0 ${DOTS_LIGHT}`} />
      <div className="relative mx-auto max-w-[1120px] px-6">
        <SectionIntro eyebrow="Full Transparency" title={title} intro={intro} />
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}

export type Series = {
  label: string;
  values: number[];
  max: number;
  dashed?: boolean;
  area?: boolean;
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function linePath(values: number[], max: number, w: number, h: number, pad: number) {
  const step = (w - pad * 2) / (values.length - 1);
  return values
    .map(
      (v, i) =>
        `${i ? "L" : "M"}${(pad + i * step).toFixed(1)},${(h - (v / max) * h).toFixed(1)}`,
    )
    .join(" ");
}

/** An example reporting dashboard: KPI tiles above a two-line chart. */
export function ExampleDashboard({
  title,
  kpis,
  series,
  chartLabel,
  pills = ["Every lead logged", "Tracked to signed client"],
}: {
  title: string;
  kpis: [string, string][];
  series: Series[];
  chartLabel: string;
  pills?: [string, string];
}) {
  const W = 640;
  const H = 220;
  const P = 10;
  const colors = ["#c99a2e", "var(--color-navy-soft)"];
  return (
    <div className="relative mx-auto max-w-[860px]">
      <div className="rounded-[14px] border border-cream-foreground/10 bg-white p-6 shadow-[10px_10px_0_0_var(--color-navy-deep)] sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-display text-xl">{title}</p>
          <p className="text-xs font-semibold text-cream-foreground/55">
            Example dashboard · 12 months
          </p>
        </div>
        <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {kpis.map(([label, value]) => (
            <div key={label} className="rounded-[8px] bg-[#f4f1ea] px-4 py-3">
              <dt className="text-[11px] font-bold text-cream-foreground/60">
                {label}
              </dt>
              <dd className="mt-1 font-display text-2xl font-bold [font-variant-numeric:lining-nums]">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap gap-5 text-xs font-semibold">
          {series.map((s, i) => (
            <span key={s.label} className="flex items-center gap-2">
              <span
                className={`w-5 ${s.dashed ? "h-0 border-t-[3px] border-dashed" : "h-[3px] rounded"}`}
                style={
                  s.dashed
                    ? { borderColor: colors[i] }
                    : { backgroundColor: colors[i] }
                }
              />
              {s.label}
            </span>
          ))}
        </div>
        <svg
          viewBox={`0 -10 ${W} ${H + 40}`}
          className="mt-3 w-full"
          role="img"
          aria-label={chartLabel}
        >
          {[0, 0.25, 0.5, 0.75, 1].map((t) => (
            <line key={t} x1={P} x2={W - P} y1={H * t} y2={H * t} stroke="#e8e3d8" strokeWidth="1" />
          ))}
          {series.map((s, i) => {
            const d = linePath(s.values, s.max, W, H, P);
            return (
              <g key={s.label}>
                {s.area && (
                  <path
                    d={`${d} L${W - P},${H} L${P},${H} Z`}
                    fill="#e3b24e"
                    fillOpacity="0.14"
                  />
                )}
                <path
                  d={d}
                  fill="none"
                  stroke={colors[i]}
                  strokeWidth={s.dashed ? 2.5 : 3}
                  strokeDasharray={s.dashed ? "7 6" : undefined}
                  strokeLinejoin="round"
                />
              </g>
            );
          })}
          {MONTHS.map((m, i) => (
            <text
              key={m}
              x={P + (i * (W - P * 2)) / (MONTHS.length - 1)}
              y={H + 24}
              textAnchor="middle"
              fontSize="12"
              fill="#7a8396"
            >
              {m}
            </text>
          ))}
        </svg>
      </div>
      <span className="absolute -top-4 right-4 hidden items-center gap-2 rounded-full bg-navy-deep px-4 py-2 text-xs font-bold text-foreground shadow-lg sm:flex">
        <span className="h-2 w-2 rounded-full bg-gold" /> {pills[0]}
      </span>
      <span className="absolute -bottom-4 left-6 hidden items-center gap-2 rounded-full bg-navy-deep px-4 py-2 text-xs font-bold text-foreground shadow-lg sm:flex">
        <span className="h-2 w-2 rounded-full bg-gold" /> {pills[1]}
      </span>
    </div>
  );
}

/* ---------- Why Shorecrest + testimonial (navy) ---------- */

export type Testimonial = {
  src: string;
  alt: string;
  width: number;
  height: number;
  position?: string;
  quote: string;
  name: string;
  role: string;
};

export function WhyShorecrest({
  title,
  intro,
  items,
  testimonial,
}: {
  title: ReactNode;
  intro: ReactNode;
  items: { icon: IconType; title: string; body: string }[];
  testimonial: Testimonial;
}) {
  return (
    <section className="bg-navy-deep py-[104px]">
      <div className="mx-auto max-w-[1120px] px-6">
        <SectionIntro title={title} intro={intro} dark />
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {items.map((w) => (
            <div key={w.title}>
              <w.icon className="h-7 w-7 text-gold" strokeWidth={1.6} />
              <h3 className="mt-4 text-xl">{w.title}</h3>
              <span className="mt-3 block h-[2px] w-9 bg-gold" />
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                {w.body}
              </p>
            </div>
          ))}
        </div>

        <div
          className={`mt-[72px] grid overflow-hidden rounded-[14px] ${PAPER} text-cream-foreground md:grid-cols-2`}
        >
          <div className="relative h-[340px] md:h-auto md:min-h-[440px]">
            <img
              src={testimonial.src}
              alt={testimonial.alt}
              width={testimonial.width}
              height={testimonial.height}
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover ${testimonial.position ?? "object-[50%_12%]"}`}
            />
          </div>
          <blockquote className="self-center p-8 md:p-[52px]">
            <span
              aria-hidden="true"
              className={`block font-display text-[54px] leading-[0.6] ${GOLD_INK}`}
            >
              “
            </span>
            <p className="mt-3 font-display text-2xl leading-snug">
              {testimonial.quote}
            </p>
            <cite className="mt-[22px] block font-extrabold not-italic">
              {testimonial.name}
              <span className={`block text-sm font-medium ${INK_SOFT}`}>
                {testimonial.role}
              </span>
            </cite>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

/* ---------- Tax services grid (cream with dots) ---------- */

const taxServices: { icon: IconType; name: string; to?: string }[] = [
  { icon: FileClock, name: "Backfile Taxes", to: "/tax-services/backfile-taxes" },
  { icon: Scale, name: "Tax Resolution", to: "/industries/tax-resolution-firms" },
  { icon: FileWarning, name: "IRS & CRA Notices", to: "/tax-services/cra-irs-audit" },
  { icon: Globe, name: "Cross-Border Tax", to: "/industries/cross-border-firms" },
  { icon: Calculator, name: "Tax Planning", to: "/industries/tax-planning-firms" },
  { icon: Building2, name: "Corporate Tax Returns", to: "/tax-services/corporate-tax" },
  { icon: FileText, name: "Personal Tax Returns" },
  { icon: FlaskConical, name: "R&D Tax Credits", to: "/tax-services/rd-tax-credits" },
];

export function TaxServices({
  title,
  cta = "Help me get more consultations",
}: {
  title: ReactNode;
  cta?: string;
}) {
  return (
    <section
      className={`${PAPER} relative overflow-hidden py-[104px] text-cream-foreground`}
    >
      <div aria-hidden="true" className={`absolute inset-0 ${DOTS_LIGHT}`} />
      <div className="relative mx-auto max-w-[1120px] px-6 text-center">
        <h2 className={`${H2} mx-auto max-w-[820px] text-balance`}>{title}</h2>
        <ul className="mt-12 grid grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
          {taxServices.map((s) => (
            <li key={s.name}>
              <Link
                to={(s.to ?? "/strategy") as any}
                className="group flex items-center gap-3 rounded-[4px] border border-navy-deep/80 bg-white px-4 py-4 shadow-[4px_4px_0_0_var(--color-navy-deep)] transition-transform hover:-translate-y-0.5"
              >
                <s.icon
                  className={`h-5 w-5 shrink-0 ${GOLD_INK}`}
                  strokeWidth={1.7}
                />
                <span className="flex-1 text-sm font-bold">{s.name}</span>
                <ArrowRight
                  className={`h-4 w-4 ${GOLD_INK} transition-transform group-hover:translate-x-0.5`}
                />
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/strategy" className="btn-gold mt-12">
          {cta}
        </Link>
      </div>
    </section>
  );
}

/* ---------- Book a call (navy gradient) ---------- */

export function BookCall({
  title,
  text,
  includes,
  cardTitle,
}: {
  title: ReactNode;
  text: ReactNode;
  includes: { icon: IconType; title: string; body: string }[];
  cardTitle: string;
}) {
  return (
    <section className="hero-bg py-[104px]">
      <div className="mx-auto grid max-w-[1120px] items-center gap-14 px-6 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
        <div>
          <p className="text-xs font-bold tracking-[0.14em] text-gold">
            Work With Us
          </p>
          <h2 className={`${H2} mt-4 text-balance`}>{title}</h2>
          <p className="mt-5 max-w-[520px] text-lg leading-relaxed text-muted-foreground">
            {text}
          </p>
          <ul className="mt-8 space-y-5">
            {includes.map((c) => (
              <li key={c.title} className="flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/60 text-gold">
                  <c.icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="font-bold">{c.title}</p>
                  <p className="text-sm text-muted-foreground">{c.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[14px] bg-[#fbf8f2] p-8 text-center text-cream-foreground shadow-[10px_10px_0_0_var(--color-gold)] sm:p-10">
          <img
            src={shaun}
            alt="Shaun Kaushal, Growth Partner at Shorecrest Digital"
            width={96}
            height={96}
            loading="lazy"
            decoding="async"
            className="mx-auto h-24 w-24 rounded-full object-cover object-[50%_42%]"
          />
          <p className="mt-4 text-sm font-semibold text-cream-foreground/70">
            Shaun Kaushal
          </p>
          <p className="mt-1 font-display text-2xl">{cardTitle}</p>
          <ul className="mx-auto mt-6 w-fit space-y-2 text-left text-sm font-semibold">
            <li className="flex items-center gap-2.5">
              <Clock className={`h-4 w-4 ${GOLD_INK}`} /> 30 minutes
            </li>
            <li className="flex items-center gap-2.5">
              <Video className={`h-4 w-4 ${GOLD_INK}`} /> Video call
            </li>
            <li className="flex items-center gap-2.5">
              <MessageSquareText className={`h-4 w-4 ${GOLD_INK}`} /> No sales
              pitch
            </li>
            <li className="flex items-center gap-2.5">
              <Landmark className={`h-4 w-4 ${GOLD_INK}`} /> US & Canadian
              firms
            </li>
          </ul>
          <Link to="/strategy" className="btn-gold mt-8 w-full">
            Book A Strategy Call
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ (cream) ---------- */

export function Faq({
  title,
  faqs,
}: {
  title: ReactNode;
  /** Question and answer. An answer can be plain text or its own markup (paragraphs, lists). */
  faqs: [string, ReactNode][];
}) {
  return (
    <section className="bg-cream py-[104px] text-cream-foreground">
      <div className="mx-auto max-w-[820px] px-6">
        <h2 className={`${H2} text-center`}>{title}</h2>
        <div className="mt-12 divide-y divide-cream-foreground/15 border-y border-cream-foreground/15">
          {faqs.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[17px] font-bold [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown
                  className={`h-5 w-5 shrink-0 ${GOLD_INK} transition-transform group-open:rotate-180`}
                />
              </summary>
              <div
                className={`mt-3 pr-10 text-[15.5px] leading-relaxed ${INK_SOFT} [&_li+li]:mt-1.5 [&_p+p]:mt-3 [&_p+ul]:mt-2 [&_strong]:text-cream-foreground [&_ul]:list-disc [&_ul]:pl-5 [&_ul+p]:mt-3`}
              >
                {typeof a === "string" ? <p>{a}</p> : a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
