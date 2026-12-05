import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LIVE_EMBED_URL } from "@/lib/live";

export const metadata = {
  title: "India Voice Live",
  description: "Watch the India Voice live broadcast.",
};

export default function LivePage() {
  return (
    <main className="min-h-screen bg-paper transition-colors dark:bg-ink">
      <Header />
      <section className="mx-auto max-w-wrap px-4 py-10 sm:px-6">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-red-600">Live broadcast</p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-navyDeep dark:text-white">India Voice Live</h1>
          <p className="mt-2 text-sm text-ink/60 dark:text-white/60">Watch live coverage and special broadcasts from India Voice.</p>
        </div>
        <div className="overflow-hidden rounded-xl border border-line bg-black shadow-lg dark:border-white/10">
          {LIVE_EMBED_URL ? (
            <div className="aspect-video">
              <iframe
                src={`${LIVE_EMBED_URL}${LIVE_EMBED_URL.includes("?") ? "&" : "?"}autoplay=0&mute=0&playsinline=1&rel=0`}
                title="India Voice live broadcast"
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="flex aspect-video flex-col items-center justify-center px-6 text-center text-white">
              <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-bold tracking-wider">LIVE</span>
              <h2 className="mt-4 text-xl font-semibold">Live stream is not configured yet</h2>
              <p className="mt-2 max-w-lg text-sm text-white/65">Set NEXT_PUBLIC_YOUTUBE_LIVE_URL to your YouTube live stream or embed URL, then rebuild the public site.</p>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}
