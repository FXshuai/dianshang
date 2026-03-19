"use client";

import { useState } from "react";

export default function AdminImportPage() {
  const [productsFile, setProductsFile] = useState<File | null>(null);
  const [images, setImages] = useState<File[]>([]);
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState(false);

  async function onSubmit() {
    setResult("");
    if (!productsFile) {
      setResult("请选择 products.json");
      return;
    }
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("products", productsFile);
      for (const img of images) fd.append("images", img);

      const res = await fetch("/api/admin/import", { method: "POST", body: fd });
      const data = (await res.json()) as { ok?: boolean; count?: number; error?: string };
      if (!res.ok) throw new Error(data.error || "导入失败");
      setResult(`导入成功：${data.count ?? 0} 个产品`);
    } catch (e) {
      setResult(e instanceof Error ? e.message : "导入失败");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-[#050505] text-zinc-100">
      <div className="mx-auto w-full max-w-3xl px-4 py-10">
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          批量导入产品
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          上传一个 `products.json`（数组格式），可选上传图片文件（会保存到 `public/uploads`）。
        </p>

        <div className="mt-6 space-y-4 rounded-2xl border border-white/10 bg-black/30 p-5">
          <label className="block">
            <div className="mb-2 text-sm font-medium text-zinc-200">
              products.json
            </div>
            <input
              type="file"
              accept="application/json,.json"
              onChange={(e) => setProductsFile(e.target.files?.[0] ?? null)}
              className="block w-full text-sm text-zinc-200 file:mr-4 file:rounded-xl file:border-0 file:bg-[#ff8a00] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-black hover:file:brightness-110"
            />
          </label>

          <label className="block">
            <div className="mb-2 text-sm font-medium text-zinc-200">
              图片（可选，支持多选）
            </div>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => setImages(Array.from(e.target.files ?? []))}
              className="block w-full text-sm text-zinc-200 file:mr-4 file:rounded-xl file:border-0 file:bg-white/10 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-zinc-100 hover:file:bg-white/15"
            />
            <div className="mt-2 text-xs text-zinc-500">
              如果 JSON 里的 `imageSrc` 写的是图片文件名（例如 `hoodie.jpg`），上传同名图片后会自动替换为 `/uploads/hoodie.jpg`。
            </div>
          </label>

          <button
            type="button"
            disabled={loading}
            onClick={onSubmit}
            className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#ff8a00] text-sm font-semibold text-black shadow-[0_0_22px_rgba(255,138,0,0.22)] disabled:opacity-60"
          >
            {loading ? "导入中…" : "开始导入"}
          </button>

          {result ? (
            <div className="rounded-xl border border-white/10 bg-black/30 p-3 text-sm text-zinc-200">
              {result}
            </div>
          ) : null}
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-5">
          <div className="text-sm font-semibold text-white">JSON 格式示例</div>
          <pre className="mt-3 overflow-auto rounded-xl bg-black/40 p-4 text-xs text-zinc-200">
{`[
  {
    "slug": "example-hoodie-1",
    "name": "Example Hoodie 1",
    "price": 39,
    "compareAtPrice": 59,
    "description": "…",
    "tags": ["Hoodies", "New"],
    "series": ["hoodies"],
    "imageSrc": "hoodie.jpg",
    "imageAlt": "Hoodie",
    "buyLinks": {
      "oopbuy": "https://oopbuy.com/your-real-link",
      "hoobuy": "https://hoobuy.com/your-real-link"
    }
  }
]`}
          </pre>
        </div>
      </div>
    </div>
  );
}

