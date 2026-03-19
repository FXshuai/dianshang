"use client";

import Link from "next/link";
import Image from "next/image";
import { FloatingActions } from "@/components/FloatingActions";
import { ProductCard } from "@/components/ProductCard";
import { useLanguage } from "@/components/LanguageProvider";
import { t } from "@/lib/i18n";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { Product } from "@/lib/products";

const categories = [
  // Keep exactly 10 items so the layout becomes 2 rows x 5 buttons.
  { name: { zh: "外套", en: "Jackets" }, icon: "🧥", series: "hoodies" },
  { name: { zh: "T恤", en: "Tee" }, icon: "👕", series: "tees" },
  { name: { zh: "卫衣", en: "Hoodie" }, icon: "🧸", series: "hoodies" },
  { name: { zh: "帽子", en: "Cap" }, icon: "🧢", series: "caps" },
  { name: { zh: "包袋", en: "Bags" }, icon: "🎒", series: "totes" },

  { name: { zh: "配饰", en: "Accessories" }, icon: "🧷", series: "accessories" },
  { name: { zh: "服饰", en: "Apparel" }, icon: "👟", series: "apparel" },
  { name: { zh: "帽子", en: "Caps" }, icon: "👚", series: "caps" },
  { name: { zh: "帆布包", en: "Tote" }, icon: "👜", series: "totes" },
  { name: { zh: "更多 >", en: "More >" }, icon: "", series: null },
] as const;

