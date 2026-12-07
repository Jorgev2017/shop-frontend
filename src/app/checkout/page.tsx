import type { Metadata } from "next";
import { CheckoutForm } from "@/components/CheckoutForm";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <section>
      <h1 className="mb-8 text-3xl font-extrabold tracking-tight">Finalizar compra</h1>
      <CheckoutForm />
    </section>
  );
}
