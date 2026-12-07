import type { Metadata } from "next";
import { AuthForm } from "@/components/AuthForm";

export const metadata: Metadata = { title: "Crear cuenta" };

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <div className="mx-auto max-w-md">
      <h1 className="text-3xl font-extrabold tracking-tight">Crear cuenta</h1>
      <p className="mt-2 mb-8 text-ink/70">Regístrate para finalizar tus compras.</p>
      <AuthForm mode="register" next={next ?? "/products"} />
    </div>
  );
}
