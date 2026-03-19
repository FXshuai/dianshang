import { promises as fs } from "fs";
import path from "path";
import type { Product } from "@/lib/products";
import { products as seedProducts } from "@/lib/products";

type ProductsFile = { products: Product[] };

const DATA_PATH = path.join(process.cwd(), "data", "products.json");

async function ensureFile() {
  try {
    await fs.access(DATA_PATH);
  } catch {
    await fs.mkdir(path.dirname(DATA_PATH), { recursive: true });
    const initial: ProductsFile = { products: [] };
    await fs.writeFile(DATA_PATH, JSON.stringify(initial, null, 2), "utf8");
  }
}

export async function getAllProducts(): Promise<Product[]> {
  await ensureFile();
  const raw = await fs.readFile(DATA_PATH, "utf8");
  const parsed = JSON.parse(raw) as ProductsFile;
  const list = Array.isArray(parsed.products) ? parsed.products : [];
  return list.length ? list : seedProducts;
}

export async function getProductBySlugFromStore(slug: string) {
  const all = await getAllProducts();
  return all.find((p) => p.slug === slug) ?? null;
}

export async function saveAllProducts(products: Product[]) {
  await ensureFile();
  const file: ProductsFile = { products };
  await fs.writeFile(DATA_PATH, JSON.stringify(file, null, 2), "utf8");
}

