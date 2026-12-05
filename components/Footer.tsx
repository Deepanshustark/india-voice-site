"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { NewsItem } from "@/lib/data";
import { stateList } from "@/lib/data";
import { DEFAULT_CATEGORIES } from "@/lib/categories";
import { useLanguage } from "./LanguageProvider";
import { ui, categoryLabels, stateLabels } from "@/lib/i18n";

const socials = [
  { label: "Facebook", href: process.env.NEXT_PUBLIC_FACEBOOK_URL || "", path: "M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H9v3h2v6h3v-6h2.5l.5-3H14V9.5c0-.3.2-.5.5-.5Z" },
  { label: "Twitter", href: process.env.NEXT_PUBLIC_X_URL || "", path: "M21 5.9c-.7.3-1.4.5-2.2.6.8-.5 1.4-1.2 1.6-2.2-.7.4-1.6.8-2.4.9A3.7 3.7 0 0 0 12 8.5c0 .3 0 .6.1.8a10.4 10.4 0 0 1-7.6-3.9c-.3.6-.5 1.2-.5 1.9 0 1.3.7 2.5 1.7 3.1-.6 0-1.2-.2-1.7-.5v.1c0 1.8 1.3 3.4 3 3.7-.3.1-.7.1-1 .1-.3 0-.5 0-.7-.1.5 1.5 1.9 2.6 3.6 2.7A7.4 7.4 0 0 1 3 18.4a10.4 10.4 0 0 0 5.7 1.7c6.8 0 10.6-5.7 10.6-10.6v-.5c.7-.5 1.3-1.2 1.7-2Z" },
  { label: "YouTube", href: process.env.NEXT_PUBLIC_YOUTUBE_URL || "", path: "M21.6 8.2a2.8 2.8 0 0 0-2-2C17.9 5.7 12 5.7 12 5.7s-5.9 0-7.6.5a2.8 2.8 0 0 0-2 2C2 9.9 2 12 2 12s0 2.1.4 3.8a2.8 2.8 0 0 0 2 2c1.7.5 7.6.5 7.6.5s5.9 0 7.6-.5a2.8 2.8 0 0 0 2-2c.4-1.7.4-3.8.4-3.8s0-2.1-.4-3.8ZM10 14.6V9.4L14.7 12 10 14.6Z" },
  { label: "Instagram", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "", path: "M12 8.5A3.5 3.5 0 1 0 12 15.5 3.5 3.5 0 0 0 12 8.5Zm0 5.8a2.3 2.3 0 1 1 0-4.6 2.3 2.3 0 0 1 0 4.6ZM16.9 5H7.1A2.1 2.1 0 0 0 5 7.1v9.8A2.1 2.1 0 0 0 7.1 19h9.8a2.1 2.1 0 0 0 2.1-2.1V7.1A2.1 2.1 0 0 0 16.9 5Zm1 11.9c0 .5-.4 1-1 1H7.1c-.5 0-1-.4-1-1V7.1c0-.5.4-1 1-1h9.8c.5 0 1 .4 1 1v9.8ZM16.7 6.9a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8Z" },
];

