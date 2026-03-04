"use client";

import Link from "next/link";
import { useCart } from "@/components/cart/CartContext";

export default function Header() {
  const cart = useCart();

  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur border-b">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center gap-4">
        <Link href="/" className="font-extrabold text-xl tracking-tight">
          WS<span className="text-red-600">Tet</span>
        </Link>

       <nav className="hidden md:flex gap-5 text-sm text-gray-600">
  <a href="#categories" className="hover:text-black">Danh mục</a>
  <a href="#promo" className="hover:text-black">Khuyến mãi</a>
  <a href="#products" className="hover:text-black">Nổi bật</a>
  <a href="#reviews" className="hover:text-black">Đánh giá</a>
  <a href="#contact" className="hover:text-black">Liên hệ</a>
</nav>

        <div className="ml-auto flex items-center gap-2 w-full md:w-auto">
          <div className="hidden md:flex w-80 items-center rounded-xl border bg-white px-3 py-2">
            <input
              className="w-full outline-none text-sm"
              placeholder="Tìm kiếm quà tết..."
            />
          </div>

          <button
            onClick={cart.open}
            className="rounded-xl border bg-white px-4 py-2 text-sm hover:bg-gray-50"
          >
            Giỏ hàng {cart.count > 0 ? `(${cart.count})` : ""}
          </button>

          <Link
            href="/checkout"
            className="hidden md:inline-block rounded-xl bg-red-600 text-white px-4 py-2 text-sm font-semibold hover:bg-red-700"
          >
            Thanh toán
          </Link>
        </div>
      </div>
    </header>
  );
}