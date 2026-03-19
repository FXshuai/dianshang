import { ProductsPageClient } from "@/components/ProductsPageClient";
import { getAllProducts } from "@/lib/productStore";
import { Suspense } from "react";

export const metadata = {
  title: "Shop · OwnPanda",
};

export default async function ProductsPage() {
  const products = await getAllProducts();
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-7xl px-4 py-10 text-zinc-300">
          Loading…
        </div>
      }
    >
      <ProductsPageClient products={products} />
    </Suspense>
  );
}

