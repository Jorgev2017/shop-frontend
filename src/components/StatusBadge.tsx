const STYLES: Record<string, { label: string; cls: string }> = {
  paid: { label: "Pagada", cls: "bg-ok/10 text-ok" },
  completed: { label: "Completada", cls: "bg-ok/10 text-ok" },
  pending: { label: "Pendiente", cls: "bg-warn/10 text-warn" },
  cancelled: { label: "Cancelada", cls: "bg-danger/10 text-danger" },
  canceled: { label: "Cancelada", cls: "bg-danger/10 text-danger" },
  failed: { label: "Fallida", cls: "bg-danger/10 text-danger" },
};

export function StatusBadge({ status }: { status: string }) {
  const style = STYLES[status.toLowerCase()] ?? { label: status, cls: "bg-sand text-ink" };
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${style.cls}`}>{style.label}</span>;
}
