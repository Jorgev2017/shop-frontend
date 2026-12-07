"use client";

import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Product } from "@/lib/types";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string | null;
  quantity: number;
  stock: number | null;
}

interface CartState {
  items: CartItem[];
  add: (product: Product) => void;
  remove: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (product) =>
        set((state) => {
          const existing = state.items.find((i) => i.id === product.id);
          if (existing) {
            const max = existing.stock ?? Number.POSITIVE_INFINITY;
            return {
              items: state.items.map((i) =>
                i.id === product.id ? { ...i, quantity: Math.min(i.quantity + 1, max) } : i,
              ),
            };
          }
          return {
            items: [
              ...state.items,
              {
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1,
                stock: product.stock,
              },
            ],
          };
        }),
      remove: (id) => set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
      setQuantity: (id, quantity) =>
        set((state) => ({
          items: state.items
            .map((i) => {
              if (i.id !== id) return i;
              const max = i.stock ?? Number.POSITIVE_INFINITY;
              return { ...i, quantity: Math.min(quantity, max) };
            })
            .filter((i) => i.quantity > 0),
        })),
      clear: () => set({ items: [] }),
    }),
    {
      name: "shop-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

/** true solo en el cliente, tras hidratar: evita desajustes SSR/cliente con localStorage. */
function useHydrated(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

/** Selector seguro para SSR: devuelve `fallback` hasta que el carrito se hidrate. */
export function useCart<T>(selector: (state: CartState) => T, fallback: T): T {
  const hydrated = useHydrated();
  const value = useCartStore(selector);
  return hydrated ? value : fallback;
}

export const cartCount = (items: CartItem[]): number => items.reduce((n, i) => n + i.quantity, 0);
export const cartSubtotal = (items: CartItem[]): number =>
  items.reduce((sum, i) => sum + i.price * i.quantity, 0);
