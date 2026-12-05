import Link from "next/link";
import NewsCard from "./NewsCard";
import type { NewsItem } from "@/lib/data";
import { LIVE_EMBED_URL } from "@/lib/live";

export default function HeroSection({
  lead,
  secondary,
}: {
  lead?: NewsItem;
  secondary: NewsItem[];
}) {
  return (
    <section className="mx-auto max-w-wrap px-4 pb-8 pt-6 sm:px-6 lg:pb-12 lg:pt-9">
      <div className="mb-5 flex items-center gap-3">
        <span className="h-2 w-2 animate-pulse rounded-full bg-red-600" />
        <p className="text-xs font-extrabold uppercase tracking-[.18em] text-brick dark:text-marigold">आज की बड़ी खबरें</p>
        <span className="h-px flex-1 bg-line dark:bg-white/10" />
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(300px,.85fr)]">
        <div className="min-w-0">
          {lead ? <NewsCard item={lead} variant="lead" priority /> : (
            <div className="flex min-h-[320px] flex-col justify-center rounded-2xl bg-gradient-to-br from-navyDeep to-navy p-8 text-white sm:p-12">
              <p className="text-xs font-bold uppercase tracking-[.2em] text-marigold">India Voice</p>
              <h1 className="mt-4 font-serif text-4xl font-bold">अपनी सोच, अपनी आवाज़</h1>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">ताज़ा खबरों और भरोसेमंद कवरेज के लिए India Voice के साथ जुड़े रहें।</p>
            </div>
          )}
        </div>
        <aside className="flex min-w-0 flex-col gap-4">
          <section className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.04]">
            <div className="flex items-center justify-between gap-2 bg-navyDeep px-4 py-3 text-white">
              <div className="flex items-center gap-2 text-xs font-extrabold tracking-wider">
                <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" /> INDIA VOICE LIVE
              </div>
              <Link href="/live" className="text-xs font-bold text-marigold transition hover:text-white">लाइव देखें ↗</Link>
            </div>
            {LIVE_EMBED_URL ? (
              <div className="aspect-video bg-black">
                <iframe src={`${LIVE_EMBED_URL}${LIVE_EMBED_URL.includes("?") ? "&" : "?"}autoplay=0&mute=1&playsinline=1&rel=0`} title="India Voice live broadcast" className="h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
              </div>
            ) : (
              <div className="flex aspect-video flex-col items-center justify-center bg-slate-950 px-5 text-center text-white">
                <span className="mb-2 rounded-full bg-red-600 px-3 py-1 text-[10px] font-extrabold tracking-wider">LIVE STREAM</span>
                <p className="text-sm font-bold">लाइव प्रसारण जल्द यहां दिखेगा</p>
                <p className="mt-1 text-xs text-white/55">YouTube Live URL को environment में सेट करें।</p>
              </div>
            )}
          </section>
          <div className="rounded-2xl border border-line bg-white p-3 shadow-sm dark:border-white/10 dark:bg-white/[0.04]">
            <div className="mb-2 flex items-center justify-between px-2">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-navyDeep dark:text-white">ताज़ा अपडेट</h2>
              <span className="text-[10px] font-semibold text-brick dark:text-marigold">LATEST</span>
            </div>
            <div className="divide-y divide-line dark:divide-white/10">
              {secondary.map((item) => <NewsCard key={item.id} item={item} variant="compact" />)}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
