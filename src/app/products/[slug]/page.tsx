import { notFound } from "next/navigation";
import { getProductBySlugFromStore } from "@/lib/productStore";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return [];
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlugFromStore(slug);
  if (!product) notFound();

  return <ProductDetailClient product={product} />;
}

