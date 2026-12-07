import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ApiError } from "@/lib/api";
import { OrdersSkeleton } from "@/components/Skeletons";
import { StatusBadge } from "@/components/StatusBadge";
import { formatDate, formatPrice } from "@/lib/format";
import { getOrders } from "@/lib/services";
import { btnPrimary } from "@/lib/ui";

export const metadata: Metadata = { title: "Mis órdenes", robots: { index: false } };

async function OrdersList() {
  let orders;
  try {
    orders = await getOrders();
  } catch (error) {
    // Token vencido o inválido → volver a iniciar sesión
    if (error instanceof ApiError && error.status === 401) redirect("/login?next=/orders");
    throw error;
  }

  if (orders.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-line p-12 text-center">
        <p className="text-lg font-semibold">Todavía no tienes órdenes</p>
        <Link href="/products" className={`${btnPrimary} mt-6`}>Hacer mi primera compra</Link>
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {orders.map((order) => (
        <li key={order.id} className="rounded-lg border border-line bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-bold">Orden #{order.id}</p>
              <p className="text-sm text-ink/60">{formatDate(order.createdAt)}</p>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge status={order.status} />
              <p className="text-lg font-bold">{formatPrice(order.total)}</p>
            </div>
          </div>
          {order.items.length > 0 && (
            <ul className="mt-4 divide-y divide-line border-t border-line text-sm">
              {order.items.map((item, i) => (
                <li key={i} className="flex justify-between py-2">
                  <span>{item.quantity} × {item.name}</span>
                  <span className="text-ink/70">{formatPrice(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function OrdersPage() {
  return (
    <section>
      <h1 className="mb-8 text-3xl font-extrabold tracking-tight">Mis órdenes</h1>
      <Suspense fallback={<OrdersSkeleton />}>
        <OrdersList />
      </Suspense>
    </section>
  );
}