export default function Home() {
  const { lang } = useLanguage();
  const router = useRouter();
  const [heroSearch, setHeroSearch] = useState("");
  const [allProducts, setAllProducts] = useState<Product[]>([]);

  const heroSearchSubmit = () => {
    const trimmed = heroSearch.trim();
    if (!trimmed) return;
    router.push(`/products?search=${encodeURIComponent(trimmed)}`);
  };

  const albumSteps = [
    { titleKey: "step1Title" as const, descKey: "step1Desc" as const, no: 1 },
    { titleKey: "step2Title" as const, descKey: "step2Desc" as const, no: 2 },
    { titleKey: "step3Title" as const, descKey: "step3Desc" as const, no: 3 },
    { titleKey: "step4Title" as const, descKey: "step4Desc" as const, no: 4 },
    { titleKey: "step5Title" as const, descKey: "step5Desc" as const, no: 5 },
  ];

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/products", { cache: "no-store" });
        const data = (await res.json()) as { products?: Product[] };
        if (cancelled) return;
        setAllProducts(Array.isArray(data.products) ? data.products : []);
      } catch {
        // ignore
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const hotProducts = useMemo(() => allProducts.slice(0, 8), [allProducts]);
  const bannerProducts = useMemo(() => allProducts.slice(0, 3), [allProducts]);

  return (
    <div className="relative bg-[#050505] overflow-hidden">
      <FloatingActions />

      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,138,0,0.18),transparent_60%),linear-gradient(180deg,rgba(120,70,30,0.45),#050505_60%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-[repeating-linear-gradient(to_right,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_38px),repeating-linear-gradient(to_top,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_30px)] opacity-20" />

        <div className="mx-auto w-full max-w-7xl px-4 pb-10 pt-6 sm:pt-10">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              {t(lang, "albumTitle")}
            </h1>

            <div className="relative mx-auto mt-7 h-56 max-w-4xl">
              {/* Simple box illustration placeholder */}
              <div className="absolute left-1/2 top-6 h-28 w-28 -translate-x-1/2 rounded-2xl border border-white/10 bg-white/5 shadow-[0_0_80px_rgba(0,0,0,0.5)]" />
              <div className="absolute left-[42%] top-12 h-28 w-28 rotate-[-10deg] rounded-2xl border border-white/10 bg-white/5" />
              <div className="absolute left-[55%] top-14 h-28 w-28 rotate-[8deg] rounded-2xl border border-white/10 bg-white/5" />
              <div className="absolute left-[49%] top-0 h-28 w-28 rounded-2xl border border-orange-400/15 bg-orange-400/5" />

              {/* Timeline (1~5) */}
              <div className="absolute inset-x-0 bottom-6 mx-auto w-[92%]">
                <div className="relative">
                  <div className="absolute left-0 top-5 h-1 w-full rounded-full bg-orange-500/40 shadow-[0_0_26px_rgba(255,138,0,0.55)]" />
                  <div className="flex items-start justify-between gap-2">
                    {albumSteps.map((s) => (
                      <div key={s.titleKey} className="w-0 flex-1 text-left">
                        <div className="flex items-center gap-2">
                          <div className="neon-circle flex h-12 w-12 items-center justify-center rounded-full border border-orange-400/35 bg-[#050505]/70 shadow-[0_0_26px_rgba(255,138,0,0.25)]">
                            <span className="text-[13px] font-extrabold text-orange-200">
                              {s.no}
                            </span>
                          </div>
                        </div>
                        <div className="mt-2 text-[11.5px] font-semibold uppercase tracking-wide text-zinc-100">
                          {t(lang, s.titleKey)}
                        </div>
                        <div className="mt-1 line-clamp-3 text-[10.5px] leading-5 text-zinc-400">
                          {t(lang, s.descKey)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

        <div className="mx-auto max-w-4xl">
            <form
              className="relative"
              onSubmit={(e) => {
                e.preventDefault();
                heroSearchSubmit();
              }}
            >
              <input
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
            className="h-12 w-full rounded-full bg-[#0b0b0b] px-6 pr-16 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 neon-outline"
                placeholder={t(lang, "pasteLinkPlaceholder")}
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/30 text-zinc-200 hover:border-orange-400/40"
                title={lang === "zh" ? "搜索" : "Search"}
              >
                ⌕
              </button>
            </form>

            {/* 10 circle categories => 2 rows x 5 */}
            <div className="mt-8 grid grid-cols-5 gap-4 sm:gap-x-5 sm:gap-y-6">
              {categories.map((c) => (
                <button
                  key={c.name.en}
                  type="button"
                  className="group flex flex-col items-center gap-2 text-center"
                  onClick={() => {
                    if (!c.series) {
                      router.push("/products");
                      return;
                    }
                    router.push(`/products?series=${encodeURIComponent(c.series)}`);
                  }}
                >
                  <div className="neon-circle relative flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-[#0b0b0b] text-[18px] text-zinc-100 group-hover:border-orange-400/40">
                    <span className="select-none">{c.icon || "⋯"}</span>
                  </div>
                  <div className="text-[11px] text-zinc-400">{c.name[lang]}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0b]">
            <div className="relative h-32 sm:h-40">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,138,0,0.25),transparent_55%),radial-gradient(circle_at_80%_60%,rgba(34,197,94,0.18),transparent_60%)]" />
              <div className="absolute inset-0 flex items-center justify-between gap-6 px-6">
                <div className="space-y-2">
                  <div className="text-xs text-zinc-400">
                    {t(lang, "recommended")}
                  </div>
                  <div className="text-2xl font-semibold tracking-tight text-white">
                    {t(lang, "recommendedHot")}
                  </div>
                  <Link
                    href="/products"
                    className="inline-flex h-9 items-center justify-center rounded-md bg-fuchsia-600 px-4 text-sm font-medium text-white hover:bg-fuchsia-500"
                  >
                    {t(lang, "shopNow")}
                  </Link>
                </div>
                <div className="hidden items-center gap-3 sm:flex">
                  {bannerProducts.length ? (
                    bannerProducts.map((p) => (
                      <div
                        key={p.slug}
                        className="relative h-24 w-24 overflow-hidden rounded-xl border border-white/10 bg-black/30"
                      >
                        <Image
                          alt={p.image.alt}
                          src={p.image.src}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))
                  ) : (
                    <>
                      <div className="relative h-24 w-24 overflow-hidden rounded-xl border border-white/10 bg-black/30" />
                      <div className="relative h-24 w-24 overflow-hidden rounded-xl border border-white/10 bg-black/30" />
                      <div className="relative h-24 w-24 overflow-hidden rounded-xl border border-white/10 bg-black/30" />
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-14">
        <div className="mb-5 text-sm font-semibold text-white">
          {t(lang, "hotZone")}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {hotProducts.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
