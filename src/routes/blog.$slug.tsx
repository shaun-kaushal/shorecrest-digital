import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import {
  AUTHOR,
  getBlogPost,
  LEGACY_SLUGS,
  getToc,
  readingTime,
  slugify,
  stripLinks,
  INLINE_LINK,
  INLINE_BOLD,
  NOFOLLOW_PREFIX,
  type BlogBlock,
  type BlogPost,
} from "@/lib/blog-posts";
import { absUrl, faqJsonLd, pageHead } from "@/lib/seo";
import { BlogRelatedLinks } from "@/components/related-links";
import { siloLinks } from "@/lib/silos";
import shaun from "@/assets/shaun-kaushal-avatar.webp";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const renamed = LEGACY_SLUGS[params.slug];
    if (renamed) {
      throw redirect({
        to: "/blog/$slug",
        params: { slug: renamed },
        statusCode: 301,
      });
    }
    const post = getBlogPost(params.slug);
    if (!post) throw notFound();
    // Prev / next follow the article's silo circle (see src/lib/silos.ts).
    const links = siloLinks(params.slug);
    return {
      post,
      prev: links?.prev ? (getBlogPost(links.prev) ?? null) : null,
      next: links?.next ? (getBlogPost(links.next) ?? null) : null,
    };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Article not found | Shorecrest Digital" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { post } = loaderData;
    const path = `/blog/${params.slug}`;
    const published = new Date(post.date).toISOString().slice(0, 10);
    const faq = post.content.find((b) => b.type === "faq");
    return pageHead({
      title: (() => {
        const base = post.metaTitle ?? post.title;
        const withBrand = `${base} | Shorecrest Digital`;
        return withBrand.length <= 60 ? withBrand : base;
      })(),
      description: post.metaDescription ?? post.excerpt,
      path,
      image: post.image,
      imageAlt: post.imageAlt,
      type: "article",
      extraMeta: [
        { property: "article:published_time", content: published },
        { property: "article:author", content: "Shaun Kaushal" },
      ],
      jsonLd: [
        {
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          image: absUrl(post.image),
          datePublished: published,
          dateModified: published,
          author: {
            "@type": "Person",
            name: AUTHOR.name,
            url: absUrl(AUTHOR.path),
            sameAs: ["https://www.linkedin.com/in/kaushal-sachin/"],
          },
          publisher: {
            "@type": "Organization",
            "@id": "https://shorecrest.co/#organization",
            name: "Shorecrest Digital",
            url: "https://shorecrest.co",
            logo: {
              "@type": "ImageObject",
              url: absUrl("/favicon.png"),
              width: 256,
              height: 256,
            },
          },
          articleSection: post.tag,
          inLanguage: "en",
          mainEntityOfPage: { "@type": "WebPage", "@id": absUrl(path) },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absUrl("/") },
            { "@type": "ListItem", position: 2, name: "Blog", item: absUrl("/blog") },
            { "@type": "ListItem", position: 3, name: post.title, item: absUrl(path) },
          ],
        },
        ...(faq && faq.type === "faq" ? [
              faqJsonLd(
                faq.items.map(([q, a]) => [q, stripLinks(a)] as [string, string]),
              ),
            ] : []),
      ],
    });
  },
  component: BlogArticle,
});

function Dial({
  label,
  left,
  right,
}: {
  label: string;
  left: string;
  right: string;
}) {
  return (
    <div>
      <p className="text-sm font-bold">{label}</p>
      <div className="relative mt-4 h-2 rounded-full bg-cream-foreground/15">
        <div className="absolute inset-y-0 left-0 w-[22%] rounded-full bg-gold" />
        <span className="absolute top-1/2 left-[22%] h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[#fbf8f2] bg-gold shadow" />
      </div>
      <div className="mt-2 flex justify-between text-xs font-semibold text-cream-foreground/60">
        <span>{left}</span>
        <span>{right}</span>
      </div>
    </div>
  );
}

/** Renders article text, turning [anchor](/path) and **bold** markup into elements. */
function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  const pattern = new RegExp(`${INLINE_LINK.source}|${INLINE_BOLD.source}`, "g");
  let last = 0;
  for (const m of text.matchAll(pattern)) {
    const i = m.index ?? 0;
    if (i > last) parts.push(text.slice(last, i));
    if (m[3] !== undefined) {
      parts.push(
        <strong key={i} className="font-semibold text-cream-foreground">
          {m[3]}
        </strong>,
      );
    } else {
      const label = m[1];
      const nofollow = m[2].startsWith(NOFOLLOW_PREFIX);
      const href = nofollow ? m[2].slice(NOFOLLOW_PREFIX.length) : m[2];
      const external = /^https?:/.test(href);
      const rel = [nofollow ? "nofollow" : "", external ? "noopener" : ""]
        .filter(Boolean)
        .join(" ");
      parts.push(
        <a
          key={i}
          href={href}
          {...(external ? { target: "_blank" } : {})}
          {...(rel ? { rel } : {})}
          className="font-semibold text-[#7a5a14] underline decoration-[#a8823a]/60 underline-offset-4 hover:decoration-[#a8823a]"
        >
          {label}
        </a>,
      );
    }
    last = i + m[0].length;
  }
  if (!parts.length) return <>{text}</>;
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

