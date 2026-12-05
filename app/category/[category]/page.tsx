import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NewsCard from "@/components/NewsCard";
import { getPublishedPosts } from "@/lib/api";
import { categoryLabels } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function CategoryPage({ params }: { params: { category: string } }) {
  const category = decodeURIComponent(params.category);
  const posts = await getPublishedPosts({ category });
  const title = categoryLabels[category] ?? category;

  return (
    <main className="min-h-screen bg-paper dark:bg-ink">
      <Header />
      <section className="mx-auto max-w-wrap px-4 py-8 sm:px-6 lg:py-12">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navyDeep via-navy to-[#284d7b] px-6 py-8 text-white shadow-lg sm:px-10 sm:py-12">
          <div className="absolute -right-10 -top-24 h-64 w-64 rounded-full border-[30px] border-white/5" />
          <div className="absolute -bottom-32 right-28 h-64 w-64 rounded-full border-[24px] border-white/5" />
          <div className="relative">
            <Link href="/" className="text-xs font-bold text-white/65 transition hover:text-marigold">होम <span className="px-1">/</span> समाचार</Link>
            <p className="mt-5 text-[10px] font-extrabold uppercase tracking-[.2em] text-marigold">INDIA VOICE • CATEGORY</p>
            <h1 className="mt-2 font-serif text-3xl font-bold sm:text-5xl">{title}</h1>
            <p className="mt-3 text-sm text-white/70">{posts.length} प्रकाशित खबरें</p>
          </div>
        </div>

        <div className="mb-5 mt-9 flex items-center justify-between gap-3 border-b border-line pb-3 dark:border-white/10">
          <h2 className="font-serif text-xl font-bold text-navyDeep dark:text-white sm:text-2xl">सभी {title} समाचार</h2>
          <span className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-ink/60 shadow-sm dark:bg-white/10 dark:text-white/60">{posts.length} खबरें</span>
        </div>

        {posts.length ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {posts.map((item) => <NewsCard key={item.id} item={item} />)}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-line bg-white/70 px-6 py-16 text-center dark:border-white/15 dark:bg-white/[0.03]">
            <p className="text-lg font-bold text-navyDeep dark:text-white">इस कैटेगरी में अभी कोई प्रकाशित खबर नहीं है।</p>
            <p className="mt-2 text-sm text-ink/55 dark:text-white/45">नई खबर प्रकाशित होने पर यहां दिखाई देगी।</p>
            <Link href="/" className="mt-5 inline-flex rounded-full bg-brick px-5 py-2.5 text-sm font-bold text-white transition hover:bg-navyDeep dark:bg-marigold dark:text-navyDeep">होम पर वापस जाएं</Link>
          </div>
        )}
      </section>
      <Footer />
    </main>
  );
}
