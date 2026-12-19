import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { pageHead } from "@/lib/seo";
import { Faq } from "@/components/service-landing";
import { WistiaVideo } from "@/components/wistia-video";

/*
 * Shown after a lead books a call on /booking (GHL redirects here from the
 * calendar). The Google Ads lead conversion moved to /booking, where the lead
 * form now sends people. Add a separate "booked call" conversion here once one
 * exists in Google Ads.
 */

export const Route = createFileRoute("/thank-you")({
  head: () =>
    pageHead({
      title: "Booking Confirmed | Shorecrest Digital",
      description:
        "Your call with Shorecrest Digital is booked. Check your inbox for the calendar invite.",
      path: "/thank-you",
      noindex: true,
    }),
  component: ThankYouPage,
});

const agenda = [
  "How our system can help you attract 15 qualified prospects in 90 days, whether you decide to work with us or not.",
  "What your competitors and the top firms are doing in the age of AI to bring in more revenue and clients.",
  "The strategy that would work best for you to attract your ideal clients without overspending.",
];

const faqs: [string, ReactNode][] = [
  [
    "What happens next?",
    <>
      <p>
        If you picked a time, you’re booked. A confirmation lands in your inbox
        within a few minutes and we’ll send a reminder the day before.
      </p>
      <p>
        If you asked us to reach out instead, we’ll contact you{" "}
        <strong>within one business day</strong> to find a time that works.
        Either way, nothing else is needed from you right now.
      </p>
    </>,
  ],
  [
    "What should I prepare for the call?",
    <>
      <p>
        Nothing formal, and please don’t go pulling reports. Ballpark numbers
        are fine. It helps if you know roughly:
      </p>
      <ul>
        <li>How many new clients you took on in the last 12 months, and where they came from</li>
        <li>What an average client is worth to you annually</li>
        <li>How many new consultations you could handle in a month without breaking your team</li>
        <li>What you’re spending on marketing today, if anything</li>
        <li>If a partner is involved in the decision, forward them the calendar invite so they can join</li>
      </ul>
      <p>
        If you’ve run ads before and they flopped, bring that too. Knowing what
        already failed in your market saves us both time.
      </p>
    </>,
  ],
  [
    "Will I get a calendar invite and confirmation?",
    <>
      <p>
        Yes. You’ll get a confirmation email with a calendar invite and the
        video link attached, plus a reminder before the call.
      </p>
      <p>
        If it hasn’t shown up in a few minutes, check your spam or promotions
        tab and add <strong>shaun@shorecrest.co</strong> to your contacts so the
        reminders reach you.
      </p>
    </>,
  ],
  [
    "What if I need to reschedule?",
    <>
      <p>
        Use the reschedule link in your confirmation email and pick a new time.
        Tax season happens, we get it.
      </p>
      <p>
        The only ask is that you move it before the call rather than after, so
        we can open the slot for another firm owner. Spots are limited by
        territory.
      </p>
    </>,
  ],
];

function ThankYouPage() {
  return (
    <main>
      <section className="hero-bg-dots pt-[152px] pb-24 text-center max-sm:pt-[128px] max-sm:pb-[72px]">
        <div className="mx-auto max-w-[928px] px-6">
          <span className="inline-block rounded-full border border-gold px-[18px] py-2 text-[13px] font-semibold text-gold">
            Booking Confirmed
          </span>
          <h1 className="mt-6 text-[clamp(36px,5.4vw,62px)] leading-[1.15]">
            Your Call Is On Our Books!
          </h1>
          <p className="mx-auto mt-5 max-w-[780px] text-xl leading-relaxed text-foreground max-sm:text-lg">
            We’ll review your current strategy, show you how our system can be
            implemented, and why corporate clients are the way for firms to
            scale in the age of AI.
          </p>
          <p className="mt-3.5 text-base text-muted-foreground">
            Check your inbox for the invite.{" "}
            <span className="text-gold">Not there? Check spam.</span> Calendar
            invites get filtered more than they should.
          </p>

          <h2 className="mt-14 text-[clamp(22px,2.8vw,30px)] leading-[1.25] text-gold">
            2 Ways Accountants Are Attracting Clients For Free
          </h2>
          <div className="mt-6 overflow-hidden rounded-[10px] border-2 border-[#0B1D38]">
            <WistiaVideo id="o1dtrx5yz9" aspect={2.2535211267605635} bare />
          </div>

          {/* Confirmation "ticket" */}
          <div className="relative mt-[72px] rounded-[3px] bg-cream px-12 pt-11 pb-10 text-left text-cream-foreground shadow-[0_24px_60px_rgba(0,0,0,0.35)] max-sm:mt-16 max-sm:px-6 max-sm:pt-14 max-sm:pb-8">
            <div
              aria-hidden="true"
              className="absolute -top-[22px] right-[30px] flex h-[108px] w-[108px] rotate-[-12deg] items-center justify-center rounded-full border-2 border-[#B5452F] text-[13px] font-semibold tracking-[0.12em] text-[#B5452F] before:absolute before:inset-1.5 before:rounded-full before:border before:border-[#B5452F] before:opacity-60 before:content-[''] max-sm:-top-[30px] max-sm:right-4 max-sm:h-[88px] max-sm:w-[88px] max-sm:text-[11px]"
            >
              CONFIRMED
            </div>
            <p className="border-b border-dashed border-[#C9A24A]/60 pr-[110px] pb-4 text-[13px] font-semibold text-[#a8823a] max-sm:pr-0">
              Your call is booked with Shorecrest Digital
            </p>
            <p className="mt-6 text-sm font-semibold">On the call, we’ll cover</p>
            <ol className="mt-2">
              {agenda.map((item, i) => (
                <li
                  key={item}
                  className="flex gap-5 border-b border-cream-foreground/15 py-[18px] text-base last:border-b-0 last:pb-0"
                >
                  <span className="shrink-0 pt-[3px] text-[13px] font-semibold text-[#a8823a]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <Faq title="Frequently Asked Questions" faqs={faqs} />
    </main>
  );
}
