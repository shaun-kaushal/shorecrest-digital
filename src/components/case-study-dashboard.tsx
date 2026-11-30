/**
 * White results dashboard used in case study heroes in place of a video
 * testimonial. Each case study passes its own numbers.
 */

export type DashboardKpi = { value: string; label: string };
export type FunnelStep = { label: string; value: number; width: number };

export function CaseStudyDashboard({
  initials,
  photo,
  firm,
  channel,
  period,
  kpis,
  funnel,
  sourceNote,
  footnote,
  funnelTitle = "From ad to signed client",
  showRates = true,
}: {
  initials: string;
  /** Optional client headshot shown in place of the initials. */
  photo?: { src: string; alt: string };
  firm: string;
  channel: string;
  period: string;
  kpis: DashboardKpi[];
  funnel: FunnelStep[];
  sourceNote: string;
  /** Optional caveat shown under the funnel, above the source note. */
  footnote?: string;
  /** Heading above the bars. Defaults to the ad-to-client funnel. */
  funnelTitle?: string;
  /** Show step-to-step conversion rates. Turn off when bars aren't a funnel. */
  showRates?: boolean;
}) {
  return (
    <div className="bg-white p-5 text-left text-[#142442] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#142442]/10 pb-4">
        <div className="flex items-center gap-3">
          {photo ? (
            <img
              src={photo.src}
              alt={photo.alt}
              width={40}
              height={40}
              loading="lazy"
              decoding="async"
              className="h-10 w-10 rounded-full object-cover ring-2 ring-gold/70"
            />
          ) : (
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#142442] font-display text-sm font-bold text-gold">
              {initials}
            </span>
          )}
          <div className="leading-tight">
            <p className="font-display text-lg">{firm}</p>
            <p className="text-xs font-semibold text-[#142442]/55">{channel}</p>
          </div>
        </div>
        <span className="rounded-full bg-[#f4f1ea] px-3 py-1.5 text-xs font-semibold text-[#142442]/70">
          {period}
        </span>
      </div>

      <dl
        className={`mt-5 grid gap-3 ${kpis.length === 3 ? "grid-cols-3" : "grid-cols-2 sm:grid-cols-4"}`}
      >
        {kpis.map((k, i) => (
          <div
            key={k.label}
            className={`rounded-lg px-3 py-3 sm:px-4 ${i === 0 ? "bg-[#142442] text-white" : "bg-[#f4f1ea]"}`}
          >
            <dt
              className={`text-[10px] leading-tight font-bold sm:text-[11px] ${i === 0 ? "text-gold" : "text-[#142442]/60"}`}
            >
              {k.label}
            </dt>
            <dd className="mt-1 font-display text-2xl font-bold [font-variant-numeric:lining-nums] sm:text-3xl">
              {k.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-6">
        <p className="text-xs font-bold text-[#142442]/60">
          {funnelTitle}
        </p>
        <ol className="mt-3 space-y-2.5">
          {funnel.map((f, i) => {
            const prev = funnel[i - 1];
            const rate = showRates && prev ? ((f.value / prev.value) * 100).toFixed(1) : null;
            const last = i === funnel.length - 1;
            return (
              <li key={f.label} className="flex items-center gap-3">
                <div className="min-w-0 flex-1">
                  <div
                    className="flex h-9 w-full items-center justify-between rounded-md px-3 text-xs font-bold text-white sm:w-[var(--bar-w)] sm:text-sm"
                    style={{
                      ["--bar-w" as string]: `${f.width}%`,
                      minWidth: "11rem",
                      maxWidth: "100%",
                      background: last
                        ? "#c99a2e"
                        : `rgba(20, 36, 66, ${0.95 - i * 0.15})`,
                    }}
                  >
                    <span className="truncate">{f.label}</span>
                    <span className="ml-2 [font-variant-numeric:lining-nums]">
                      {f.value.toLocaleString("en-CA")}
                    </span>
                  </div>
                </div>
                <span className="w-12 shrink-0 text-right text-xs font-semibold text-[#142442]/55 [font-variant-numeric:lining-nums]">
                  {rate ? `${rate}%` : ""}
                </span>
              </li>
            );
          })}
        </ol>
        {footnote && (
          <p className="mt-4 text-xs font-semibold text-[#142442]/70">
            {footnote}
          </p>
        )}
        <p className={`${footnote ? "mt-1.5" : "mt-4"} text-[11px] text-[#142442]/45`}>
          {sourceNote}
          {showRates && " Percentages show conversion from the step above."}
        </p>
      </div>
    </div>
  );
}
