import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ClearCart } from "@/components/ClearCart";
import { StatusBadge } from "@/components/StatusBadge";
import { formatPrice } from "@/lib/format";
import { getOrder } from "@/lib/services";
import { btnPrimary } from "@/lib/ui";

export const metadata: Metadata = { title: "Compra confirmada", robots: { index: false } };

async function OrderSummary({ orderId }: { orderId: string }) {
  try {
    const order = await getOrder(orderId);
    return (
      <div className="mx-auto mt-8 max-w-md rounded-lg border border-line bg-white p-5 text-left">
        <div className="flex items-center justify-between">
          <p className="font-bold">Orden #{order.id}</p>
          <StatusBadge status={order.status} />
        </div>
        <ul className="mt-4 divide-y divide-line text-sm">
          {order.items.map((item, i) => (
            <li key={i} className="flex justify-between py-2">
              <span>{item.quantity} × {item.name}</span>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 flex justify-between border-t border-line pt-3 font-bold">
          <span>Total</span><span>{formatPrice(order.total)}</span>
        </p>
      </div>
    );
  } catch {
    // Si la API aún no expone el detalle, la confirmación igual se muestra.
    return null;
  }
}

export default async function SuccessPage({ searchParams }: { searchParams: Promise<{ order?: string }> }) {
  const { order } = await searchParams;
  return (
    <section className="mx-auto max-w-xl py-10 text-center">
      <ClearCart />
      <div aria-hidden className="mx-auto flex size-16 items-center justify-center rounded-full bg-ok text-3xl text-white">✓</div>
      <h1 className="mt-6 text-3xl font-extrabold tracking-tight">¡Pago recibido!</h1>
      <p className="mt-2 text-ink/70">
        Gracias por tu compra{order ? <> · orden <strong>#{order}</strong></> : null}. Stripe confirmó el pago y tu orden quedó registrada.
      </p>
      {order && (
        <Suspense fallback={<div className="skeleton mx-auto mt-8 h-40 max-w-md" />}>
          <OrderSummary orderId={order} />
        </Suspense>
      )}
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/orders" className={btnPrimary}>Ver mis órdenes</Link>
        <Link href="/products" className="inline-flex items-center rounded-md border border-line px-4 py-2 text-sm font-medium hover:bg-sand">Seguir comprando</Link>
      </div>
    </section>
  );
}
