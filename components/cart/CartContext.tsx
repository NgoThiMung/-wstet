"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import type { Product } from "@/lib/products";

type CartItem = {
  product: Product;
  qty: number;
};

type CartState = {
  items: CartItem[];
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (p: Product, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
};

const CartCtx = createContext<CartState | null>(null);

export function useCart() {
  const ctx = useContext(CartCtx);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  const add = (p: Product, qty = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex((x) => x.product.id === p.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + qty };
        return copy;
      }
      return [...prev, { product: p, qty }];
    });
    open();
  };

  const remove = (id: string) => {
    setItems((prev) => prev.filter((x) => x.product.id !== id));
  };

  const setQty = (id: string, qty: number) => {
    const safe = Math.max(1, Math.min(99, qty));
    setItems((prev) =>
      prev.map((x) => (x.product.id === id ? { ...x, qty: safe } : x))
    );
  };

  const clear = () => setItems([]);

  const count = useMemo(
    () => items.reduce((s, it) => s + it.qty, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((s, it) => s + it.product.price * it.qty, 0),
    [items]
  );

  const value: CartState = {
    items,
    isOpen,
    open,
    close,
    add,
    remove,
    setQty,
    clear,
    count,
    subtotal,
  };

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}