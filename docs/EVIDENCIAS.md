# Guía de evidencias (checklist de entrega)

Crea la carpeta `docs/evidencias/` y guarda ahí cada archivo. Marca lo que ya tienes.

## 1. Swagger (endpoints consumidos)
- [ ] `swagger-auth.png` – POST /register y POST /login
- [ ] `swagger-products.png` – GET /products y GET /products/{id}
- [ ] `swagger-orders.png` – POST /orders, GET /orders
- [ ] `swagger-pay.png` – endpoint de pago con Stripe

## 2. Flujo completo de compra (en orden)
- [ ] `01-catalogo.png`
- [ ] `02-detalle.png`
- [ ] `03-registro.png` y `04-login.png`
- [ ] `05-carrito.png`
- [ ] `06-checkout.png`
- [ ] `07-stripe.png` (pantalla de Stripe Checkout con tarjeta 4242…)
- [ ] `08-confirmacion.png`
- [ ] `09-historial.png` (con la orden recién creada → demuestra que no hay UI desactualizada)
- [ ] (Extra) `10-error-reintento.png` – apaga la API y muestra el botón "Reintentar"
- [ ] (Extra) `11-cookie-httponly.png` – DevTools → Application → Cookies, columna HttpOnly ✓

## 3. Lighthouse (objetivo: Performance ≥ 90)
1. `npm run build && npm start`  (**nunca** midas con `npm run dev`).
2. Chrome en **modo incógnito** (sin extensiones) → `http://localhost:3000/products`.
3. DevTools → Lighthouse → Mode: Navigation → Device: **Mobile** → Performance (+ el resto si quieres).
4. Guarda el reporte: menú ⋮ → *Save as HTML* y también una captura del puntaje.
5. Repite en `/products/1` (o un id real) y adjunta ambos.

Si te quedas debajo de 90:
- Revisa que las imágenes de la API no pesen varios MB (comprímelas en Laravel).
- La primera imagen ya usa `priority`; verifica que el LCP sea esa imagen.
- Cierra pestañas/extensiones y repite 3 veces; toma la mejor.
- Si la API es lenta, el TTFB sube: prueba con la API local.