export default function Footer() {
  const { lang } = useLanguage();
  const t = ui[lang];
  const [categories, setCategories] = useState<string[]>([...DEFAULT_CATEGORIES]);
  const [states, setStates] = useState<string[]>([]);

  useEffect(() => {
    let active = true;
    const loadFooterData = async () => {
      const [categoryResponse, newsResponse] = await Promise.all([
        fetch("/api/categories", { cache: "no-store" }).catch(() => null),
        fetch("/api/news", { cache: "no-store" }).catch(() => null),
      ]);
      if (!active) return;

      try {
        const categoryData = categoryResponse?.ok ? await categoryResponse.json() : null;
        const categoryRows = Array.isArray(categoryData?.categories) ? categoryData.categories : [];
        const names = categoryRows.map((item: any) => typeof item === "string" ? item : item?.name);
        setCategories([...new Set([...DEFAULT_CATEGORIES, ...names.filter((name: unknown): name is string => typeof name === "string" && Boolean(name))])].slice(0, 13));
      } catch {
        setCategories([...DEFAULT_CATEGORIES]);
      }

      try {
        const newsData = newsResponse?.ok ? await newsResponse.json() : null;
        const posts: NewsItem[] = Array.isArray(newsData?.posts) ? newsData.posts : [];
        const stateNames = posts.flatMap((post) => [
          ...(post.categories || []),
          post.category,
          ...stateList.filter((state) => post.areaName?.toLowerCase().includes(state.toLowerCase())),
        ]).filter((name): name is string => stateList.includes(name));
        setStates([...new Set(stateNames)].slice(0, 7));
      } catch {
        setStates([]);
      }
    };
    void loadFooterData();
    return () => { active = false; };
  }, []);

  return (
    <footer className="relative overflow-hidden bg-[#0b1832] text-white/70">
      <div className="mx-auto max-w-wrap px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-5">
          {/* brand + about */}
          <div className="col-span-2 sm:col-span-1">
            <span className="font-serif text-2xl font-extrabold tracking-tight text-white">
              India Voice
            </span>
            <p className="mt-2 max-w-xs text-sm">{t.tagline}</p>
            <div className="mt-4 flex gap-2">
              {socials.map((s) => s.href ? (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition duration-200 hover:-translate-y-0.5 hover:border-marigold hover:bg-marigold hover:text-navyDeep"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </a>
              ) : null)}
            </div>
          </div>

          {/* categories */}
          <div>
            <h3 className="mb-4 text-[10px] font-extrabold uppercase tracking-[.18em] text-marigold/90">
              {t.categoriesHeading}
            </h3>
            <ul className="space-y-2 text-sm">
              {categories.map((c) => (
                <li key={c}>
                  <Link href={`/category/${encodeURIComponent(c)}`} className="hover:text-marigold">
                    {lang === "en" ? categoryLabels[c] ?? c : c}
                  </Link>
                </li>
              ))}
              {categories.length === 0 && <li className="text-white/40">—</li>}
            </ul>
          </div>

          {/* live and services */}
          <div>
            <h3 className="mb-4 text-[10px] font-extrabold uppercase tracking-[.18em] text-marigold/90">India Voice</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/live" className="hover:text-marigold">Live TV</Link></li>
              <li><Link href="/post-grievance" className="hover:text-marigold">Grievance</Link></li>
              <li><Link href="/job-application" className="hover:text-marigold">Join India Voice</Link></li>
              <li><Link href="/branding/individual" className="hover:text-marigold">Individual Branding</Link></li>
              <li><Link href="/branding/organization" className="hover:text-marigold">Organization Branding</Link></li>
            </ul>
          </div>

          {/* state quick links */}
          <div>
            <h3 className="mb-4 text-[10px] font-extrabold uppercase tracking-[.18em] text-marigold/90">
              {t.statesHeading}
            </h3>
            <ul className="space-y-2 text-sm">
              {states.map((st) => (
                <li key={st}>
                  <Link href={`/category/${encodeURIComponent(st)}`} className="hover:text-marigold">
                    {lang === "en" ? stateLabels[st] ?? st : st}
                  </Link>
                </li>
              ))}
              {states.length === 0 && <li className="text-white/40">—</li>}
            </ul>
          </div>

          {/* live coverage */}
          <div className="col-span-2 sm:col-span-1">
            <h3 className="mb-4 text-[10px] font-extrabold uppercase tracking-[.18em] text-marigold/90">Live coverage</h3>
            <p className="text-sm">Watch India Voice broadcasts, special coverage and live updates.</p>
            <Link href="/live" className="mt-4 inline-flex rounded-full bg-marigold px-5 py-2.5 text-sm font-extrabold text-navyDeep shadow-sm transition hover:-translate-y-0.5 hover:bg-white">
              Watch Live TV →
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>{t.rights}</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/live" className="hover:text-marigold">Live TV</Link>
            <Link href="/search" className="hover:text-marigold">Search</Link>
            <Link href="/login" className="hover:text-marigold">{t.login || "Login"}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
