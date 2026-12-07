import Link from "next/link";
import { btnPrimary } from "@/lib/ui";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md py-20 text-center">
      <h1 className="text-3xl font-bold">No encontramos esa página</h1>
      <p className="mt-3 text-ink/70">El producto o la ruta que buscas no existe o fue retirada.</p>
      <Link href="/products" className={`${btnPrimary} mt-6`}>Volver al catálogo</Link>
    </div>
  );
}
