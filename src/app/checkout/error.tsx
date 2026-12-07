"use client";

import { RouteError } from "@/components/RouteError";

export default function Error(props: { error: Error & { digest?: string }; reset: () => void }) {
  return <RouteError {...props} title="No pudimos preparar tu pago" backHref="/cart" backLabel="Volver al carrito" />;
}
