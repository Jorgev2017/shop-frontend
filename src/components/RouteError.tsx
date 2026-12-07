"use client";

import Link from "next/link";
import { useEffect } from "react";
import { btnGhost, btnPrimary } from "@/lib/ui";

interface Props {
  error: Error & { digest?: string };
  reset: () => void;
  title?: string;
  backHref?: string;
  backLabel?: string;
}

/** UI de error reutilizable con reintento. Se usa desde los error.tsx de cada segmento. */
export function RouteError({
  error,
  reset,
  title = "Algo salió mal",
  backHref = "/products",
  backLabel = "Ir al catálogo",
}: Props) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="mx-auto max-w-lg rounded-lg border border-danger/30 bg-white p-8 text-center">
      <h2 className="text-xl font-bold text-danger">{title}</h2>
      <p className="mt-2 text-sm text-ink/70">
        {error.message || "No pudimos cargar esta sección."} Revisa tu conexión e inténtalo otra vez.
      </p>
      {error.digest && <p className="mt-1 text-xs text-ink/40">Código: {error.digest}</p>}
      <div className="mt-6 flex justify-center gap-3">
        <button type="button" onClick={reset} className={btnPrimary}>Reintentar</button>
        <Link href={backHref} className={btnGhost}>{backLabel}</Link>
      </div>
    </div>
  );
}
