"use client";

import { useMemo, useRef, useState } from "react";
import type { NewsItem } from "@/lib/data";
import NewsCard from "./NewsCard";
import SectionHeading from "./SectionHeading";
import { useLanguage } from "./LanguageProvider";
import { ui, stateLabels } from "@/lib/i18n";
import { stateList } from "@/lib/data";

export default function StateNews({ posts }: { posts: NewsItem[] }) {
  const { lang } = useLanguage();
  const t = ui[lang];
  const states = useMemo(() => {
    const found = new Set<string>();
    for (const post of posts) {
      if (post.areaName && stateList.includes(post.areaName)) found.add(post.areaName);
      for (const category of post.categories || []) {
        if (stateList.includes(category)) found.add(category);
      }
      if (stateList.includes(post.category)) found.add(post.category);
    }
    return stateList.filter((state) => found.has(state));
  }, [posts]);
  const [active, setActive] = useState("");
  const railRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const selectedState = active && states.includes(active) ? active : states[0];
  const items = posts.filter((post) =>
    post.areaName === selectedState || post.category === selectedState || post.categories?.includes(selectedState),
  );
  const activeLabel = lang === "en" ? stateLabels[selectedState] ?? selectedState : selectedState;

  if (!states.length) return null;

  const scrollRail = (dir: 1 | -1) => {
    railRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };
  const selectState = (state: string) => {
    setActive(state);
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <section className="border-y border-line bg-white dark:border-white/10 dark:bg-ink">
      <div className="mx-auto max-w-wrap px-4 py-10 sm:px-6">
        <SectionHeading title="राज्यवार खबरें" />
        <div className="relative mb-9">
          <div ref={railRef} role="tablist" aria-label="राज्य चुनें" className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1">
            {states.map((state) => {
              const isActive = state === selectedState;
              return (
                <button key={state} role="tab" aria-selected={isActive} onClick={() => selectState(state)} className={`relative h-24 w-36 flex-none snap-start rounded-lg border-2 p-3 text-left transition sm:h-28 sm:w-40 ${isActive ? "border-marigold bg-navyDeep text-white" : "border-line bg-paper text-navyDeep hover:border-navy/30 dark:border-white/15 dark:bg-white/5 dark:text-white"}`}>
                  <span className="absolute inset-x-3 bottom-3 text-sm font-semibold leading-tight">{lang === "en" ? stateLabels[state] ?? state : state}</span>
                </button>
              );
            })}
          </div>
          <button aria-label="पीछे स्क्रॉल करें" onClick={() => scrollRail(-1)} className="absolute -left-3 top-1/2 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-ink shadow-sm dark:border-white/15 dark:bg-ink dark:text-white lg:flex">‹</button>
          <button aria-label="आगे स्क्रॉल करें" onClick={() => scrollRail(1)} className="absolute -right-3 top-1/2 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-ink shadow-sm dark:border-white/15 dark:bg-ink dark:text-white lg:flex">›</button>
        </div>
        <div ref={resultsRef} className="scroll-mt-24">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-brick dark:text-marigold">{t.stateNewsOf(activeLabel)}</h3>
          <div className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 lg:grid-cols-4">
            {items.map((item) => <NewsCard key={item.id} item={item} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
