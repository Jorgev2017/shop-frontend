"use client";

import { useEffect } from "react";
import { useCartStore } from "@/store/cart";

/** Vacía el carrito cuando Stripe nos devuelve a la página de éxito. */
export function ClearCart() {
  useEffect(() => {
    useCartStore.getState().clear();
  }, []);
  return null;
}
