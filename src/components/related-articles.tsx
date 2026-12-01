import { Link } from "@tanstack/react-router";
import { BlogCard } from "@/components/blog-card";
import { getBlogPost } from "@/lib/blog-posts";
import { H2, INK_SOFT } from "@/components/service-landing";

/**
 * Up to 3 blog articles picked for a service page, with a link to the full blog.
 * Pass slugs in the order they should appear; unknown slugs are skipped.
 */
export function RelatedArticles({
  title,
  intro,
  slugs,
}: {
  title: string;
  intro: string;
  slugs: string[];
}) {
  const posts = slugs
    .map((slug) => getBlogPost(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section className="bg-cream py-[104px] text-cream-foreground">
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <h2 className={`${H2} text-balance`}>{title}</h2>
          <p className={`mt-[18px] text-lg ${INK_SOFT}`}>{intro}</p>
        </div>
        <ul
          className={`mt-12 grid gap-6 sm:grid-cols-2 ${
            posts.length >= 3 ? "lg:grid-cols-3" : "mx-auto max-w-[760px]"
          }`}
        >
          {posts.map((post) => (
            <li key={post.slug}>
              <BlogCard post={post} />
            </li>
          ))}
        </ul>
        <div className="mt-12 text-center">
          <Link to="/blog" className="btn-gold">
            View more articles
          </Link>
        </div>
      </div>
    </section>
  );
}
