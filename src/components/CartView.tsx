"use client";

import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { btnGhost, btnPrimary } from "@/lib/ui";
import { cartSubtotal, useCart, useCartStore } from "@/store/cart";
import type { CartItem } from "@/store/cart";

const EMPTY: CartItem[] = [];

export function CartView() {
  const items = useCart((s) => s.items, EMPTY);
  const { setQuantity, remove, clear } = useCartStore.getState();

  if (items.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-line p-12 text-center">
        <p className="text-lg font-semibold">Tu carrito está vacío</p>
        <p className="mt-1 text-ink/70">Agrega productos del catálogo para empezar tu compra.</p>
        <Link href="/products" className={`${btnPrimary} mt-6`}>Ver catálogo</Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
      <ul className="divide-y divide-line rounded-lg border border-line bg-white">
        {items.map((item) => (
          <li key={item.id} className="flex gap-4 p-4">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-md bg-sand">
              {item.image && <Image src={item.image} alt={item.name} fill sizes="80px" className="object-cover" />}
            </div>
            <div className="flex flex-1 flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <Link href={`/products/${item.id}`} className="font-semibold hover:text-accent">{item.name}</Link>
                <p className="text-sm text-ink/70">{formatPrice(item.price)} c/u</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center rounded-md border border-line">
                  <button type="button" aria-label={`Quitar una unidad de ${item.name}`} onClick={() => setQuantity(item.id, item.quantity - 1)} className="px-3 py-1.5 hover:bg-sand">−</button>
                  <span className="min-w-8 text-center text-sm" aria-live="polite">{item.quantity}</span>
                  <button type="button" aria-label={`Agregar una unidad de ${item.name}`} onClick={() => setQuantity(item.id, item.quantity + 1)} className="px-3 py-1.5 hover:bg-sand">+</button>
                </div>
                <p className="w-20 text-right font-semibold">{formatPrice(item.price * item.quantity)}</p>
                <button type="button" onClick={() => remove(item.id)} className="text-sm text-danger hover:underline">Quitar</button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <aside className="h-fit rounded-lg border border-line bg-white p-5">
        <h2 className="text-lg font-bold">Resumen</h2>
        <dl className="mt-4 flex justify-between text-sm">
          <dt className="text-ink/70">Subtotal</dt>
          <dd className="font-semibold">{formatPrice(cartSubtotal(items))}</dd>
        </dl>
        <p className="mt-2 text-xs text-ink/60">El total final lo confirma el servidor al crear la orden.</p>
        <Link href="/checkout" className={`${btnPrimary} mt-5 w-full`}>Continuar al pago</Link>
        <button type="button" onClick={clear} className={`${btnGhost} mt-3 w-full`}>Vaciar carrito</button>
      </aside>
    </div>
  );
}
