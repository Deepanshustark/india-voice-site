import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SafeImage from "@/components/SafeImage";
import ArticleSummary from "@/components/ArticleSummary";
import { getPublishedPost } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const post = await getPublishedPost(params.slug);
  if (!post) notFound();

  return (
    <main className="min-h-screen bg-paper dark:bg-ink">
      <Header />
      <article className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
        <div className="mx-auto max-w-4xl">
          <Link href={`/category/${encodeURIComponent(post.category)}`} className="inline-flex rounded-full bg-brick/10 px-3 py-1.5 text-xs font-extrabold text-brick transition hover:bg-brick hover:text-white dark:bg-marigold/10 dark:text-marigold dark:hover:bg-marigold dark:hover:text-navyDeep">
            {post.category} <span className="ml-2">↗</span>
          </Link>
          <h1 className="mt-5 text-balance font-serif text-3xl font-bold leading-[1.2] tracking-tight text-navyDeep dark:text-white sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink/65 dark:text-white/65 sm:text-lg">{post.excerpt}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-line py-4 text-xs text-ink/55 dark:border-white/10 dark:text-white/45">
            <span className="font-bold text-navyDeep dark:text-white">{post.authorName || "India Voice Desk"}</span>
            <span>•</span><span>{post.date}</span>
            {post.areaName ? <><span>•</span><span>{post.areaName}</span></> : null}
          </div>
        </div>

        <div className="relative mx-auto mt-8 aspect-[16/9] max-w-5xl overflow-hidden rounded-2xl bg-paperDim shadow-lg dark:bg-white/10">
          <SafeImage src={post.image} alt={post.title} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 1024px" />
        </div>

        <div className="mx-auto max-w-3xl">
          <ArticleSummary slug={post.slug} />
          <div className="prose prose-base mt-8 max-w-none leading-[1.9] prose-headings:font-serif prose-headings:text-navyDeep prose-a:text-brick dark:prose-invert dark:prose-headings:text-white dark:prose-a:text-marigold sm:prose-lg" dangerouslySetInnerHTML={{ __html: post.content }} />
          {post.tags?.length ? (
            <div className="mt-10 flex flex-wrap gap-2 border-t border-line pt-6 dark:border-white/10">
              {post.tags.map((tag) => <span key={tag} className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink/65 shadow-sm dark:bg-white/10 dark:text-white/65">#{tag}</span>)}
            </div>
          ) : null}
        </div>
      </article>
      <Footer />
    </main>
  );
}
