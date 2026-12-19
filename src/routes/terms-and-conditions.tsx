import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () =>
    pageHead({
      title: "Terms & Conditions | Shorecrest Digital",
      description:
        "The terms that apply when you use the Shorecrest Digital website, forms, booking pages and content.",
      path: "/terms-and-conditions",
    }),
  component: TermsPage,
});

const email = <a href="mailto:shaun@shorecrest.co">shaun@shorecrest.co</a>;
const phone = <a href="tel:+17543390531">+1 (754) 339-0531</a>;

const sections: { id: string; title: string; body: ReactNode }[] = [
  {
    id: "who-we-are",
    title: "1. Who We Are",
    body: (
      <>
        <p>
          This website is operated by Shorecrest Digital, a business name of
          11717227 Canada Inc. In these terms, "we," "us" and "our" mean
          Shorecrest Digital, and "you" means anyone using our websites.
        </p>
        <p>
          <strong>Email:</strong> {email}
          <br />
          <strong>Phone:</strong> {phone}
        </p>
      </>
    ),
  },
  {
    id: "accepting-these-terms",
    title: "2. Accepting These Terms",
    body: (
      <p>
        These terms apply to shorecrest.co and shorecrestagency.com, including
        our forms, booking pages and content. By using them, you agree to these
        terms. If you don't agree, please don't use the websites. You must be at
        least 18 years old to submit a form or book a call.
      </p>
    ),
  },
  {
    id: "our-services",
    title: "3. Our Services and Client Agreements",
    body: (
      <>
        <p>
          We provide marketing services to accounting, bookkeeping and tax
          firms. The information on this website is a general description, not a
          binding offer.
        </p>
        <p>
          Submitting a form or booking a call does not make you a client. Paid
          services are covered by a separate written agreement that sets out the
          scope, fees, term, cancellation and any guarantee. If that agreement
          conflicts with these terms, the agreement applies.
        </p>
      </>
    ),
  },
  {
    id: "results",
    title: "4. Results and Case Studies",
    body: (
      <>
        <p>
          Our case studies and testimonials describe specific clients over
          specific periods. They are not a promise that you will get the same
          results. Your results depend on factors such as your market, budget,
          offer, pricing, follow-up and sales process.
        </p>
        <p>
          Any guarantee we offer applies only as written in your signed client
          agreement.
        </p>
      </>
    ),
  },
  {
    id: "no-professional-advice",
    title: "5. No Tax, Legal or Financial Advice",
    body: (
      <p>
        We are a marketing agency, not an accounting or law firm. Our website,
        articles and calls are for general information only and are not
        accounting, tax, legal or financial advice. You are responsible for
        making sure your own marketing follows the rules of your professional
        body and the laws that apply to you. We are not affiliated with the
        Canada Revenue Agency or the Internal Revenue Service.
      </p>
    ),
  },
  {
    id: "acceptable-use",
    title: "6. Acceptable Use",
    body: (
      <>
        <p>When using our websites, you agree not to:</p>
        <ul>
          <li>Break any law or infringe anyone's rights</li>
          <li>Submit false information or pretend to be someone else</li>
          <li>Send spam or upload harmful code</li>
          <li>
            Try to gain unauthorized access to our websites, systems or data
          </li>
          <li>Interfere with how the websites work</li>
        </ul>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "7. Intellectual Property",
    body: (
      <p>
        The content on our websites, including text, graphics, videos, logos and
        design, belongs to us or is used with permission. You may view and share
        links to it for your own business use. You may not copy, republish or
        sell it without our written permission. Client names and logos belong to
        their owners.
      </p>
    ),
  },
  {
    id: "communications",
    title: "8. Email and Text Messages",
    body: (
      <>
        <p>
          If you give us your contact details, we may contact you about your
          inquiry, booking or services. You can unsubscribe from our emails at
          any time.
        </p>
        <p>
          If you consent to text messages, we may send appointment
          confirmations, reminders and service updates. Message frequency
          varies, and message and data rates may apply. Reply STOP to opt out or
          HELP for help. Carriers are not liable for delayed or undelivered
          messages. Consent is not a condition of buying anything from us.
        </p>
      </>
    ),
  },
  {
    id: "privacy",
    title: "9. Privacy",
    body: (
      <p>
        Our <Link to="/privacy-policy">Privacy Policy</Link> explains how we
        collect and use your personal information.
      </p>
    ),
  },
  {
    id: "third-party-services",
    title: "10. Third-Party Links and Services",
    body: (
      <p>
        Our websites link to or include third-party services, such as booking
        forms and video players. Those services have their own terms, and we are
        not responsible for their content or availability.
      </p>
    ),
  },
  {
    id: "disclaimer",
    title: "11. Disclaimer",
    body: (
      <p>
        We work to keep our websites accurate and available, but we provide them
        "as is" and "as available," without warranties of any kind to the extent
        the law allows. Content may be out of date or contain errors.
      </p>
    ),
  },
  {
    id: "limitation-of-liability",
    title: "12. Limitation of Liability",
    body: (
      <p>
        To the extent the law allows, we are not liable for indirect, incidental
        or consequential losses, or for lost profits, revenue or data, arising
        from your use of our websites. This section covers use of the websites
        only. Liability for paid services is set out in your client agreement.
        Nothing in these terms limits rights or liability that cannot be limited
        by law.
      </p>
    ),
  },
  {
    id: "governing-law",
    title: "13. Governing Law",
    body: (
      <p>
        These terms are governed by the laws of Ontario and the federal laws of
        Canada that apply there. Any dispute about them will be handled by the
        courts of Ontario, unless the law where you live requires otherwise.
      </p>
    ),
  },
  {
    id: "changes",
    title: "14. Changes to These Terms",
    body: (
      <p>
        We may update these terms from time to time. The current version will
        always be on this page with its effective date.
      </p>
    ),
  },
  {
    id: "contact",
    title: "15. Contact Us",
    body: (
      <p>
        Questions about these terms? Email {email} or call {phone}.
      </p>
    ),
  },
];

/* Typography for the terms text (keeps the content itself plain JSX). */
const articleClass = [
  "text-base leading-relaxed text-cream-foreground/80",
  "[&_h2]:scroll-mt-28 [&_h2]:mt-12 [&_h2]:border-t [&_h2]:border-cream-foreground/15 [&_h2]:pt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:leading-snug [&_h2]:text-cream-foreground",
  "[&_h2:first-of-type]:mt-10",
  "[&_p]:mt-4",
  "[&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_li]:marker:text-[#A8823A]",
  "[&_strong]:font-bold [&_strong]:text-cream-foreground",
  "[&_a]:font-semibold [&_a]:text-[#8A6A28]! [&_a]:underline [&_a]:decoration-[#C9A24A]/50 [&_a]:underline-offset-2 [&_a:hover]:decoration-[#8A6A28]",
].join(" ");

function TermsPage() {
  return (
    <main>
      {/* Header */}
      <section className="hero-bg-dots pt-[136px] pb-16 text-center sm:pt-[152px] sm:pb-20">
        <div className="mx-auto max-w-3xl px-6">
          <p className="eyebrow">Legal</p>
          <h1 className="mt-4 text-4xl leading-tight sm:text-5xl">
            Terms &amp; Conditions
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
            The terms that apply when you use our websites, forms, booking pages
            and content.
          </p>
          <p className="mt-8 inline-block rounded-full border border-border bg-card/60 px-4 py-2 text-xs sm:text-sm">
            <span className="mr-1 text-muted-foreground">Effective Date:</span>
            <span className="font-semibold">12/19/2026</span>
          </p>
        </div>
      </section>

      {/* Terms */}
      <section className="bg-cream py-16 text-cream-foreground sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-12 px-6 lg:grid-cols-[230px_1fr]">
          <nav aria-label="Terms sections" className="hidden lg:block">
            <div className="sticky top-28">
              <p className="text-xs font-bold tracking-[0.14em] text-cream-foreground/60 uppercase">
                On This Page
              </p>
              <ol className="mt-4 space-y-2 border-l border-cream-foreground/15 text-sm">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="-ml-px block border-l-2 border-transparent py-0.5 pl-4 text-cream-foreground/70 transition-colors hover:border-[#C9A24A] hover:text-cream-foreground"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <article className={articleClass}>
            <p>
              Please read these terms before using our websites or submitting
              your information.
            </p>
            {sections.map((s) => (
              <section key={s.id}>
                <h2 id={s.id}>{s.title}</h2>
                {s.body}
              </section>
            ))}
          </article>
        </div>
      </section>
    </main>
  );
}