/** Article image that opens full size in an overlay when clicked. */
function LightboxImage({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Enlarge image: ${alt}`}
        className="block w-full cursor-zoom-in"
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className="h-auto w-full"
        />
      </button>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-black/80 p-4"
        >
          <div className="relative" onClick={(e) => e.stopPropagation()}>
            <img
              src={src}
              alt={alt}
              width={width}
              height={height}
              className="h-auto max-h-[88vh] w-auto max-w-[95vw] rounded-lg bg-white object-contain p-2 shadow-2xl"
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close image"
              autoFocus
              className="absolute -top-4 -right-4 grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-navy-deep text-foreground shadow-lg hover:bg-navy"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function Block({ block }: { block: BlogBlock }) {
  if (block.type === "h2") {
    // clear-both stops a section from wrapping around an image floated earlier.
    return (
      <h2
        id={slugify(block.text)}
        className="mt-10 clear-both scroll-mt-28 text-3xl sm:text-4xl"
      >
        {block.text}
      </h2>
    );
  }
  if (block.type === "image") {
    return (
      <figure className="mx-auto mt-6 mb-4 w-full max-w-sm overflow-hidden rounded-lg border border-cream-foreground/15 bg-white sm:float-right sm:mt-2 sm:ml-8 sm:w-[44%] sm:max-w-none">
        <LightboxImage src={block.src} alt={block.alt} width={block.width} height={block.height} />
      </figure>
    );
  }
  if (block.type === "h3") {
    return <h3 className="mt-8 text-xl sm:text-2xl">{block.text}</h3>;
  }
  if (block.type === "list") {
    return (
      <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-cream-foreground/75">
        {block.items.map((item) => (
          <li key={item}>
            <RichText text={item} />
          </li>
        ))}
      </ul>
    );
  }
  if (block.type === "olist") {
    return (
      <ol className="mt-4 list-decimal space-y-2 pl-6 text-base leading-relaxed text-cream-foreground/75 marker:font-bold marker:text-cream-foreground">
        {block.items.map(([lead, rest]) => (
          <li key={lead}>
            <strong className="text-cream-foreground">{lead}</strong>{" "}
            <RichText text={rest} />
          </li>
        ))}
      </ol>
    );
  }
  if (block.type === "checklist") {
    return (
      <ul className="mt-4 space-y-2.5 rounded-lg border border-cream-foreground/15 bg-[#fbf8f2] p-5 sm:p-6">
        {block.items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 text-base text-cream-foreground/85"
          >
            <span
              aria-hidden="true"
              className="mt-[3px] h-[18px] w-[18px] shrink-0 rounded border-2 border-[#a8823a]"
            />
            <span>
              <RichText text={item} />
            </span>
          </li>
        ))}
      </ul>
    );
  }
  if (block.type === "table") {
    return (
      <div className="mt-6 overflow-x-auto rounded-lg border border-cream-foreground/15 bg-[#fbf8f2]">
        <table className="w-full min-w-[520px] border-collapse text-left text-sm">
          <thead>
            <tr className="bg-navy-deep text-foreground">
              {block.head.map((h, i) => (
                <th key={i} scope="col" className="px-4 py-3 font-bold">
                  {h || <span className="sr-only">Row</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, r) => (
              <tr
                key={r}
                className="border-t border-cream-foreground/15 align-top"
              >
                {row.map((cell, c) =>
                  c === 0 ? (
                    <th key={c} scope="row" className="px-4 py-3 font-bold">
                      {cell}
                    </th>
                  ) : (
                    <td key={c} className="px-4 py-3 text-cream-foreground/80">
                      <RichText text={cell} />
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (block.type === "dials") {
    return (
      <figure
        className="mt-6 space-y-7 rounded-lg border border-cream-foreground/15 bg-[#fbf8f2] p-6 sm:p-8"
        aria-label="Two sliders: how commoditized your service is, and how aggressive your offer is"
      >
        <Dial
          label="1. How commoditized is your service?"
          left="Commoditized"
          right="Differentiated"
        />
        <Dial
          label="2. How aggressive is your offer?"
          left="Aggressive"
          right="Conservative"
        />
      </figure>
    );
  }
  if (block.type === "faq") {
    return (
      <div className="mt-4 divide-y divide-cream-foreground/15 border-y border-cream-foreground/15">
        {block.items.map(([q, a]) => (
          <div key={q} className="py-5">
            <h3 className="text-lg font-bold">{q}</h3>
            <p className="mt-2 text-base leading-relaxed text-cream-foreground/75">
              <RichText text={a} />
            </p>
          </div>
        ))}
      </div>
    );
  }
  if (block.type === "cta") {
    return (
      <div className="mt-12 rounded-lg hero-bg p-8 text-center text-foreground sm:p-10">
        <h2 className="text-2xl sm:text-3xl">{block.title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
          {block.text}
        </p>
        <Link to={block.to as "/strategy"} className="btn-gold mt-7">
          {block.label}
        </Link>
      </div>
    );
  }
  return (
    <p className="mt-4 text-base leading-relaxed text-cream-foreground/75">
      <RichText text={block.text} />
    </p>
  );
}

function scrollToHeading(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Highlights the section currently on screen. */
function useActiveHeading(ids: string[]) {
  const key = ids.join("|");
  const [active, setActive] = useState(ids[0] ?? "");
  useEffect(() => {
    const els = key
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const first = entries.find((en) => en.isIntersecting);
        if (first) setActive(first.target.id);
      },
      { rootMargin: "-110px 0px -65% 0px" },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [key]);
  return active;
}

function TableOfContents({
  toc,
  active,
  className = "",
}: {
  toc: { id: string; text: string }[];
  active: string;
  className?: string;
}) {
  return (
    <nav aria-label="Table of contents" className={className}>
      <p className="text-[11px] font-bold tracking-[0.16em] text-cream-foreground/60 uppercase">
        On this page
      </p>
      <ol className="mt-3 space-y-1 border-l border-cream-foreground/15">
        {toc.map((t) => (
          <li key={t.id}>
            <a
              href={`#${t.id}`}
              onClick={(e) => scrollToHeading(e, t.id)}
              className={`-ml-px block border-l-2 py-1.5 pl-4 text-sm leading-snug transition-colors ${
                active === t.id
                  ? "border-[#a8823a] font-bold text-cream-foreground"
                  : "border-transparent text-cream-foreground/65 hover:text-cream-foreground"
              }`}
            >
              {t.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** "October 30, 2026" -> "Oct 30, 2026" */
function shortDate(date: string) {
  const [month = "", ...rest] = date.split(" ");
  return `${month.slice(0, 3)} ${rest.join(" ")}`;
}

function SummaryCard({ post }: { post: BlogPost }) {
  return (
    <aside className="rounded-lg border border-cream-foreground/15 border-l-4 border-l-[#a8823a] bg-[#fbf8f2] p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[11px] font-bold tracking-[0.16em] text-[#94701f] uppercase">
          Summary
        </p>
        <p className="text-xs font-semibold text-cream-foreground/60">
          {readingTime(post)} min read
        </p>
      </div>
      {post.summary ? (
        <ul className="mt-3 space-y-2.5">
          {post.summary.map((item) => (
            <li
              key={item}
              className="flex gap-3 text-[15px] leading-relaxed text-cream-foreground/85"
            >
              <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#a8823a]" />
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-[15px] leading-relaxed text-cream-foreground/85">
          {post.excerpt}
        </p>
      )}
    </aside>
  );
}

function BlogArticle() {
  const { post, prev, next } = Route.useLoaderData();
  const toc = getToc(post);
  const active = useActiveHeading(toc.map((t) => t.id));

  return (
    <main>
      {/* Hero */}
      <section className="hero-bg-dots relative overflow-hidden">
        <div className="relative mx-auto max-w-4xl px-6 pt-[168px] pb-24 text-center">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center justify-center gap-x-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              <li>
                <Link
                  to="/"
                  className="underline decoration-muted-foreground/50 underline-offset-4 transition-colors hover:text-gold"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-muted-foreground/50">
                /
              </li>
              <li>
                <Link
                  to="/blog"
                  className="underline decoration-muted-foreground/50 underline-offset-4 transition-colors hover:text-gold"
                >
                  Blog
                </Link>
              </li>
              <li aria-hidden="true" className="text-muted-foreground/50">
                /
              </li>
              <li aria-current="page" className="text-gold">
                {post.tag}
              </li>
            </ol>
          </nav>
          <h1 className="mx-auto mt-5 max-w-3xl text-3xl sm:text-4xl">
            {post.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {post.excerpt}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm text-muted-foreground">
            <Link
              to="/author/shaun-kaushal"
              className="group flex items-center gap-3"
            >
              <img
                src={shaun}
                alt=""
                width={40}
                height={40}
                className="h-10 w-10 rounded-full border-2 border-gold object-cover"
              />
              <span className="font-semibold text-foreground underline decoration-gold/60 underline-offset-4 transition-colors group-hover:text-gold">
                {AUTHOR.name}
              </span>
            </Link>
            <span className="hidden h-5 w-px bg-muted-foreground/30 sm:block" aria-hidden="true" />
            <time dateTime={new Date(post.date).toISOString().slice(0, 10)}>
              {shortDate(post.date)}
            </time>
            <span className="hidden h-5 w-px bg-muted-foreground/30 sm:block" aria-hidden="true" />
            <span>{readingTime(post)} min read</span>
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-xs leading-relaxed text-muted-foreground/70">
            Disclaimer: The content provided in this article is for educational
            and informational purposes only. It does not constitute a guarantee
            of marketing results, business growth, lead generation, or financial
            performance. Results vary depending on individual circumstances,
            implementation, and market conditions.
          </p>
        </div>
      </section>

      {/* Article body */}
      <article className="bg-cream text-cream-foreground">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:grid lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-14">
          {/* Desktop: floating table of contents */}
          <div className="hidden lg:block">
            <TableOfContents
              toc={toc}
              active={active}
              className="sticky top-28"
            />
          </div>

          <div className="mx-auto max-w-3xl lg:mx-0">
            <SummaryCard post={post} />
            {/* Tablet and mobile: table of contents under the summary */}
            <TableOfContents
              toc={toc}
              active={active}
              className="mt-6 rounded-lg border border-cream-foreground/15 bg-[#fbf8f2] p-6 lg:hidden"
            />

            {post.content.map((block, i) => (
              <Block key={i} block={block} />
            ))}

            {/* Author card */}
            <aside className="mt-14 clear-both overflow-hidden rounded-xl border border-cream-foreground/15 bg-[#fbf8f2] shadow-[5px_5px_0_0_var(--color-navy-deep)]">
              <div className="flex flex-col items-center gap-5 p-6 text-center sm:flex-row sm:items-start sm:gap-6 sm:p-8 sm:text-left">
                <img
                  src={shaun}
                  alt="Shaun Kaushal"
                  width={96}
                  height={96}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square h-24 w-24 shrink-0 rounded-full border-2 border-[#a8823a] object-cover"
                />
                <div>
                  <p className="text-[11px] font-bold tracking-[0.16em] text-[#94701f] uppercase">
                    Written by
                  </p>
                  <Link
                    to="/author/shaun-kaushal"
                    className="mt-1 block font-display text-2xl font-bold hover:text-[#94701f]"
                  >
                    {AUTHOR.name}
                  </Link>
                  <p className="text-sm font-semibold text-cream-foreground/60">
                    {AUTHOR.role}
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed text-cream-foreground/75">
                    Shaun Kaushal is a Marketing Strategist that focuses on
                    helping accounting firms and tax strategists across the US
                    and Canada position themselves to attract the highest
                    quality clients.
                  </p>
                  <div className="mt-4 flex items-center justify-center gap-3 sm:justify-start">
                    <a
                      href="https://www.linkedin.com/in/kaushal-sachin/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Shaun Kaushal on LinkedIn"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-cream-foreground/20 text-[#94701f] transition-colors hover:border-[#94701f] hover:bg-[#94701f]/10"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </a>
                    <a
                      href="https://www.instagram.com/shorecrest.co/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Shorecrest on Instagram"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-cream-foreground/20 text-[#94701f] transition-colors hover:border-[#94701f] hover:bg-[#94701f]/10"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </aside>

            <BlogRelatedLinks post={post} />

            {/* Prev / Next */}
            <nav className="mt-10 grid gap-4 border-t border-cream-foreground/15 pt-8 sm:grid-cols-2">
              {prev ? (
                <Link
                  to="/blog/$slug"
                  params={{ slug: prev.slug }}
                  className="group flex items-center gap-2 text-base font-semibold text-gold transition-colors hover:text-cream-foreground"
                >
                  <ChevronLeft className="h-4 w-4" />
                  {prev.title}
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link
                  to="/blog/$slug"
                  params={{ slug: next.slug }}
                  className="group flex items-center justify-end gap-2 text-right text-base font-semibold text-gold transition-colors hover:text-cream-foreground"
                >
                  {next.title}
                  <ChevronRight className="h-4 w-4" />
                </Link>
              )}
            </nav>
          </div>
        </div>
      </article>
    </main>
  );
}
