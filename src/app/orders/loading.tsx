import { OrdersSkeleton } from "@/components/Skeletons";

export default function Loading() {
  return (
    <section aria-busy="true" aria-label="Cargando órdenes">
      <div className="skeleton mb-8 h-10 w-48" />
      <OrdersSkeleton />
    </section>
  );
}
