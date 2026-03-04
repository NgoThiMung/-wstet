"use client";

import Link from "next/link";
import { useCart } from "./CartContext";

function money(n: number) {
  return n.toLocaleString("vi-VN") + "₫";
}

export default function CartDrawer() {
  const cart = useCart();

  return (
    <div
      className={[
        "fixed inset-0 z-50",
        cart.isOpen ? "pointer-events-auto" : "pointer-events-none",
      ].join(" ")}
    >
      {/* overlay */}
      <div
        onClick={cart.close}
        className={[
          "absolute inset-0 bg-black/40 transition-opacity",
          cart.isOpen ? "opacity-100" : "opacity-0",
        ].join(" ")}
      />

      {/* panel */}
      <div
        className={[
          "absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl transition-transform",
          cart.isOpen ? "translate-x-0" : "translate-x-full",
        ].join(" ")}
      >
        <div className="p-4 border-b flex items-center justify-between">
          <div>
            <div className="font-bold text-lg">Giỏ hàng</div>
            <div className="text-xs text-gray-500">{cart.count} sản phẩm</div>
          </div>
          <button
            onClick={cart.close}
            className="rounded-lg border px-3 py-2 text-sm hover:bg-gray-50"
          >
            Đóng
          </button>
        </div>

        <div className="p-4 space-y-3 overflow-auto h-[calc(100%-170px)]">
          {cart.items.length === 0 ? (
            <div className="text-sm text-gray-600">
              Giỏ hàng trống. Hãy thêm sản phẩm nhé.
            </div>
          ) : (
            cart.items.map((it) => (
              <div
                key={it.product.id}
                className="rounded-2xl border p-3 flex gap-3"
              >
                <div className="h-16 w-16 rounded-xl bg-gray-100 flex items-center justify-center text-gray-400 text-xs">
                  Ảnh
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold line-clamp-2">
                    {it.product.name}
                  </div>
                  <div className="mt-1 text-red-600 font-bold text-sm">
                    {money(it.product.price)}
                  </div>

                  <div className="mt-2 flex items-center gap-2">
                    <button
                      onClick={() => cart.setQty(it.product.id, it.qty - 1)}
                      className="rounded-lg border px-2 py-1 text-sm hover:bg-gray-50"
                    >
                      -
                    </button>
                    <input
                      value={it.qty}
                      onChange={(e) =>
                        cart.setQty(it.product.id, Number(e.target.value || 1))
                      }
                      className="w-12 text-center rounded-lg border py-1 text-sm"
                    />
                    <button
                      onClick={() => cart.setQty(it.product.id, it.qty + 1)}
                      className="rounded-lg border px-2 py-1 text-sm hover:bg-gray-50"
                    >
                      +
                    </button>

                    <button
                      onClick={() => cart.remove(it.product.id)}
                      className="ml-auto text-sm text-gray-500 hover:text-black"
                    >
                      Xóa
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-4 border-t bg-white">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Tạm tính</span>
            <span className="font-bold">{money(cart.subtotal)}</span>
          </div>

          <div className="mt-3 flex gap-2">
            <Link
              href="/checkout"
              onClick={cart.close}
              className="flex-1 text-center rounded-xl bg-red-600 text-white py-3 text-sm font-semibold hover:bg-red-700"
            >
              Thanh toán
            </Link>
            <button
              onClick={cart.clear}
              className="rounded-xl border px-4 py-3 text-sm hover:bg-gray-50"
            >
              Xóa giỏ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}