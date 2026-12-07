import { API_ORIGIN } from "./config";
import { asArray, asNumber, asRecord, asString, type JsonRecord } from "./json";
import type { Order, OrderItem, Paginated, Product } from "./types";

/** Laravel suele envolver en { data: ... }. Esto lo desenvuelve si hace falta. */
export function unwrap(json: unknown): JsonRecord {
  const root = asRecord(json);
  const inner = asRecord(root.data);
  return Object.keys(inner).length > 0 ? { ...root, ...inner } : root;
}

function resolveImage(r: JsonRecord): string | null {
  const raw = r.image_url ?? r.image ?? r.thumbnail ?? r.photo ?? r.picture;
  if (typeof raw !== "string" || raw.length === 0) return null;
  if (/^https?:\/\//i.test(raw)) return raw;
  const path = raw.replace(/^\/+/, "");
  return `${API_ORIGIN}/${path.startsWith("storage/") ? path : `storage/${path}`}`;
}

export function normalizeProduct(raw: unknown): Product {
  const r = unwrap(raw);
  return {
    id: asString(r.id),
    name: asString(r.name ?? r.title, "Producto"),
    description: asString(r.description ?? r.details),
    price: asNumber(r.price ?? r.unit_price),
    image: resolveImage(r),
    stock: r.stock == null ? null : asNumber(r.stock),
  };
}

export function normalizePaginated<T>(json: unknown, mapper: (raw: unknown) => T): Paginated<T> {
  const root = asRecord(json);
  const list = Array.isArray(json)
    ? json
    : asArray(root.data).length > 0 || Array.isArray(root.data)
      ? asArray(root.data)
      : asArray(root.products ?? root.items ?? root.orders);
  const meta = asRecord(root.meta ?? root);
  return {
    items: list.map(mapper),
    page: asNumber(meta.current_page, 1),
    lastPage: asNumber(meta.last_page, 1),
    total: asNumber(meta.total, list.length),
  };
}

function normalizeOrderItem(raw: unknown): OrderItem {
  const r = asRecord(raw);
  const product = asRecord(r.product);
  return {
    name: asString(r.name ?? r.product_name ?? product.name, "Producto"),
    quantity: asNumber(r.quantity ?? r.qty, 1),
    price: asNumber(r.price ?? r.unit_price ?? product.price),
  };
}

export function normalizeOrder(raw: unknown): Order {
  const r = unwrap(raw);
  const items = asArray(r.items ?? r.order_items ?? r.products).map(normalizeOrderItem);
  const created = r.created_at ?? r.createdAt;
  return {
    id: asString(r.id),
    status: asString(r.status, "pending"),
    total: asNumber(r.total ?? r.total_amount ?? r.amount, items.reduce((s, i) => s + i.price * i.quantity, 0)),
    createdAt: typeof created === "string" ? created : null,
    items,
  };
}

/** Busca el token en las formas más comunes de respuesta de Laravel (Sanctum/Passport/JWT). */
export function extractToken(json: unknown): string | null {
  const r = unwrap(json);
  const candidate = r.token ?? r.access_token ?? r.plainTextToken ?? r.jwt;
  return typeof candidate === "string" && candidate.length > 0 ? candidate : null;
}

export function extractId(json: unknown): string | null {
  const r = unwrap(json);
  const order = asRecord(r.order);
  const id = r.id ?? order.id ?? r.order_id;
  return id == null ? null : String(id);
}

/** URL de Stripe Checkout devuelta por la API. */
export function extractCheckoutUrl(json: unknown): string | null {
  const r = unwrap(json);
  const candidate = r.url ?? r.checkout_url ?? r.session_url ?? r.payment_url ?? r.redirect_url;
  return typeof candidate === "string" && /^https?:\/\//i.test(candidate) ? candidate : null;
}
