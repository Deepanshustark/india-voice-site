import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NewsCard from "@/components/NewsCard";
import { getPublishedPosts } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  const query = (searchParams.q ?? "").trim();
  const results = query ? await getPublishedPosts({ search: query }) : [];

  return (
    <main className="min-h-screen bg-paper dark:bg-ink">
      <Header />
      <section className="mx-auto max-w-wrap px-4 py-8 sm:px-6 lg:py-12">
        <div className="rounded-3xl bg-gradient-to-br from-navyDeep to-navy px-6 py-8 text-white sm:px-10">
          <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-marigold">India Voice Search</p>
          <h1 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">{query ? `"${query}" के लिए नतीजे` : "खबर खोजें"}</h1>
          <p className="mt-2 text-sm text-white/65">{query ? `${results.length} प्रकाशित खबरें मिलीं` : "अपनी पसंद की खबर, विषय या स्थान खोजें।"}</p>
        </div>
        {query && results.length === 0 && (
          <div className="mt-8 rounded-2xl border border-dashed border-line bg-white/70 p-10 text-center dark:border-white/15 dark:bg-white/[0.03]">
            <p className="font-bold text-navyDeep dark:text-white">"{query}" से जुड़ी कोई प्रकाशित खबर नहीं मिली।</p>
            <p className="mt-2 text-sm text-ink/55 dark:text-white/45">कोई दूसरा कीवर्ड आज़माएं।</p>
          </div>
        )}
        {results.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {results.map((item) => <NewsCard key={item.id} item={item} />)}
          </div>
        )}
      </section>
      <Footer />
    </main>
  );
}
