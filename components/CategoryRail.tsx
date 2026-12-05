"use client";

import { useRef } from "react";
import NewsCard from "./NewsCard";
import SectionHeading from "./SectionHeading";
import { useLanguage } from "./LanguageProvider";
import type { NewsItem } from "@/lib/data";

export default function CategoryRail({
  title,
  category,
  items,
}: {
  title: string;
  category: string;
  items: NewsItem[];
}) {
  const { lang } = useLanguage();
  const railRef = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => railRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });

  return (
    <section className="mx-auto max-w-wrap px-4 py-8 sm:px-6 lg:py-10">
      <SectionHeading title={title} href={`/category/${encodeURIComponent(category)}`} />
      <div className="relative">
        <div ref={railRef} className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3">
          {items.map((item) => (
            <div key={item.id} className="w-48 flex-none snap-start sm:w-56 lg:w-60">
              <NewsCard item={item} />
            </div>
          ))}
        </div>
        <button
          aria-label={lang === "en" ? "Scroll back" : "पीछे स्क्रॉल करें"}
          onClick={() => scroll(-1)}
          className="absolute -left-4 top-1/3 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-ink shadow-lg transition hover:bg-navyDeep hover:text-white dark:border-white/15 dark:bg-ink dark:text-white lg:flex"
        >‹</button>
        <button
          aria-label={lang === "en" ? "Scroll forward" : "आगे स्क्रॉल करें"}
          onClick={() => scroll(1)}
          className="absolute -right-4 top-1/3 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-ink shadow-lg transition hover:bg-navyDeep hover:text-white dark:border-white/15 dark:bg-ink dark:text-white lg:flex"
        >›</button>
      </div>
    </section>
  );
}
