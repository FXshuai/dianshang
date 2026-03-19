"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { Price } from "@/components/Price";
import { useLanguage } from "@/components/LanguageProvider";
import { t } from "@/lib/i18n";
import { useBuyNow } from "@/components/BuyNowModalProvider";

export function ProductCard({ product }: { product: Product }) {
  const { lang } = useLanguage();
  const { openBuyNow } = useBuyNow();

  return (
    <div className="group relative rounded-3xl border border-orange-400/30 bg-[#0b0b0b] p-4 shadow-[0_0_0_1px_rgba(255,138,0,0.22),0_0_28px_rgba(255,138,0,0.22),0_18px_60px_rgba(0,0,0,0.65)] transition hover:-translate-y-0.5 hover:border-orange-400/50 hover:shadow-[0_0_0_1px_rgba(255,138,0,0.28),0_0_36px_rgba(255,138,0,0.28),0_18px_70px_rgba(0,0,0,0.70)]">
      <Link
        href={`/products/${product.slug}`}
        className="block focus:outline-none"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#0b0b0b]">
          <Image
            src={product.image.src}
            alt={product.image.alt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.14),transparent_55%)]" />
          <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10),inset_0_26px_60px_rgba(0,0,0,0.75)]" />
        </div>
      </Link>

      <div className="mt-4 space-y-3">
        <Link
          href={`/products/${product.slug}`}
          className="block text-[13px] font-medium leading-5 text-zinc-100 line-clamp-2 hover:underline"
        >
          {product.name}
        </Link>

        <div className="flex items-center gap-2 text-xs">
          <Price
            usd={product.price}
            className="font-semibold text-orange-400 drop-shadow-[0_0_10px_rgba(255,138,0,0.25)]"
          />
          {typeof product.compareAtPrice === "number" && (
            <Price
              usd={product.compareAtPrice}
              className="text-zinc-300/80 line-through"
            />
          )}
        </div>

        <div className="flex items-center gap-3 pt-1">
          <span className="inline-flex h-8 min-w-16 items-center justify-center rounded-lg border border-orange-400/60 bg-black px-4 text-[12px] font-semibold text-orange-300 shadow-[0_0_0_1px_rgba(255,138,0,0.10),0_0_18px_rgba(255,138,0,0.12)]">
            {t(lang, "qc")}
          </span>
          <button
            type="button"
            onClick={() => openBuyNow({ slug: product.slug, buyLinks: product.buyLinks })}
            className="inline-flex h-8 flex-1 items-center justify-center rounded-lg bg-[#ff8a00] px-4 text-[12px] font-semibold text-black shadow-[0_0_22px_rgba(255,138,0,0.22)] hover:brightness-110"
          >
            {t(lang, "buyNow")}
          </button>
        </div>
      </div>
    </div>
  );
}

