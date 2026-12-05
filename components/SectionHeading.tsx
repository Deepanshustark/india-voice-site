"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import { ui, sectionTitleTranslations } from "@/lib/i18n";

export default function SectionHeading({
  title,
  href,
}: {
  title: string;
  href?: string;
}) {
  const { lang } = useLanguage();
  const t = ui[lang];
  const displayTitle = lang === "en" ? sectionTitleTranslations[title] ?? title : title;

  return (
    <div className="mb-5 flex items-center justify-between gap-4 border-b border-line pb-3 dark:border-white/10">
      <div className="flex min-w-0 items-center gap-3">
        <span className="h-7 w-1 rounded-full bg-brick dark:bg-marigold" />
        <h2 className="truncate font-serif text-xl font-bold tracking-tight text-navyDeep dark:text-white sm:text-2xl">
          {displayTitle}
        </h2>
      </div>
      {href && (
        <Link
          href={href}
          className="group inline-flex flex-none items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-bold text-navyDeep shadow-sm transition hover:border-brick hover:bg-brick hover:text-white dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-marigold dark:hover:bg-marigold dark:hover:text-navyDeep"
        >
          {t.readMore}
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
        </Link>
      )}
    </div>
  );
}
