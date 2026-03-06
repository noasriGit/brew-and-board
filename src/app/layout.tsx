import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import { Navbar } from "@/components/navbar";
import { FloatingCart } from "@/components/floating-cart";

export const metadata: Metadata = {
  title: "Brew & Board — Craft Coffee & Board Games",
  description:
    "Austin's coziest coffee shop and board game café. Browse our menu, reserve a game table, and order online.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0a0a0a] text-white antialiased">
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <FloatingCart />
        </CartProvider>
      </body>
    </html>
  );
}
