"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCurrency } from "@/components/CurrencyProvider";
import { JoinModal } from "@/components/JoinModal";
import { useLanguage } from "@/components/LanguageProvider";
import { t } from "@/lib/i18n";

const nav = [
  { href: "/products", zh: "淘宝链接", en: "Taobao Link" },
  { href: "/products", zh: "服饰", en: "Apparel" },
  { href: "/products", zh: "配饰", en: "Accessories" },
  { href: "/products", zh: "鞋靴", en: "Shoes" },
  { href: "/products", zh: "搬运货", en: "Moving Goods" },
  { href: "/products", zh: "高品质商品", en: "High-Quality Commodity" },
  { href: "/products", zh: "女生专区", en: "Girls' Products Zone" },
] as const;

function normalizeQuery(input: string) {
  return input
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[-_]/g, " ");
}

function detectSeries(input: string): string | null {
  const q = normalizeQuery(input);
  if (!q) return null;

  // direct matches
  const direct: Record<string, string> = {
    apparel: "apparel",
    clothing: "apparel",
    clothes: "apparel",
    accessories: "accessories",
    accessory: "accessories",
    hoodies: "hoodies",
    hoodie: "hoodies",
    sweatshirt: "hoodies",
    sweatshirts: "hoodies",
    tees: "tees",
    tee: "tees",
    "t shirt": "tees",
    tshirt: "tees",
    tshirts: "tees",
    caps: "caps",
    cap: "caps",
    hat: "caps",
    hats: "caps",
    totes: "totes",
    tote: "totes",
    bag: "totes",
    bags: "totes",
  };
  if (direct[q]) return direct[q];

  // contains matches (Chinese + loose English)
  const contains: Array<[RegExp, string]> = [
    [/配饰|饰品|配件/, "accessories"],
    [/服饰|衣服|服装/, "apparel"],
    [/卫衣|连帽|帽衫/, "hoodies"],
    [/t恤|短袖|长袖|tee|t\s*shirt|tshirt/, "tees"],
    [/帽子|cap|hat/, "caps"],
    [/帆布包|包袋|tote|totes|bag|bags/, "totes"],
  ];
  for (const [re, series] of contains) {
    if (re.test(q)) return series;
  }

  return null;
}

export function SiteHeader() {
  const [joinOpen, setJoinOpen] = useState(false);
  const { currency, setCurrency } = useCurrency();
  const { lang, setLang } = useLanguage();
  const router = useRouter();
  const [q, setQ] = useState("");

  const onSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = q.trim();
    if (!trimmed) return;
    const series = detectSeries(trimmed);
    if (series) {
      router.push(`/products?series=${encodeURIComponent(series)}`);
      return;
    }
    router.push(`/products?search=${encodeURIComponent(trimmed)}`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-orange-400/10 bg-[#050505]/85 backdrop-blur supports-[backdrop-filter]:bg-[#050505]/70 shadow-[0_0_35px_rgba(255,138,0,0.12)]">
      <div className="mx-auto flex h-14 w-full max-w-7xl items-center gap-6 px-4">
        <Link
          href="/"
          className="flex items-center gap-3 font-semibold"
          aria-label="Panda Store"
        >
          <span className="text-lg font-extrabold tracking-tight text-orange-400">
            PANDA
          </span>
          <span className="hidden text-[10px] font-semibold tracking-widest text-orange-200/80 sm:inline">
            品牌店铺
          </span>
        </Link>

        <div className="hidden flex-1 md:block">
          <form onSubmit={onSearchSubmit} className="relative">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t(lang, "searchPlaceholder")}
              className="h-8 w-full rounded-full bg-[#0b0b0b] px-4 pr-12 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 neon-outline"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-black/30 text-zinc-200 hover:border-orange-400/40"
              aria-label="Search"
              title="Search"
            >
              ⌕
            </button>
          </form>
        </div>

        <nav className="hidden items-center gap-6 text-[13px] text-zinc-200 md:flex">
          {nav.map((item) => (
            <Link
              key={`${item.zh}-${item.en}`}
              href={item.href}
              className="whitespace-nowrap transition-colors hover:text-white"
            >
              {lang === "zh" ? item.zh : item.en}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-5 text-[13px] text-zinc-300">
          <button
            onClick={() => setJoinOpen(true)}
            className="hidden items-center gap-1 text-[13px] text-zinc-300 hover:text-white sm:inline-flex"
          >
            {t(lang, "join")}
          </button>
          <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-black/30 p-1 text-[12px] sm:inline-flex">
            <button
              onClick={() => setCurrency("USD")}
              className={`rounded-full px-2 py-1 transition ${
                currency === "USD"
                  ? "bg-orange-500 text-black"
                  : "text-zinc-300 hover:text-white"
              }`}
            >
              USD
            </button>
            <button
              onClick={() => setCurrency("EUR")}
              className={`rounded-full px-2 py-1 transition ${
                currency === "EUR"
                  ? "bg-orange-500 text-black"
                  : "text-zinc-300 hover:text-white"
              }`}
            >
              EUR
            </button>
          </div>
          <button className="hidden sm:inline-flex items-center gap-1 hover:text-white">
            ♥ <span className="text-xs">{t(lang, "favorites")}</span>
          </button>
          <button className="hidden sm:inline-flex items-center gap-1 hover:text-white">
            🛒 <span className="text-xs">{t(lang, "cart")}</span>
          </button>
          <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-black/30 p-1 text-[12px] sm:inline-flex">
            <button
              onClick={() => setLang("zh")}
              className={`rounded-full px-2 py-1 transition ${
                lang === "zh"
                  ? "bg-orange-500 text-black"
                  : "text-zinc-300 hover:text-white"
              }`}
            >
              中文
            </button>
            <button
              onClick={() => setLang("en")}
              className={`rounded-full px-2 py-1 transition ${
                lang === "en"
                  ? "bg-orange-500 text-black"
                  : "text-zinc-300 hover:text-white"
              }`}
            >
              EN
            </button>
          </div>
          <button className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#0b0b0b] hover:border-orange-400/40">
            👤
          </button>

          {/* extra icons to make the bar feel more "full" */}
          <button
            type="button"
            aria-label="Support"
            className="hidden h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#0b0b0b] text-zinc-200 hover:border-orange-400/40 md:inline-flex"
            title={lang === "zh" ? "支持" : "Support"}
          >
            ?
          </button>
          <button
            type="button"
            aria-label="Help"
            className="hidden h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#0b0b0b] text-zinc-200 hover:border-orange-400/40 md:inline-flex"
            title={lang === "zh" ? "帮助" : "Help"}
          >
            !
          </button>
        </div>
      </div>

      <JoinModal open={joinOpen} onClose={() => setJoinOpen(false)} />
    </header>
  );
}

