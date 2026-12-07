"use server";

import { redirect } from "next/navigation";
import { revalidatePath, revalidateTag } from "next/cache";
import { ApiError, apiFetch } from "@/lib/api";
import { APP_URL } from "@/lib/config";
import { ENDPOINTS } from "@/lib/endpoints";
import { asArray, asNumber, asRecord, asString } from "@/lib/json";
import { extractCheckoutUrl, extractId } from "@/lib/normalize";
import type { CartLine, CheckoutState } from "@/lib/types";

function parseLines(raw: FormDataEntryValue | null): CartLine[] {
  if (typeof raw !== "string") return [];
  try {
    return asArray(JSON.parse(raw) as unknown)
      .map((entry) => {
        const r = asRecord(entry);
        return { productId: asString(r.productId), quantity: Math.floor(asNumber(r.quantity)) };
      })
      .filter((l) => l.productId !== "" && l.quantity > 0);
  } catch {
    return [];
  }
}

/**
 * 1) Crea la orden  →  2) pide la sesión de Stripe  →  3) redirige al pago.
 * El servidor recalcula precios: el cliente solo manda ids y cantidades.
 */
export async function checkoutAction(_prev: CheckoutState, formData: FormData): Promise<CheckoutState> {
  const lines = parseLines(formData.get("items"));
  if (lines.length === 0) return { error: "Tu carrito está vacío." };

  let checkoutUrl: string;
  let unauthorized = false;

  try {
    const order = await apiFetch(ENDPOINTS.orders, {
      method: "POST",
      auth: true,
      body: { items: lines.map((l) => ({ product_id: l.productId, quantity: l.quantity })) },
    });

    const orderId = extractId(order);
    if (!orderId) return { error: "La orden se creó pero la API no devolvió su id." };

    // La orden ya existe → invalidamos el historial para que nunca se vea desactualizado.
    revalidateTag("orders", "max");
    revalidatePath("/orders");

    const payment = await apiFetch(ENDPOINTS.payOrder(orderId), {
      method: "POST",
      auth: true,
      body: {
        order_id: orderId,
        success_url: `${APP_URL}/checkout/success?order=${encodeURIComponent(orderId)}`,
        cancel_url: `${APP_URL}/checkout/cancel?order=${encodeURIComponent(orderId)}`,
      },
    });

    const url = extractCheckoutUrl(payment);
    if (!url) {
      return {
        error: `Tu orden #${orderId} fue creada, pero la API no devolvió la URL de pago de Stripe. Puedes reintentar desde "Mis órdenes".`,
      };
    }
    checkoutUrl = url;
  } catch (error) {
    if (error instanceof ApiError) {
      if (error.status === 401) unauthorized = true;
      else return { error: error.message };
    } else {
      return { error: "No se pudo procesar el pago. Intenta de nuevo." };
    }
    checkoutUrl = "";
  }

  if (unauthorized) redirect("/login?next=/checkout");
  redirect(checkoutUrl); // redirección externa hacia Stripe Checkout
}
