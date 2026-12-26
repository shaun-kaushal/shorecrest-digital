import {
  CalendarCheck,
  CircleCheck,
  FileText,
  PhoneCall,
  Search,
  TrendingUp,
} from "lucide-react";
import { FloatingPill } from "@/components/service-landing";

/**
 * Hero graphic for the Industries pages: a screened lead card written for the
 * page's firm type, in the same style as the service page hero mockups.
 */
export type IndustryLead = {
  /** Two-letter initials shown in the avatar. */
  initials: string;
  /** e.g. "New lead: Daniel K." */
  name: string;
  /** Where the lead came from, e.g. "From Google search" */
  source: string;
  /** Screening answers, as [question, answer]. */
  answers: [string, string][];
  /** Booked line, e.g. "Qualified · partner call booked" */
  booked: string;
  /** Booked time, e.g. "Thursday, 2:00 PM" */
  when: string;
  /** Short proof or promise shown in the floating pill. */
  pill: string;
  /** Pick the source icon: search ad, call or form. */
  channel?: "search" | "call" | "form";
};

const CHANNEL_ICON = { search: Search, call: PhoneCall, form: FileText };

export function IndustryLeadCard({ lead }: { lead: IndustryLead }) {
  const SourceIcon = CHANNEL_ICON[lead.channel ?? "form"];
  return (
    <div className="relative mx-auto w-full max-w-[420px]" aria-hidden="true">
      <div className="overflow-hidden rounded-[12px] border border-cream-foreground/10 bg-white text-cream-foreground shadow-[10px_10px_0_0_var(--color-gold)]">
        <div className="flex items-center gap-3 border-b border-cream-foreground/10 px-5 py-4">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-navy-deep font-display text-sm font-bold text-gold">
            {lead.initials}
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="text-[14px] font-bold">{lead.name}</p>
            <p className="mt-0.5 flex items-center gap-1.5 text-[12px] text-cream-foreground/55">
              <SourceIcon className="h-3.5 w-3.5 text-[#a8823a]" />
              {lead.source}
            </p>
          </div>
          <span className="rounded-full bg-[#fbf8f2] px-2.5 py-1 text-[11px] font-semibold text-[#94701f]">
            Screened
          </span>
        </div>
        <ul className="space-y-2.5 px-5 py-4">
          {lead.answers.map(([q, a]) => (
            <li key={q} className="flex items-center justify-between gap-3 text-[13.5px]">
              <span className="text-cream-foreground/60">{q}</span>
              <span className="flex items-center gap-1.5 text-right font-semibold">
                {a}
                <CircleCheck className="h-4 w-4 shrink-0 text-[#2f9e5f]" />
              </span>
            </li>
          ))}
        </ul>
        <div className="mx-5 mb-5 flex items-center gap-3 rounded-[8px] bg-navy-deep px-4 py-3 text-foreground">
          <CalendarCheck className="h-5 w-5 shrink-0 text-gold" />
          <div className="leading-tight">
            <p className="text-[13.5px] font-bold">{lead.booked}</p>
            <p className="mt-0.5 text-[12px] text-foreground/65">{lead.when}</p>
          </div>
        </div>
      </div>
      <FloatingPill icon={TrendingUp} className="-bottom-5 -left-3 sm:-left-8">
        {lead.pill}
      </FloatingPill>
    </div>
  );
}
