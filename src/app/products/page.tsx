import type { Metadata } from "next";
import { Suspense } from "react";
import { Pagination } from "@/components/Pagination";
import { ProductCard } from "@/components/ProductCard";
import { ProductGridSkeleton } from "@/components/Skeletons";
import { getProducts } from "@/lib/services";

export const metadata: Metadata = {
  title: "Catálogo",
  description: "Explora todos los productos disponibles en Tienda Kodigo.",
};

/** Sección pesada: se carga con streaming dentro de <Suspense>. */
async function ProductList({ page }: { page: number }) {
  const { items, lastPage } = await getProducts(page);

  if (items.length === 0) {
    return <p className="rounded-lg border border-dashed border-line p-10 text-center text-ink/60">Aún no hay productos publicados.</p>;
  }

  return (
    <>
      <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {items.map((product, index) => (
          <ProductCard key={product.id} product={product} priority={index < 4} />
        ))}
      </ul>
      <Pagination page={page} lastPage={lastPage} basePath="/products" />
    </>
  );
}

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page: rawPage } = await searchParams;
  const page = Math.max(1, Number.parseInt(rawPage ?? "1", 10) || 1);

  return (
    <section>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Catálogo</h1>
        <p className="mt-2 max-w-prose text-ink/70">Elige tus productos, agrégalos al carrito y paga de forma segura con Stripe.</p>
      </div>
      <Suspense key={page} fallback={<ProductGridSkeleton />}>
        <ProductList page={page} />
      </Suspense>
    </section>
  );
}
