import Link from "next/link";
import { btnGhost } from "@/lib/ui";

export function Pagination({ page, lastPage, basePath }: { page: number; lastPage: number; basePath: string }) {
  if (lastPage <= 1) return null;
  const href = (p: number) => `${basePath}?page=${p}`;
  return (
    <nav aria-label="Paginación" className="mt-10 flex items-center justify-center gap-4">
      {page > 1 ? (
        <Link href={href(page - 1)} className={btnGhost}>Anterior</Link>
      ) : (
        <span className={`${btnGhost} pointer-events-none opacity-40`} aria-disabled>Anterior</span>
      )}
      <span className="text-sm text-ink/70">Página {page} de {lastPage}</span>
      {page < lastPage ? (
        <Link href={href(page + 1)} className={btnGhost}>Siguiente</Link>
      ) : (
        <span className={`${btnGhost} pointer-events-none opacity-40`} aria-disabled>Siguiente</span>
      )}
    </nav>
  );
}
