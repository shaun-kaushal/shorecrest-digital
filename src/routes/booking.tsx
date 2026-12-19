import { createFileRoute } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { pageHead } from "@/lib/seo";
import { Faq } from "@/components/service-landing";

/*
 * Where website leads land after submitting the lead form, so they can book a
 * call on Shaun's calendar. GHL redirects to /thank-you once they book (set in
 * the calendar's confirmation settings).
 */

const CALENDAR_ID = "mjpQeYPITYFysnodiDGc";
const EMBED_SCRIPT = "https://link.msgsndr.com/js/form_embed.js";
/** Google Ads "lead" conversion. Moved here from /thank-you, since the lead form now redirects here. */
const ADS_LEAD_CONVERSION = "AW-16931983995/PqV-CMP1masaEPuk5ok_";

export const Route = createFileRoute("/booking")({
  head: () =>
    pageHead({
      title: "Book Your Call | Shorecrest Digital",
      description:
        "Pick a time for your call with Shaun Kaushal at Shorecrest Digital.",
      path: "/booking",
      noindex: true,
    }),
  component: BookingPage,
});

const faqs: [string, ReactNode][] = [
  [
    "What happens on this call?",
    <>
      <p>
        The first half is us asking questions. Where your clients come from
        today, what you charge, how many new consultations you can actually
        handle in a month, and what happens to a lead once it hits your inbox.
      </p>
      <p>
        The second half is us showing you what the campaign looks like in your
        market: the offer we’d put in front of firm owners, the budget it takes,
        and a projection of how many consultations that buys you. You leave with
        that plan whether or not you decide to work with us.
      </p>
    </>,
  ],
  [
    "Who will I be speaking with?",
    <>
      <p>
        Me, <strong>Shaun</strong>. I run growth at Shorecrest and I’m the one
        who builds and manages the campaigns.
      </p>
      <p>
        No commission-only sales rep reading off a script, and no handoff to a
        junior account manager the week after you sign. The person you talk to
        on this call is the person doing the work.
      </p>
    </>,
  ],
  [
    "How long is the call?",
    <>
      <p>
        <strong>30 minutes.</strong> Block 45 if your schedule allows, since the
        calls that run long are usually the ones where we’re mapping numbers out
        for your specific market.
      </p>
      <p>
        If you’re tight on time, say so at the start and we’ll skip straight to
        whether this is a fit.
      </p>
    </>,
  ],
  [
    "Is this a sales pitch or an actual consultation?",
    <>
      <p>
        Both, and we’d rather be upfront about it. We’re a business, so if
        you’re a fit we’ll tell you what working together looks like and ask
        for the business.
      </p>
      <p>
        What we won’t do is talk you into it. We only take on a limited number
        of firms per market and we guarantee the result, so signing a firm we
        can’t deliver for costs us more than it makes us. If your numbers don’t
        support it, or you don’t have the capacity to take on the clients we’d
        send, we’ll say that on the call and you’ll still walk away with the
        plan.
      </p>
    </>,
  ],
  [
    "Should my business partner join?",
    "Yes, if they’re part of the decision. We’ll be mapping out budget and numbers specific to your firm, and it’s much easier for them to hear it firsthand than secondhand. Add their email to the calendar invite after you book.",
  ],
];

function BookingPage() {
  useEffect(() => {
    // GHL's embed script sizes the calendar iframe to fit its content.
    if (!document.querySelector(`script[src="${EMBED_SCRIPT}"]`)) {
      const script = document.createElement("script");
      script.src = EMBED_SCRIPT;
      script.async = true;
      document.body.appendChild(script);
    }

    // Count the lead once per visit (refreshing the page shouldn't re-fire it).
    const KEY = "sc-lead-conversion-sent";
    try {
      if (sessionStorage.getItem(KEY)) return;
    } catch {
      /* storage blocked: still send */
    }
    // Send once the Google tag (added by the root layout) is on the page, so
    // the conversion is queued after the tag's config commands.
    let tries = 0;
    const timer = window.setInterval(() => {
      tries += 1;
      if (!document.querySelector("script[data-ga4]") && tries < 40) return;
      window.clearInterval(timer);
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {
        /* storage blocked */
      }
      const script = document.createElement("script");
      script.text = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('event', 'conversion', { 'send_to': '${ADS_LEAD_CONVERSION}', 'value': 1.0, 'currency': 'CAD' });
      `;
      document.head.appendChild(script);
    }, 250);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <main>
      <section className="hero-bg-dots pt-[152px] pb-24 text-center max-sm:pt-[128px] max-sm:pb-16">
        <div className="mx-auto max-w-[1080px] px-6">
          <span className="inline-block rounded-full bg-[linear-gradient(135deg,#F0CB6E_0%,#E1B34D_45%,#C9A24A_100%)] px-5 py-2 text-[13px] font-bold text-navy-deep shadow-[0_0_24px_rgba(225,179,77,0.3)]">
            Thank You For Reaching Out To Me
          </span>
          <h1 className="mx-auto mt-6 max-w-[900px] text-[clamp(28px,4vw,44px)] leading-[1.2] text-gold">
            Schedule A Meeting And I’ll Show You How We Can Bring Your Firm More
            Year-Round Clients.
          </h1>
          <p className="mx-auto mt-5 max-w-[760px] text-[17px] leading-relaxed text-muted-foreground">
            This call is consultative. I’ll first understand your business to
            see if we’re a fit, and if we’re not I’ll point you in the right
            direction.
          </p>
          <p className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-border bg-white/[0.04] px-5 py-2.5 text-[15px] font-semibold text-foreground">
            <span
              aria-hidden="true"
              className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-gold text-[11px] text-gold"
            >
              ✓
            </span>
            Over 57+ Firm Partners Have Booked
          </p>

          <div className="mt-10 overflow-hidden rounded-[10px] text-left">
            <iframe
              src={`https://api.leadconnectorhq.com/widget/booking/${CALENDAR_ID}`}
              id={`${CALENDAR_ID}_1797216995082`}
              title="Book a call with Shaun"
              allow="payment"
              scrolling="no"
              className="block w-full"
              style={{ border: "none", overflow: "hidden", minHeight: 640 }}
            />
          </div>

          <figure className="mx-auto mt-8 max-w-[880px] rounded-[10px] border border-border bg-[#0C1F3C] px-10 py-9 text-left max-sm:px-6 max-sm:py-7">
            <span aria-hidden="true" className="block h-6 text-[56px] leading-[0.6] font-semibold text-gold">
              “
            </span>
            <blockquote className="mt-3 text-lg leading-[1.7] text-foreground italic max-sm:text-base">
              Shaun, in all honesty, this meeting has been the most valuable call
              I’ve had with a marketing agency. At first I was expecting a boring
              sales pitch, but within 5 minutes I knew you were different. I
              appreciate the help, and I look forward to our second meeting so I
              can get my partner to join.
            </blockquote>
          </figure>
        </div>
      </section>

      <Faq title="Frequently Asked Questions" faqs={faqs} />
    </main>
  );
}
