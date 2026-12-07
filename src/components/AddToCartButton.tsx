"use client";

import { useState } from "react";
import { useCartStore } from "@/store/cart";
import { btnPrimary } from "@/lib/ui";
import type { Product } from "@/lib/types";

export function AddToCartButton({ product, className = "" }: { product: Product; className?: string }) {
  const add = useCartStore((s) => s.add);
  const [added, setAdded] = useState(false);
  const soldOut = product.stock !== null && product.stock <= 0;

  function handleClick() {
    add(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  }

  return (
    <button type="button" onClick={handleClick} disabled={soldOut} className={`${btnPrimary} ${className}`}>
      {soldOut ? "Agotado" : added ? "Agregado ✓" : "Agregar al carrito"}
    </button>
  );
}
