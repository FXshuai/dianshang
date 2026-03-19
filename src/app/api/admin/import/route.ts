import { NextResponse } from "next/server";
import path from "path";
import { promises as fs } from "fs";
import type { Product } from "@/lib/products";
import { saveAllProducts } from "@/lib/productStore";

export const runtime = "nodejs";

function safeBasename(name: string) {
  return path.basename(name).replace(/[^a-zA-Z0-9._-]/g, "_");
}

function isNumber(n: unknown): n is number {
  return typeof n === "number" && Number.isFinite(n);
}

function toStringArray(v: unknown): string[] {
  if (!Array.isArray(v)) return [];
  return v.filter((x) => typeof x === "string").map((s) => s.trim()).filter(Boolean);
}

function toBuyLinks(v: unknown): Record<string, string> | undefined {
  if (!v || typeof v !== "object") return undefined;
  const out: Record<string, string> = {};
  for (const [k, val] of Object.entries(v as Record<string, unknown>)) {
    if (typeof val === "string" && val.trim()) out[k] = val.trim();
  }
  return Object.keys(out).length ? out : undefined;
}

function validateProducts(input: unknown): Product[] {
  if (!Array.isArray(input)) throw new Error("products must be an array");
  const slugs = new Set<string>();

  return input.map((raw, idx) => {
    if (!raw || typeof raw !== "object") throw new Error(`row ${idx}: invalid object`);
    const r = raw as Record<string, unknown>;

    const slug = String(r.slug ?? "").trim();
    if (!slug) throw new Error(`row ${idx}: slug required`);
    if (slugs.has(slug)) throw new Error(`row ${idx}: duplicate slug ${slug}`);
    slugs.add(slug);

    const name = String(r.name ?? "").trim();
    if (!name) throw new Error(`row ${idx}: name required`);

    const price = Number(r.price);
    if (!isNumber(price)) throw new Error(`row ${idx}: price must be a number`);

    const compareAtPrice =
      r.compareAtPrice === undefined || r.compareAtPrice === null
        ? undefined
        : Number(r.compareAtPrice);
    if (
      compareAtPrice !== undefined &&
      (!isNumber(compareAtPrice) || compareAtPrice < price)
    ) {
      // allow but keep validation simple: compareAtPrice must be >= price
      throw new Error(`row ${idx}: compareAtPrice must be >= price`);
    }

    const description = String(r.description ?? "").trim();
    const tags = toStringArray(r.tags);
    const series = toStringArray(r.series);

    const imageSrc = String(r.imageSrc ?? "").trim();
    const imageAlt = String(r.imageAlt ?? name).trim();
    if (!imageSrc) throw new Error(`row ${idx}: imageSrc required`);

    const buyLinks = toBuyLinks(r.buyLinks);

    return {
      slug,
      name,
      price,
      compareAtPrice,
      description,
      tags,
      series,
      image: { src: imageSrc, alt: imageAlt },
      buyLinks,
    };
  });
}

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const jsonFile = form.get("products");
    if (!(jsonFile instanceof File)) {
      return NextResponse.json(
        { error: "Missing products JSON file (field name: products)" },
        { status: 400 }
      );
    }

    const jsonText = await jsonFile.text();
    const parsed = JSON.parse(jsonText) as unknown;
    let products = validateProducts(parsed);

    // Handle images: if user uploads images, we save them and rewrite imageSrc when matched by filename.
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadDir, { recursive: true });

    const imageFiles = form.getAll("images").filter((f) => f instanceof File) as File[];
    const saved: Record<string, string> = {};

    for (const f of imageFiles) {
      const safeName = safeBasename(f.name);
      const buf = Buffer.from(await f.arrayBuffer());
      const dest = path.join(uploadDir, safeName);
      await fs.writeFile(dest, buf);
      saved[f.name] = `/uploads/${safeName}`;
      saved[safeName] = `/uploads/${safeName}`;
    }

    products = products.map((p) => {
      const maybe = saved[p.image.src] || saved[path.basename(p.image.src)];
      if (!maybe) return p;
      return { ...p, image: { ...p.image, src: maybe } };
    });

    await saveAllProducts(products);
    return NextResponse.json({ ok: true, count: products.length });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Import failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

