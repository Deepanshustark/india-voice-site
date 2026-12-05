"use client";

import Link from "next/link";
import type { NewsItem } from "@/lib/data";
import { useLanguage } from "./LanguageProvider";
import { categoryLabels } from "@/lib/i18n";
import SafeImage from "./SafeImage";

type Variant = "lead" | "default" | "compact";

function CategoryTag({ label }: { label: string }) {
  return (
    <span className="inline-flex w-fit items-center rounded-full bg-brick px-3 py-1 text-[10px] font-bold tracking-wide text-white shadow-sm dark:bg-marigold dark:text-navyDeep">
      {label}
    </span>
  );
}

export default function NewsCard({
  item,
  variant = "default",
  priority = false,
}: {
  item: NewsItem;
  variant?: Variant;
  priority?: boolean;
}) {
  const { lang } = useLanguage();
  const title = item.title;
  const excerpt = item.excerpt;
  const category = lang === "en" ? categoryLabels[item.category] ?? item.category : item.category;
  const href = item.href && item.href !== "#" ? item.href : item.slug ? `/article/${encodeURIComponent(item.slug)}` : "/";

  if (variant === "compact") {
    return (
      <Link href={href} className="group flex gap-3 rounded-xl p-2 transition hover:bg-white dark:hover:bg-white/5">
        <span className="relative h-[76px] w-28 flex-none overflow-hidden rounded-lg bg-paperDim dark:bg-white/10">
          <SafeImage src={item.image} alt="" fill sizes="112px" className="object-cover transition duration-500 group-hover:scale-105" />
        </span>
        <span className="min-w-0 py-1">
          <span className="mb-1 block text-[10px] font-bold uppercase tracking-wide text-brick dark:text-marigold">{category}</span>
          <span className="block text-sm font-semibold leading-snug text-ink transition group-hover:text-brick dark:text-white dark:group-hover:text-marigold line-clamp-3">{title}</span>
          <span className="mt-1 block text-[10px] text-ink/45 dark:text-white/40">{item.date}</span>
        </span>
      </Link>
    );
  }

  if (variant === "lead") {
    return (
      <Link href={href} className="group block overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl dark:bg-white/5 dark:ring-white/10">
        <span className="relative block aspect-[16/10] w-full overflow-hidden bg-paperDim dark:bg-white/10 sm:aspect-[16/9]">
          <SafeImage src={item.image} alt={title} fill priority={priority} sizes="(min-width: 1024px) 760px, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
          <span className="absolute left-5 top-5"><CategoryTag label={category} /></span>
          <span className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
            <span className="block max-w-3xl font-serif text-2xl font-bold leading-tight text-white drop-shadow sm:text-3xl lg:text-4xl">{title}</span>
            <span className="mt-3 block max-w-2xl text-sm leading-relaxed text-white/80 line-clamp-2">{excerpt}</span>
            <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-white">{item.date}<span className="text-marigold">•</span><span className="text-marigold">पूरी खबर पढ़ें →</span></span>
          </span>
        </span>
      </Link>
    );
  }

  return (
    <Link href={href} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brick/30 hover:shadow-xl dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-marigold/30">
      <span className="relative block aspect-[3/2] w-full overflow-hidden bg-paperDim dark:bg-white/10">
        <SafeImage src={item.image} alt={title} fill sizes="(min-width: 1024px) 280px, (min-width: 640px) 35vw, 65vw" className="object-cover transition duration-700 group-hover:scale-105" />
        <span className="absolute left-3 top-3"><CategoryTag label={category} /></span>
      </span>
      <span className="flex flex-1 flex-col p-3.5 sm:p-4">
        <span className="line-clamp-3 text-sm font-bold leading-relaxed text-navyDeep transition group-hover:text-brick dark:text-white dark:group-hover:text-marigold sm:text-[15px]">{title}</span>
        {excerpt ? <span className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink/60 dark:text-white/55">{excerpt}</span> : null}
        <span className="mt-auto flex items-center justify-between gap-2 pt-4 text-[10px] text-ink/45 dark:text-white/40"><span>{item.date}</span><span className="font-bold text-brick transition group-hover:translate-x-1 dark:text-marigold">पढ़ें →</span></span>
      </span>
    </Link>
  );
}
