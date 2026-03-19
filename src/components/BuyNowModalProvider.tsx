"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { BuyNowModal } from "@/components/BuyNowModal";
import type { Product } from "@/lib/products";

type BuyNowContextValue = {
  openBuyNow: (product: Pick<Product, "slug" | "buyLinks">) => void;
  closeBuyNow: () => void;
};

const BuyNowContext = createContext<BuyNowContextValue | null>(null);

export function BuyNowModalProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [productSlug, setProductSlug] = useState<string>("");
  const [buyLinks, setBuyLinks] = useState<Product["buyLinks"]>({});

  const value = useMemo<BuyNowContextValue>(
    () => ({
      openBuyNow: (product) => {
        setProductSlug(product.slug);
        setBuyLinks(product.buyLinks ?? {});
        setOpen(true);
      },
      closeBuyNow: () => setOpen(false),
    }),
    []
  );

  return (
    <BuyNowContext.Provider value={value}>
      {children}
      <BuyNowModal
        open={open}
        productSlug={productSlug}
        buyLinks={buyLinks}
        onClose={() => setOpen(false)}
      />
    </BuyNowContext.Provider>
  );
}

export function useBuyNow() {
  const ctx = useContext(BuyNowContext);
  if (!ctx) throw new Error("useBuyNow must be used within BuyNowModalProvider");
  return ctx;
}

