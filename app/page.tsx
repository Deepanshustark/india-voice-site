import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import StateNews from "@/components/StateNews";
import CategoryRail from "@/components/CategoryRail";
import Footer from "@/components/Footer";
import { getPublishedPosts } from "@/lib/api";
import type { NewsItem } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Home() {
  const published = await getPublishedPosts();
  const items: NewsItem[] = published;
  const categoryNames = [...new Set(published.flatMap((post) =>
    post.categories?.length ? post.categories : [post.category],
  ).filter(Boolean))];

  return (
    <main className="min-h-screen bg-paper transition-colors dark:bg-ink">
      <Header />
      <>
        <HeroSection lead={items[0]} secondary={items.slice(1, 5)} />
        {items.length > 0 ? (
          <>
          <StateNews posts={items} />
          {categoryNames.map((category) => {
            const categoryPosts = items.filter((post) =>
              post.categories?.includes(category) || post.category === category,
            ).slice(0, 6);
            return categoryPosts.length ? (
              <CategoryRail key={category} title={`${category} समाचार`} category={category} items={categoryPosts} />
            ) : null;
          })}
          </>
        ) : (
          <section className="mx-auto max-w-wrap px-4 py-10 text-center sm:px-6">
            <p className="text-sm text-ink/60 dark:text-white/55">अभी कोई प्रकाशित खबर उपलब्ध नहीं है। नई खबर प्रकाशित होने पर यहां दिखाई देगी।</p>
          </section>
        )}
      </>
      <Footer />
    </main>
  );
}
