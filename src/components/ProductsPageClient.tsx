"use client";

import { ProductCard } from "@/components/ProductCard";
import { useMemo } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { t } from "@/lib/i18n";
import type { Product } from "@/lib/products";
import { useSearchParams } from "next/navigation";

export function ProductsPageClient({ products }: { products: Product[] }) {
  const { lang } = useLanguage();
  const searchParams = useSearchParams();
  const series = (searchParams.get("series") ?? "").trim().toLowerCase();
  const q = (searchParams.get("search") ?? "").trim().toLowerCase();

  const seriesLabel = useMemo(() => {
    if (!series) return null;
    const map: Record<string, { zh: string; en: string }> = {
      apparel: { zh: "服饰", en: "Apparel" },
      accessories: { zh: "配饰", en: "Accessories" },
      hoodies: { zh: "卫衣", en: "Hoodies" },
      tees: { zh: "T恤", en: "Tees" },
      caps: { zh: "帽子", en: "Caps" },
      totes: { zh: "帆布包", en: "Totes" },
    };
    return map[series]?.[lang] ?? series;
  }, [lang, series]);

  const filtered = useMemo(() => {
    let list = products;
    if (series) {
      list = list.filter((p) => p.series.map((s) => s.toLowerCase()).includes(series));
    }
    if (!q) return list;
    return list.filter((p) => {
      const hay = [p.name, p.description, p.tags.join(" "), p.series.join(" ")]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [products, q, series]);

  return (
    <div className="bg-[#050505]">
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:py-14">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-semibold tracking-tight text-white">
              {t(lang, "shop")}
            </h1>
            <p className="text-sm text-zinc-400">
              {seriesLabel
                ? lang === "zh"
                  ? `系列：${seriesLabel}`
                  : `Series: ${seriesLabel}`
                : lang === "zh"
                  ? "用于对齐布局的静态商品列表。"
                  : "Static product list for layout matching."}
            </p>
          </div>

          <div className="text-sm text-zinc-400">
            {lang === "zh"
              ? `${filtered.length}${t(lang, "items")}`
              : `${filtered.length} ${t(lang, "items")}`}
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}

