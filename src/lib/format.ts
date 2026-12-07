const money = new Intl.NumberFormat("es-SV", { style: "currency", currency: "USD" });

export function formatPrice(value: number): string {
  return money.format(value);
}

export function formatDate(iso: string | null): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat("es-SV", { dateStyle: "medium", timeStyle: "short" }).format(d);
}
