"use client";

import Link from "next/link";
import { useEffect, useId } from "react";
import type { Platform } from "@/lib/platforms";
import { buildPlatformLink, platforms } from "@/lib/platforms";
import { useLanguage } from "@/components/LanguageProvider";

function Icon({ id }: { id: Platform["id"] }) {
  const color: Record<Platform["id"], string> = {
    oopbuy: "#ff4d4f",
    hoobuy: "#fa8c16",
    acbuy: "#36cfc9",
    allchinabuy: "#52c41a",
    cssbuy: "#13c2c2",
    kameymall: "#fadb14",
    joyagoo: "#a0d911",
    mulebuy: "#1677ff",
    kakobuy: "#722ed1",
    ponybuy: "#eb2f96",
  };
  return (
    <span
      className="inline-flex h-7 w-7 items-center justify-center rounded-md"
      style={{ backgroundColor: color[id] }}
    >
      <span className="text-[10px] font-extrabold text-black/80">
        {id.slice(0, 2).toUpperCase()}
      </span>
    </span>
  );
}

export function BuyNowModal({
  open,
  productSlug,
  buyLinks,
  onClose,
}: {
  open: boolean;
  productSlug: string;
  buyLinks?: Record<string, string>;
  onClose: () => void;
}) {
  const { lang } = useLanguage();
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <button
        className="absolute inset-0 bg-black/70"
        aria-label="Close"
        onClick={onClose}
      />

      <div className="relative w-full max-w-[560px] rounded-2xl bg-white p-5 shadow-[0_40px_120px_rgba(0,0,0,0.75)]">
        <div className="flex items-start justify-between gap-4">
          <div
            id={titleId}
            className="text-base font-semibold tracking-tight text-zinc-900"
          >
            {lang === "zh" ? "选择购买平台" : "Choose a platform"}
          </div>
          <button
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-zinc-700 hover:bg-zinc-50"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="mt-3 max-h-[62vh] overflow-auto pr-1">
          <div className="grid gap-2.5">
            {platforms.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-black/10 px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <Icon id={p.id} />
                  <div className="text-sm font-medium text-zinc-900">
                    {p.name}
                  </div>
                </div>

                <Link
                  href={
                    buyLinks?.[p.id] ??
                    buildPlatformLink(p.baseUrl, productSlug)
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center justify-center rounded-full bg-[#ff4d4f] px-5 text-xs font-semibold text-white shadow-[0_10px_24px_rgba(255,77,79,0.25)] hover:brightness-110"
                >
                  Buy Now
                </Link>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-4 text-center text-[11px] text-zinc-500">
          {lang === "zh"
            ? "打开后在新标签页跳转到购买平台。"
            : "Opens in a new tab to the purchase platform."}
        </div>
      </div>
    </div>
  );
}

