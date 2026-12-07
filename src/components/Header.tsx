import Link from "next/link";
import { Suspense } from "react";
import { isAuthenticated } from "@/lib/auth";
import { btnGhost } from "@/lib/ui";
import { CartLink } from "./CartLink";

async function AuthNav() {
  const loggedIn = await isAuthenticated();
  return loggedIn ? (
    <>
      <Link href="/orders" className="text-sm font-medium hover:text-accent">Mis órdenes</Link>
      <form action="/api/auth/logout" method="post">
        <button type="submit" className={btnGhost}>Cerrar sesión</button>
      </form>
    </>
  ) : (
    <>
      <Link href="/login" className="text-sm font-medium hover:text-accent">Iniciar sesión</Link>
      <Link href="/register" className={btnGhost}>Crear cuenta</Link>
    </>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/products" className="text-lg font-extrabold tracking-tight">
          Tienda<span className="text-accent">Kodigo</span>
        </Link>
        <nav aria-label="Principal" className="flex items-center gap-4">
          <Link href="/products" className="hidden text-sm font-medium hover:text-accent sm:block">Catálogo</Link>
          <Suspense fallback={<div className="skeleton h-8 w-32" />}>
            <AuthNav />
          </Suspense>
          <CartLink />
        </nav>
      </div>
    </header>
  );
}
