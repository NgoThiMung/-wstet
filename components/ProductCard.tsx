"use client";

import Link from "next/link";

type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  oldPrice?: number;
  tag?: string;
  image?: string;
};

function calcDiscount(price: number, oldPrice?: number) {
  if (!oldPrice || oldPrice <= price) return null;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}
function money(n: number) {
  return n.toLocaleString("vi-VN") + "₫";
}

export default function ProductCard({
  p,
  onAdd,
  onBuy,
  href,
}: {
  p: Product;
  onAdd?: () => void;
  onBuy?: () => void;
  href?: string;
}) {
  const off = calcDiscount(p.price, p.oldPrice);

  // Nếu sau này bạn set p.image = "/images/products/p1.jpg" thì sẽ dùng ảnh local.
  // Chưa có ảnh thì dùng picsum ổn định theo id.
  const img = p.image ?? `https://picsum.photos/seed/${encodeURIComponent(p.id)}/900/700`;

  return (
    <div className="group rounded-3xl border bg-white overflow-hidden shadow-sm hover:shadow-lg transition-all">
      <div className="relative">
        <Link href={href ?? "#"} className="block">
          <div className="relative h-52 overflow-hidden">
            <img
              src={img}
              alt={p.name}
              className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-black/0" />
          </div>
        </Link>

        <div className="absolute left-3 top-3 flex gap-2">
          {off !== null && (
            <span className="rounded-full bg-red-600 text-white text-xs font-semibold px-2.5 py-1 shadow">
              -{off}%
            </span>
          )}
          {p.tag && (
            <span className="rounded-full bg-white/95 text-gray-900 text-xs font-semibold px-2.5 py-1 shadow">
              {p.tag}
            </span>
          )}
        </div>

        <button
          onClick={onAdd}
          className="absolute right-3 top-3 rounded-full bg-white/95 border px-3 py-1 text-xs font-semibold hover:bg-white shadow"
          title="Thêm vào giỏ"
        >
          + Giỏ
        </button>

        <div className="absolute left-3 bottom-3 flex items-center gap-2 text-white">
          <span className="text-sm">★★★★★</span>
          <span className="text-xs text-white/80">(4.8)</span>
        </div>
      </div>

      <div className="p-4">
        <Link href={href ?? "#"} className="block">
          <div className="text-sm font-semibold line-clamp-2 min-h-[40px] hover:underline">
            {p.name}
          </div>
        </Link>

        <div className="mt-2 flex items-end justify-between gap-3">
          <div>
            <div className="text-red-600 font-extrabold">{money(p.price)}</div>
            {p.oldPrice && (
              <div className="text-gray-400 line-through text-xs">
                {money(p.oldPrice)}
              </div>
            )}
          </div>

          <div className="text-xs text-gray-500 text-right">
            <div>Giao nhanh</div>
            <div>Gói quà miễn phí</div>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            onClick={onBuy}
            className="flex-1 rounded-2xl bg-red-600 text-white py-2.5 text-sm font-semibold hover:bg-red-700"
          >
            Mua nhanh
          </button>
          <Link
            href={href ?? "#"}
            className="rounded-2xl border px-4 py-2.5 text-sm font-semibold hover:bg-gray-50"
          >
            Xem
          </Link>
        </div>
      </div>
    </div>
  );
}