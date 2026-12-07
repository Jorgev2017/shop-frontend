import type { Metadata } from "next";
import { CartView } from "@/components/CartView";

export const metadata: Metadata = { title: "Carrito" };

export default function CartPage() {
  return (
    <section>
      <h1 className="mb-8 text-3xl font-extrabold tracking-tight">Tu carrito</h1>
      <CartView />
    </section>
  );
}
