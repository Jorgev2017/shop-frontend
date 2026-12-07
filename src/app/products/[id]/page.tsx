import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/AddToCartButton";
import { ApiError } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import { getProduct } from "@/lib/services";
import type { Product } from "@/lib/types";

type Params = { params: Promise<{ id: string }> };

async function loadProduct(id: string): Promise<Product> {
  try {
    return await getProduct(id);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }
}

/** Metadata SEO por producto (title, description, Open Graph). */
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  try {
    const product = await getProduct(id);
    const description = product.description.slice(0, 155) || `Compra ${product.name} en Tienda Kodigo.`;
    return {
      title: product.name,
      description,
      openGraph: {
        title: product.name,
        description,
        type: "website",
        images: product.image ? [{ url: product.image, alt: product.name }] : undefined,
      },
    };
  } catch {
    return { title: "Producto" };
  }
}

export default async function ProductDetailPage({ params }: Params) {
  const { id } = await params;
  const product = await loadProduct(id);
  const lowStock = product.stock !== null && product.stock > 0 && product.stock <= 5;

  return (
    <article>
      <Link href="/products" className="text-sm font-medium text-accent hover:underline">← Volver al catálogo</Link>
      <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="relative aspect-square overflow-hidden rounded-lg border border-line bg-sand">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-ink/40">Sin imagen</div>
          )}
        </div>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">{product.name}</h1>
          <p className="mt-3 text-2xl font-semibold">{formatPrice(product.price)}</p>
          {product.stock !== null && (
            <p className={`mt-2 text-sm font-medium ${product.stock <= 0 ? "text-danger" : lowStock ? "text-warn" : "text-ok"}`}>
              {product.stock <= 0 ? "Agotado" : lowStock ? `Quedan solo ${product.stock}` : "Disponible"}
            </p>
          )}
          <p className="mt-6 max-w-prose whitespace-pre-line leading-relaxed text-ink/80">
            {product.description || "Este producto aún no tiene descripción."}
          </p>
          <AddToCartButton product={product} className="mt-8 w-full sm:w-auto sm:min-w-64" />
        </div>
      </div>
    </article>
  );
}
