# Tienda Kodigo – Frontend E-commerce (Next.js 16)

Frontend en **Next.js 16 (App Router) + TypeScript estricto + Tailwind v4** que consume la API REST de e-commerce
(**Laravel 12 + Swagger + Stripe**). Flujo completo: catálogo → registro/login → carrito → orden → pago en Stripe → confirmación → historial.

## Stack y decisiones

| Necesidad | Solución |
|---|---|
| Lecturas (catálogo, detalle, órdenes) | **Server Components** con `fetch` en servidor (`src/lib/services.ts`) |
| Mutaciones (login, registro, crear orden, pago) | **Server Actions** (`src/actions/`) |
| Token seguro | Cookie **httpOnly** (`SameSite=Lax`, `Secure` en producción); JS del navegador nunca lo lee |
| Protección de rutas | `src/proxy.ts` (en Next 16 reemplaza a `middleware.ts`) |
| Logout | **Route Handler** `POST /api/auth/logout` borra la cookie |
| Carrito | **Zustand** con `persist` (localStorage). Solo viaja `product_id` + `quantity`; el servidor calcula precios |
| UI desactualizada tras mutar | `revalidateTag("orders","max")` + `revalidatePath("/orders")` |
| Rendimiento | `next/image`, `next/font`, `loading.tsx`, `<Suspense>`, `fetch` con `revalidate` + tags, `cache()` para deduplicar |
| Resiliencia | `error.tsx` con botón **Reintentar** en `/`, `/products`, `/checkout`, `/orders` |

## Ejecutar el proyecto

Requisitos: Node.js ≥ 20.9 y la API de Laravel corriendo.

```bash
git clone <URL_DE_TU_REPO>
cd shop-frontend
cp .env.example .env.local     # edita API_BASE_URL y APP_URL
npm install
npm run dev                    # http://localhost:3000
```

Para producción / Lighthouse:

```bash
npm run build && npm start
```

### Variables de entorno (`.env.example`)

| Variable | Ejemplo | Uso |
|---|---|---|
| `API_BASE_URL` | `http://localhost:8000/api` | URL base de la API (solo servidor) |
| `APP_URL` | `http://localhost:3000` | Se usa para `success_url` y `cancel_url` de Stripe |

## Rutas implementadas

| Ruta | Acceso | Descripción |
|---|---|---|
| `/products` | Público | Listado paginado (Server Component + Suspense) |
| `/products/[id]` | Público | Detalle con `generateMetadata` (SEO + Open Graph) |
| `/register` | Solo invitados | Registro (Server Action) |
| `/login` | Solo invitados | Login (Server Action) → cookie httpOnly → redirige a `?next=` |
| `/cart` | Público | Carrito persistente |
| `/checkout` | 🔒 Protegida | Crea orden + sesión Stripe → redirige a Stripe |
| `/checkout/success` | 🔒 Protegida | Confirmación de compra (vacía el carrito) |
| `/checkout/cancel` | 🔒 Protegida | Pago cancelado, permite reintentar |
| `/orders` | 🔒 Protegida | Historial de órdenes del usuario |
| `POST /api/auth/logout` | Route Handler | Cierra sesión |

## Endpoints de la API consumidos

Definidos en **un solo archivo**: `src/lib/endpoints.ts`.

| Método | Endpoint | Dónde se usa |
|---|---|---|
| POST | `/register` | `registerAction` |
| POST | `/login` | `loginAction` |
| GET | `/products?page=n` | Catálogo |
| GET | `/products/{id}` | Detalle |
| POST | `/orders` | `checkoutAction` (crea la orden) |
| POST | `/orders/{id}/pay` | `checkoutAction` (sesión Stripe) |
| GET | `/orders` | Historial |
| GET | `/orders/{id}` | Confirmación de compra |

> Si tu Swagger usa otras rutas o formatos, solo cambia `endpoints.ts` y, si hace falta, `src/lib/normalize.ts`.

## Flujo de pago

1. En `/checkout`, el Server Action `checkoutAction` envía `{ items: [{ product_id, quantity }] }` a `POST /orders`.
2. Invalida el caché del historial (`revalidateTag` + `revalidatePath`).
3. Llama al endpoint de pago, recibe la URL de Stripe Checkout y hace `redirect(url)`.
4. Stripe regresa a `/checkout/success?order=ID` (pago) o `/checkout/cancel` (cancelado).

Tarjeta de prueba de Stripe: `4242 4242 4242 4242`, cualquier fecha futura y CVC.

## Estructura

```
src/
├── actions/        # Server Actions (auth.ts, orders.ts)
├── app/            # Rutas, loading.tsx y error.tsx por segmento
├── components/     # UI (Server y Client Components)
├── lib/            # api.ts, auth.ts, services.ts, endpoints.ts, normalize.ts, types.ts
├── store/          # cart.ts (Zustand + persist)
└── proxy.ts        # Protección de rutas
```

## Evidencias

Carpeta `docs/evidencias/` (ver `docs/EVIDENCIAS.md` para la lista exacta):

- Capturas de Swagger con los endpoints consumidos
- Capturas / PDF del flujo completo de compra
- Reporte Lighthouse (HTML o PDF)

## Scripts

`npm run dev` · `npm run build` · `npm start` · `npm run lint` · `npm run typecheck`
