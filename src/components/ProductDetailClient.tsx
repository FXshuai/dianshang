"use client";

import Image from "next/image";
import Link from "next/link";
import { Price } from "@/components/Price";
import { useLanguage } from "@/components/LanguageProvider";
import { t } from "@/lib/i18n";
import type { Product } from "@/lib/products";
import { useBuyNow } from "@/components/BuyNowModalProvider";

export function ProductDetailClient({ product }: { product: Product }) {
  const { lang } = useLanguage();
  const { openBuyNow } = useBuyNow();

  return (
    <div className="bg-[#050505]">
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:py-14">
        <div className="mb-6 text-sm text-zinc-400">
          <Link
            href="/products"
            className="hover:text-white hover:underline"
          >
            {t(lang, "shop")}
          </Link>{" "}
          <span className="px-2">/</span>
          <span className="text-zinc-100">{product.name}</span>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-orange-400/20 bg-[#0b0b0b] shadow-[0_0_0_1px_rgba(255,138,0,0.12),0_0_30px_rgba(0,0,0,0.6)]">
            <Image
              src={product.image.src}
              alt={product.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
            <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10),inset_0_26px_60px_rgba(0,0,0,0.75)]" />
          </div>

          <div className="space-y-5">
            <div className="space-y-2">
              <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {product.name}
              </h1>
              <div className="flex items-end gap-3">
                <Price
                  usd={product.price}
                  className="text-xl font-semibold text-orange-400"
                />
                {typeof product.compareAtPrice === "number" && (
                  <Price
                    usd={product.compareAtPrice}
                    className="text-sm text-zinc-300/80 line-through"
                  />
                )}
              </div>
            </div>

            <p className="max-w-prose text-sm leading-6 text-zinc-300">
              {product.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-black/30 px-2 py-0.5 text-[11px] text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
              <div className="text-sm font-medium text-white">
                {t(lang, "options")}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-zinc-300">
                  {t(lang, "size")}: {lang === "zh" ? "均码" : "One size"}
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-zinc-300">
                  {t(lang, "color")}: {lang === "zh" ? "默认" : "Default"}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button className="inline-flex h-11 flex-1 items-center justify-center rounded-full bg-[#ff8a00] px-6 text-sm font-semibold text-black shadow-[0_0_22px_rgba(255,138,0,0.22)] hover:brightness-110">
                {t(lang, "addToCart")}
              </button>
              <button
                type="button"
                onClick={() => openBuyNow({ slug: product.slug, buyLinks: product.buyLinks })}
                className="inline-flex h-11 flex-1 items-center justify-center rounded-full border border-orange-400/40 bg-black/30 px-6 text-sm font-semibold text-orange-200 hover:border-orange-400/60"
              >
                {t(lang, "buyNow")}
              </button>
            </div>

            <div className="grid gap-3 pt-2 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                <div className="text-sm font-medium text-white">
                  {t(lang, "shipping")}
                </div>
                <div className="mt-1 text-xs leading-5 text-zinc-400">
                  {t(lang, "shippingTime")}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                <div className="text-sm font-medium text-white">
                  {t(lang, "returns")}
                </div>
                <div className="mt-1 text-xs leading-5 text-zinc-400">
                  {t(lang, "returnsWindow")}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                <div className="text-sm font-medium text-white">
                  {t(lang, "support")}
                </div>
                <div className="mt-1 text-xs leading-5 text-zinc-400">
                  {t(lang, "supportDesc")}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

