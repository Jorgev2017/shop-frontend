import "server-only";
import { cache } from "react";
import { apiFetch } from "./api";
import { ENDPOINTS } from "./endpoints";
import { normalizeOrder, normalizePaginated, normalizeProduct } from "./normalize";
import type { Order, Paginated, Product } from "./types";

const PRODUCTS_TAG = "products";
export const ORDERS_TAG = "orders";

/** Lecturas públicas: cacheadas 60 s y etiquetadas para poder revalidarlas. */
export async function getProducts(page = 1): Promise<Paginated<Product>> {
  const json = await apiFetch(`${ENDPOINTS.products}?page=${page}`, {
    next: { revalidate: 60, tags: [PRODUCTS_TAG] },
  });
  return normalizePaginated(json, normalizeProduct);
}

/** `cache()` deduplica: generateMetadata y la página comparten UNA sola petición. */
export const getProduct = cache(async (id: string): Promise<Product> => {
  const json = await apiFetch(ENDPOINTS.product(id), {
    next: { revalidate: 60, tags: [PRODUCTS_TAG, `product-${id}`] },
  });
  return normalizeProduct(json);
});

/** Lecturas privadas: nunca se cachean entre usuarios, pero llevan tag para revalidarse. */
export async function getOrders(): Promise<Order[]> {
  const json = await apiFetch(ENDPOINTS.orders, {
    auth: true,
    cache: "no-store",
    next: { tags: [ORDERS_TAG] },
  });
  return normalizePaginated(json, normalizeOrder).items;
}

export async function getOrder(id: string): Promise<Order> {
  const json = await apiFetch(ENDPOINTS.order(id), {
    auth: true,
    cache: "no-store",
    next: { tags: [ORDERS_TAG] },
  });
  return normalizeOrder(json);
}
