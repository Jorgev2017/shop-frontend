import type { Metadata } from "next";
import Link from "next/link";
import { btnGhost, btnPrimary } from "@/lib/ui";

export const metadata: Metadata = { title: "Pago cancelado", robots: { index: false } };

export default function CancelPage() {
  return (
    <section className="mx-auto max-w-md py-16 text-center">
      <h1 className="text-3xl font-extrabold tracking-tight">Pago cancelado</h1>
      <p className="mt-3 text-ink/70">No se realizó ningún cobro. Tu carrito sigue guardado por si quieres intentarlo otra vez.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/checkout" className={btnPrimary}>Reintentar pago</Link>
        <Link href="/cart" className={btnGhost}>Revisar carrito</Link>
      </div>
    </section>
  );
}
