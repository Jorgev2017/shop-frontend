import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { Header } from "@/components/Header";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Tienda Kodigo", template: "%s · Tienda Kodigo" },
  description: "Tienda en línea: catálogo, carrito y pagos seguros con Stripe.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={bricolage.variable}>
      <body>
        <Header />
        <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:py-10">{children}</main>
        <footer className="border-t border-line py-6 text-center text-sm text-ink/60">
          Proyecto Módulo 4 · Kodigo Academy · Next.js + Laravel + Stripe
        </footer>
      </body>
    </html>
  );
}
