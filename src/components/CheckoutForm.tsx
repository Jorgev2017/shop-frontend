"use client";

import Link from "next/link";
import { useActionState } from "react";
import { checkoutAction } from "@/actions/orders";
import { formatPrice } from "@/lib/format";
import { btnPrimary } from "@/lib/ui";
import type { CheckoutState } from "@/lib/types";
import { cartSubtotal, useCart } from "@/store/cart";
import type { CartItem } from "@/store/cart";
import { SubmitButton } from "./SubmitButton";

const EMPTY: CartItem[] = [];
const initial: CheckoutState = {};

export function CheckoutForm() {
  const items = useCart((s) => s.items, EMPTY);
  const [state, formAction] = useActionState(checkoutAction, initial);

  if (items.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-line p-12 text-center">
        <p className="text-lg font-semibold">No hay nada que pagar todavía</p>
        <Link href="/products" className={`${btnPrimary} mt-6`}>Ir al catálogo</Link>
      </div>
    );
  }

  const payload = JSON.stringify(items.map((i) => ({ productId: i.id, quantity: i.quantity })));

  return (
    <form action={formAction} className="grid gap-8 lg:grid-cols-[1fr_20rem]">
      <input type="hidden" name="items" value={payload} />
      <ul className="divide-y divide-line rounded-lg border border-line bg-white">
        {items.map((item) => (
          <li key={item.id} className="flex items-center justify-between gap-4 p-4">
            <div>
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm text-ink/70">{item.quantity} × {formatPrice(item.price)}</p>
            </div>
            <p className="font-semibold">{formatPrice(item.price * item.quantity)}</p>
          </li>
        ))}
      </ul>

      <aside className="h-fit rounded-lg border border-line bg-white p-5">
        <h2 className="text-lg font-bold">Pagar</h2>
        <dl className="mt-4 flex justify-between">
          <dt className="text-ink/70">Total estimado</dt>
          <dd className="text-lg font-bold">{formatPrice(cartSubtotal(items))}</dd>
        </dl>
        {state.error && (
          <div role="alert" className="mt-4 rounded-md border border-danger/30 bg-danger/5 px-3 py-2 text-sm text-danger">
            {state.error}
          </div>
        )}
        <div className="mt-5">
          <SubmitButton pendingLabel="Creando orden y abriendo Stripe…">Pagar con Stripe</SubmitButton>
        </div>
        <p className="mt-3 text-xs text-ink/60">Serás redirigido a Stripe para completar el pago de forma segura.</p>
      </aside>
    </form>
  );
}
