import { ProductGridSkeleton } from "@/components/Skeletons";

export default function Loading() {
  return (
    <section aria-busy="true" aria-label="Cargando catálogo">
      <div className="skeleton mb-8 h-10 w-56" />
      <ProductGridSkeleton />
    </section>
  );
}
