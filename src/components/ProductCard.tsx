import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";
import { AddToCartButton } from "./AddToCartButton";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  return (
    <li className="group flex flex-col">
      <Link href={`/products/${product.id}`} className="block overflow-hidden rounded-lg border border-line bg-white">
        <div className="relative aspect-square bg-sand">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority={priority}
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-ink/40">Sin imagen</div>
          )}
        </div>
      </Link>
      <div className="mt-3 flex flex-1 flex-col">
        <Link href={`/products/${product.id}`} className="font-semibold leading-snug hover:text-accent">
          {product.name}
        </Link>
        <p className="mt-1 text-sm font-medium text-ink/70">{formatPrice(product.price)}</p>
        <AddToCartButton product={product} className="mt-3 w-full" />
      </div>
    </li>
  );
}
