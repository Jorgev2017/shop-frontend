export default function Loading() {
  return (
    <section aria-busy="true" aria-label="Cargando checkout">
      <div className="skeleton mb-8 h-10 w-64" />
      <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
        <div className="skeleton h-64" />
        <div className="skeleton h-48" />
      </div>
    </section>
  );
}
