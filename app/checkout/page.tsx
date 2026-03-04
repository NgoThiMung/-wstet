"use client";

import { useCart } from "@/components/cart/CartContext";

function money(n: number) {
  return n.toLocaleString("vi-VN") + "₫";
}

export default function CheckoutPage() {
  const cart = useCart();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-extrabold">Thanh toán</h1>
      <p className="mt-2 text-gray-600 text-sm">
        Demo checkout (chưa kết nối thanh toán thật).
      </p>

      <div className="mt-8 grid md:grid-cols-2 gap-8">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (cart.items.length === 0) {
              alert("Giỏ hàng trống.");
              return;
            }
            alert("Đặt hàng thành công (demo).");
            cart.clear();
          }}
          className="rounded-3xl border bg-white p-6"
        >
          <div className="font-bold text-lg">Thông tin giao hàng</div>

          <div className="mt-4 grid gap-3">
            <input className="rounded-xl border px-4 py-3 text-sm" placeholder="Họ và tên" />
            <input className="rounded-xl border px-4 py-3 text-sm" placeholder="Số điện thoại" />
            <input className="rounded-xl border px-4 py-3 text-sm" placeholder="Email (tuỳ chọn)" />
            <textarea className="rounded-xl border px-4 py-3 text-sm" placeholder="Địa chỉ" rows={4} />
          </div>

          <button className="mt-5 w-full rounded-xl bg-red-600 text-white py-3 text-sm font-semibold hover:bg-red-700">
            Đặt hàng (demo)
          </button>
        </form>

        <div className="rounded-3xl border bg-white p-6">
          <div className="font-bold text-lg">Đơn hàng</div>

          <div className="mt-4 space-y-3">
            {cart.items.length === 0 ? (
              <div className="text-sm text-gray-600">Chưa có sản phẩm.</div>
            ) : (
              cart.items.map((it) => (
                <div key={it.product.id} className="flex items-start justify-between">
                  <div className="text-sm">
                    <div className="font-semibold">{it.product.name}</div>
                    <div className="text-gray-500 text-xs">
                      {it.qty} × {money(it.product.price)}
                    </div>
                  </div>
                  <div className="text-sm font-bold">{money(it.product.price * it.qty)}</div>
                </div>
              ))
            )}
          </div>

          <div className="mt-6 border-t pt-4 flex items-center justify-between">
            <div className="text-gray-600 text-sm">Tạm tính</div>
            <div className="font-extrabold">{money(cart.subtotal)}</div>
          </div>

          <div className="mt-2 text-xs text-gray-500">
            * Chưa tính phí ship (demo)
          </div>
        </div>
      </div>
    </div>
  );
}