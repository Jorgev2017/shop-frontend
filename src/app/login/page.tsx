import type { Metadata } from "next";
import { AuthForm } from "@/components/AuthForm";

export const metadata: Metadata = { title: "Iniciar sesión" };

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <div className="mx-auto max-w-md">
      <h1 className="text-3xl font-extrabold tracking-tight">Iniciar sesión</h1>
      <p className="mt-2 mb-8 text-ink/70">Entra para comprar y ver tu historial de órdenes.</p>
      <AuthForm mode="login" next={next ?? "/products"} />
    </div>
  );
}
