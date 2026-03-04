"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, TAGS } from "@/lib/products";
import { useCart } from "@/components/cart/CartContext";

export default function ProductsPage() {
  const cart = useCart();

  const [q, setQ] = useState("");
  const [tag, setTag] = useState<string>("Tất cả");
  const [sort, setSort] = useState<"hot" | "price_asc" | "price_desc">("hot");

  const list = useMemo(() => {
    const keyword = q.trim().toLowerCase();

    let data = PRODUCTS.filter((p) => {
      const okKeyword = (p.name + " " + (p.tag ?? "")).toLowerCase().includes(keyword);
      const okTag = tag === "Tất cả" ? true : p.tag === tag;
      return okKeyword && okTag;
    });

    if (sort === "price_asc") data = [...data].sort((a, b) => a.price - b.price);
    if (sort === "price_desc") data = [...data].sort((a, b) => b.price - a.price);

    return data;
  }, [q, tag, sort]);

  return (
    <div className="min-h-screen bg-[#fffdf7]">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold">Tất cả sản phẩm</h1>
            <p className="mt-1 text-sm text-gray-600">
              Search • Filter • Sort như web shop thật
            </p>
          </div>

          <button
            onClick={cart.open}
            className="rounded-2xl border bg-white px-4 py-2 text-sm font-semibold hover:bg-gray-50"
          >
            Mở giỏ hàng
          </button>
        </div>

        {/* Toolbar */}
        <div className="mt-6 grid md:grid-cols-3 gap-3 rounded-3xl border bg-white p-4 shadow-sm">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="rounded-2xl border px-4 py-3 text-sm outline-none"
            placeholder="Tìm kiếm sản phẩm..."
          />

          <select
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            className="rounded-2xl border px-4 py-3 text-sm bg-white"
          >
            <option value="Tất cả">Tất cả</option>
            {TAGS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as any)}
            className="rounded-2xl border px-4 py-3 text-sm bg-white"
          >
            <option value="hot">Sắp xếp: Nổi bật</option>
            <option value="price_asc">Giá: Thấp → Cao</option>
            <option value="price_desc">Giá: Cao → Thấp</option>
          </select>
        </div>

        {/* Grid */}
        <div className="mt-7 grid grid-cols-2 md:grid-cols-4 gap-5">
          {list.map((p) => (
            <ProductCard
              key={p.id}
              p={p}
              href={`/product/${p.slug}`}
              onAdd={() => cart.add(p, 1)}
              onBuy={() => cart.add(p, 1)}
            />
          ))}
        </div>

        {list.length === 0 && (
          <div className="mt-10 text-sm text-gray-600">
            Không có sản phẩm phù hợp. Hãy thử từ khoá khác.
          </div>
        )}
      </div>
    </div>
  );
}