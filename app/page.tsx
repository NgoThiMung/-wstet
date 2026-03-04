"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import Countdown from "@/components/Countdown";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/products";
import { useCart } from "@/components/cart/CartContext";
import BannerSlider from "@/components/BannerSlider";
import Fireworks from "@/components/Fireworks";
function SectionTitle({
  title,
  desc,
  right,
}: {
  title: string;
  desc?: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="flex items-end justify-between gap-6">
      <div>
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">{title}</h2>
        {desc && <p className="mt-1 text-sm text-gray-600">{desc}</p>}
      </div>
      {right}
    </div>
  );
}

export default function Home() {
  const cart = useCart();

  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"hot" | "price_asc" | "price_desc">("hot");

  const categories = [
  { title: "Hộp quà cao cấp", desc: "Sang trọng, biếu tặng", icon: "🎁", tag: "Hot" },
  { title: "Giỏ quà Tết", desc: "Đẹp, nhiều lựa chọn", icon: "🧺", tag: "Mới" },
  { title: "Rượu nhập", desc: "Vang & whisky", icon: "🍷" },
  { title: "Healthy gift", desc: "Hạt dinh dưỡng", icon: "🥜" },
  { title: "Bánh kẹo", desc: "Set bánh Tết", icon: "🍬" },
  { title: "Combo tiết kiệm", desc: "Giá tốt", icon: "💸", tag: "Sale" },
];

  const flash = useMemo(() => PRODUCTS.filter((p) => p.tag === "Flash").slice(0, 4), []);
  const featured = useMemo(() => PRODUCTS.slice(0, 8), []);

  const filtered = useMemo(() => {
    const keyword = q.trim().toLowerCase();
    let list = PRODUCTS.filter((p) =>
      (p.name + " " + (p.tag ?? "")).toLowerCase().includes(keyword)
    );
    if (sort === "price_asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price_desc") list = [...list].sort((a, b) => b.price - a.price);
    return list.slice(0, 8);
  }, [q, sort]);

  return (
    <div className="relative min-h-screen bg-[radial-gradient(circle_at_20%_10%,rgba(185,28,28,0.30),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(234,179,8,0.18),transparent_50%),linear-gradient(to_bottom,rgba(254,242,242,1),rgba(254,249,231,1))]">
      {/* TOP STRIP */}
      <div className="border-b bg-black text-white">
        <div className="mx-auto max-w-6xl px-4 py-2 text-xs flex flex-wrap gap-x-6 gap-y-1 justify-between">
          <div>🎁 Đóng gói sang • Miễn phí thiệp • Hỗ trợ xuất hoá đơn</div>
          <div>🚚 Freeship đơn từ 500K • Đổi trả 7 ngày</div>
        </div>
      </div>

      {/* HERO */}
<section className="relative border-b bg-[radial-gradient(circle_at_25%_20%,rgba(220,38,38,0.20),transparent_55%),radial-gradient(circle_at_80%_10%,rgba(245,158,11,0.18),transparent_55%),linear-gradient(to_right,rgba(254,242,242,1),rgba(255,251,235,1))]">
  <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-red-600/20 blur-3xl" />
<div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-yellow-400/20 blur-3xl" />
  <div className="mx-auto max-w-6xl px-4 py-12 grid md:grid-cols-2 gap-10 items-center">
    {/* LEFT */}
    <div>
      <div className="inline-flex items-center gap-2 rounded-full bg-white border px-3 py-1 text-xs font-semibold text-gray-700 shadow-sm">
        <span className="h-2 w-2 rounded-full bg-red-600" />
        Bộ sưu tập Quà Tết 2026
      </div>

      <h1 className="mt-4 text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.05]">
        Quà Tết <span className="text-red-600">premium</span> <br />
        nhìn là muốn tặng
      </h1>

      <p className="mt-4 text-gray-700">
        Set quà sang trọng cho gia đình & doanh nghiệp — phối quà theo ngân sách, giao nhanh, gói đẹp.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          onClick={() =>
            document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })
          }
          className="rounded-2xl bg-red-600 text-white px-6 py-3 text-sm font-semibold hover:bg-red-700"
        >
          Xem sản phẩm
        </button>

        <Link
          href="/products"
          className="rounded-2xl border bg-white px-6 py-3 text-sm font-semibold hover:bg-gray-50"
        >
          Tất cả sản phẩm
        </Link>

        <button
          onClick={cart.open}
          className="rounded-2xl border bg-white px-6 py-3 text-sm font-semibold hover:bg-gray-50"
        >
          Mở giỏ hàng
        </button>
      </div>

      {/* Search + sort */}
      <div className="mt-7 rounded-3xl border bg-white p-3 shadow-sm">
        <div className="flex flex-col md:flex-row gap-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="flex-1 rounded-2xl border px-4 py-3 text-sm outline-none"
            placeholder="Tìm kiếm: premium, flash, healthy..."
          />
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
        <div className="mt-2 text-xs text-gray-500">
          Gợi ý: bấm “+ Giỏ” trên sản phẩm để thêm nhanh (giỏ mở bên phải).
        </div>
      </div>
    </div>

    {/* RIGHT - SLIDER */}
    <div className="rounded-3xl border border-black/10 bg-white p-4 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)]">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold text-gray-900">Bộ sưu tập nổi bật</div>
        <div className="text-xs text-gray-500">Tết 2026</div>
      </div>

      <div className="mt-3 overflow-hidden rounded-3xl border border-black/10">
        <BannerSlider
          autoMs={4500}
          slides={[
            {
              id: "s1",
              image: "/images/banner/banner1.jpg",
              badge: "🎁 Gói quà miễn phí",
              title: "Set quà sang trọng cho gia đình & đối tác",
              desc: "Giao nhanh • Thiệp chúc Tết • Hỗ trợ xuất hoá đơn",
              cta1: {
                label: "Xem sản phẩm",
                onClick: () =>
                  document.getElementById("products")?.scrollIntoView({ behavior: "smooth" }),
              },
              cta2: {
                label: "Flash Sale",
                onClick: () =>
                  document.getElementById("promo")?.scrollIntoView({ behavior: "smooth" }),
              },
            },
            {
              id: "s2",
              image: "/images/banner/banner2.jpg",
              badge: "🔥 Flash Sale",
              title: "Giảm sâu trong tuần — số lượng có hạn",
              desc: "Giữ giá tốt • Chốt nhanh • Đổi trả 7 ngày",
              cta1: {
                label: "Mua ngay",
                onClick: () =>
                  document.getElementById("promo")?.scrollIntoView({ behavior: "smooth" }),
              },
              cta2: {
                label: "Xem tất cả",
                onClick: () => (window.location.href = "/products"),
              },
            },
            {
              id: "s3",
              image: "/images/banner/banner3.jpg",
              badge: "🏢 Doanh nghiệp",
              title: "Đặt số lượng lớn — in logo theo yêu cầu",
              desc: "Chiết khấu tốt • Hợp đồng rõ ràng • Xuất hoá đơn",
              cta1: {
                label: "Liên hệ",
                onClick: () =>
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }),
              },
              cta2: {
                label: "Xem combo",
                onClick: () => (window.location.href = "/products"),
              },
            },
          ]}
        />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        {[
          { t: "Gói quà", d: "Sang trọng" },
          { t: "Thiệp", d: "Miễn phí" },
          { t: "Freeship", d: "Từ 500K" },
        ].map((x) => (
          <div key={x.t} className="rounded-2xl border bg-white p-3">
            <div className="text-xs text-gray-500">{x.d}</div>
            <div className="mt-1 text-sm font-semibold">{x.t}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>

      {/* CATEGORIES */}
      <section id="categories" className="mx-auto max-w-6xl px-4 py-12 bg-gradient-to-b from-yellow-50 to-red-50 rounded-3xl">
        <SectionTitle title="Danh mục nhanh" desc="Chọn theo nhu cầu: cao cấp, doanh nghiệp, tiết kiệm…" />
       {/* VIDEO YOUTUBE */}
<div className="mt-7 flex justify-center">
  <iframe
    className="w-full max-w-3xl h-[400px] rounded-3xl shadow-lg"
    src="https://www.youtube.com/embed/3SamcU1mJz0"
    title="Video giới thiệu"
    allowFullScreen
  ></iframe>
</div>

{/* GRID DANH MỤC */}
<div className="mt-7 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
  {categories.map((c) => (
    <button
      key={c.title}
      onClick={() => setQ(c.title)}
      className="group relative text-left rounded-3xl border border-black/10 bg-white p-5
                 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.35)]
                 hover:-translate-y-1 hover:shadow-[0_22px_60px_-35px_rgba(0,0,0,0.45)]
                 hover:border-red-200 transition"
    >
      {/* badge */}
      {"tag" in c && c.tag && (
        <span className="absolute right-4 top-4 rounded-full bg-red-600/90 px-2.5 py-1 text-[10px] font-semibold text-white">
          {c.tag}
        </span>
      )}

      {/* icon */}
      <div
        className="h-12 w-12 rounded-2xl bg-gradient-to-br from-red-50 to-amber-50
                   border border-black/10 flex items-center justify-center text-xl"
      >
        {"icon" in c ? c.icon : "🎁"}
      </div>

      <div className="mt-4 text-sm font-semibold">{c.title}</div>
      <div className="mt-1 text-xs text-gray-500">{c.desc}</div>

      <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-red-600">
        Xem sản phẩm
        <span className="transition group-hover:translate-x-1">→</span>
      </div>
    </button>
  ))}
</div>
      </section>

      {/* PROMO */}
      <section id="promo" className="border-y bg-gradient-to-r from-red-50 via-orange-50 to-yellow-50">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <SectionTitle
            title="Flash Sale"
            desc="Số lượng có hạn — chốt đơn sớm để giữ giá tốt."
            right={<Countdown targetISO="2026-03-10T23:59:00+07:00" />}
          />

          <div className="mt-7 grid grid-cols-2 md:grid-cols-4 gap-5">
            {flash.map((p) => (
              <ProductCard
                key={p.id}
                p={p}
                href={`/product/${p.slug}`}
                onAdd={() => cart.add(p, 1)}
                onBuy={() => cart.add(p, 1)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section
  id="products"
  className="relative bg-gradient-to-b from-red-100 via-orange-100 to-yellow-100"
>
  <div className="absolute inset-0 opacity-10 bg-[url('/images/pattern/tet-pattern.png')] bg-repeat bg-[length:400px]" />
        <div className="mx-auto max-w-6xl px-4 py-12">
          <SectionTitle
            title="Nổi bật"
            desc={`Gợi ý cho bạn • ${filtered.length} sản phẩm`}
            right={
              <Link className="text-sm font-semibold text-red-600 hover:underline" href="/products">
                Xem tất cả →
              </Link>
            }
          />

          <div className="mt-7 grid grid-cols-2 md:grid-cols-4 gap-5">
            {(q ? filtered : featured).map((p) => (
              <ProductCard
                key={p.id}
                p={p}
                href={`/product/${p.slug}`}
                onAdd={() => cart.add(p, 1)}
                onBuy={() => cart.add(p, 1)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="border-t bg-[#fffdf7]">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <SectionTitle title="Đánh giá khách hàng" desc="Phản hồi demo — sau này thay bằng dữ liệu thật." />
          <div className="mt-7 grid md:grid-cols-3 gap-5">
            {[
              { name: "Anh Minh", text: "Đóng gói rất sang, giao nhanh, tư vấn nhiệt tình.", star: 5 },
              { name: "Chị Hằng", text: "Set quà đẹp hơn hình, phù hợp tặng đối tác.", star: 5 },
              { name: "Bạn Linh", text: "Giá ổn, nhiều lựa chọn, sẽ ủng hộ lần sau.", star: 4 },
            ].map((r, i) => (
              <div key={i} className="rounded-3xl border bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="font-semibold">{r.name}</div>
                  <div className="text-yellow-500 text-sm">
                    {"★".repeat(r.star)}{"☆".repeat(5 - r.star)}
                  </div>
                </div>
                <div className="mt-3 text-sm text-gray-700">{r.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="border-t bg-gradient-to-b from-red-100 to-red-70 text-white">
        <div className="mx-auto max-w-6xl px-4 py-10 grid md:grid-cols-3 gap-6 text-sm text-gray-600">
          <div>
            <div className="font-bold text-black">WSTet</div>
            <div className="mt-2">Quà Tết sang trọng • Giao nhanh • Đóng gói đẹp</div>
          </div>
          <div>
            <div className="font-semibold text-black">Chính sách</div>
            <ul className="mt-2 space-y-1">
              <li>Thanh toán</li>
              <li>Vận chuyển</li>
              <li>Đổi trả</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-black">Liên hệ</div>
            <div className="mt-2">@2026 nhóm 9 - lớp 12A7</div>
            <div>Phạm Thanh Ngân - Nguyễn Thị Khánh Vân</div>
          </div>
        </div>
        <div className="border-t">
          <div className="mx-auto max-w-6xl px-4 py-4 text-xs text-gray-500">
            © {new Date().getFullYear()} WSTet — Full ecommerce layout.
          </div>
        </div>
      </footer>
    </div>
  );
}