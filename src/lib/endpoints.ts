/**
 * ÚNICO lugar donde viven las rutas de la API.
 * Compáralas con tu Swagger y ajusta si tu backend usa otros nombres.
 */
export const ENDPOINTS = {
  register: "/register",
  login: "/login",
  products: "/products",
  product: (id: string) => `/products/${encodeURIComponent(id)}`,
  orders: "/orders",
  order: (id: string) => `/orders/${encodeURIComponent(id)}`,
  /** Crea la sesión de pago de Stripe para una orden */
  payOrder: (id: string) => `/orders/${encodeURIComponent(id)}/pay`,
} as const;
