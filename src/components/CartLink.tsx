"use client";

import Link from "next/link";
import { cartCount, useCart } from "@/store/cart";
import type { CartItem } from "@/store/cart";

const EMPTY: CartItem[] = [];

export function CartLink() {
  const items = useCart((s) => s.items, EMPTY);
  const count = cartCount(items);
  return (
    <Link
      href="/cart"
      aria-label={`Carrito, ${count} producto${count === 1 ? "" : "s"}`}
      className="relative inline-flex items-center rounded-md bg-ink px-3.5 py-2 text-sm font-semibold text-paper hover:bg-ink/85"
    >
      Carrito
      <span className="ml-2 min-w-5 rounded-full bg-accent px-1.5 text-center text-xs leading-5">{count}</span>
    </Link>
  );
}
