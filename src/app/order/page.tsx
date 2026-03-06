"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FadeIn,
  SplitTextReveal,
  ScrollProgress,
} from "@/components/animations";
import { useCart } from "@/lib/cart-context";
import { submitOrder } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";
import type { Order } from "@/types";

type Step = "cart" | "checkout" | "confirmation";

export default function OrderPage() {
  const { items, totalItems, totalPrice, removeItem, addItem, clearCart } =
    useCart();
  const [step, setStep] = useState<Step>(totalItems > 0 ? "cart" : "cart");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [tableNumber, setTableNumber] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const result = await submitOrder({
        items: items.map((i) => ({
          menuItemId: i.menuItem.id,
          quantity: i.quantity,
        })),
        customerName: name,
        customerEmail: email || undefined,
        notes: notes || undefined,
        promoCode: promoCode || undefined,
        tableNumber: tableNumber ? parseInt(tableNumber) : undefined,
      });
      setOrder(result);
      clearCart();
      setStep("confirmation");
    } catch {
      setError("Failed to place order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <ScrollProgress />
      <div className="min-h-screen bg-[#0a0a0a] pt-24 pb-20">
        <div className="mx-auto max-w-2xl px-6">
          <FadeIn className="text-center">
            <p
              className="text-sm font-bold uppercase tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              Your Order
            </p>
            <SplitTextReveal
              as="h1"
              text={
                step === "confirmation"
                  ? "Order Confirmed!"
                  : step === "checkout"
                    ? "Checkout"
                    : "Your Cart"
              }
              className="mt-4 text-4xl font-black uppercase tracking-tight md:text-6xl"
            />
          </FadeIn>

          {/* Progress Steps */}
          <div className="mt-8 flex items-center justify-center gap-2">
            {(["cart", "checkout", "confirmation"] as Step[]).map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                    step === s || (s === "cart" && step !== "cart") || (s === "checkout" && step === "confirmation")
                      ? "text-white"
                      : "border border-white/20 text-white/30"
                  }`}
                  style={
                    step === s || (s === "cart" && step !== "cart") || (s === "checkout" && step === "confirmation")
                      ? { backgroundColor: "var(--accent)" }
                      : {}
                  }
                >
                  {i + 1}
                </div>
                {i < 2 && (
                  <div className="h-px w-8 bg-white/10" />
                )}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* Cart Step */}
            {step === "cart" && (
              <motion.div
                key="cart"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="mt-10"
              >
                {totalItems === 0 ? (
                  <div className="rounded-xl border border-white/10 bg-[#1a1a1a] p-10 text-center">
                    <p className="text-lg text-white/40">Your cart is empty</p>
                    <Link
                      href="/menu"
                      className="mt-6 inline-block rounded-full px-8 py-3 text-sm font-bold uppercase tracking-widest text-white transition-transform hover:scale-105"
                      style={{ backgroundColor: "var(--accent)" }}
                    >
                      Browse Menu
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div
                        key={item.menuItem.id}
                        className="flex items-center justify-between rounded-lg border border-white/5 bg-[#1a1a1a] px-5 py-4"
                      >
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-white">
                            {item.menuItem.name}
                          </p>
                          <p className="text-xs text-white/40">
                            {formatPrice(item.menuItem.price)} each
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => removeItem(item.menuItem.id)}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white/60 hover:text-white"
                          >
                            -
                          </button>
                          <span className="w-6 text-center text-sm font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => addItem(item.menuItem)}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white/60 hover:text-white"
                          >
                            +
                          </button>
                          <span
                            className="ml-2 min-w-[60px] text-right text-sm font-bold"
                            style={{ color: "var(--accent)" }}
                          >
                            {formatPrice(item.menuItem.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    ))}

                    <div className="mt-6 rounded-xl border border-white/10 bg-[#1a1a1a] p-5">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-white/60">
                          Total ({totalItems} items)
                        </span>
                        <span
                          className="text-xl font-black"
                          style={{ color: "var(--accent)" }}
                        >
                          {formatPrice(totalPrice)}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStep("checkout")}
                        className="mt-4 w-full rounded-full py-3 text-sm font-bold uppercase tracking-widest text-white transition-transform hover:scale-[1.02]"
                        style={{ backgroundColor: "var(--accent)" }}
                      >
                        Proceed to Checkout
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* Checkout Step */}
            {step === "checkout" && (
              <motion.div
                key="checkout"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="mt-10"
              >
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="rounded-xl border border-white/10 bg-[#1a1a1a] p-6">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-white/60">
                      Your Details
                    </h3>
                    <div className="mt-4 space-y-3">
                      <input
                        required
                        type="text"
                        placeholder="Name *"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-lg border border-white/10 bg-[#111] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[var(--accent)]"
                      />
                      <input
                        type="email"
                        placeholder="Email (for receipt)"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-lg border border-white/10 bg-[#111] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[var(--accent)]"
                      />
                      <input
                        type="number"
                        placeholder="Table Number (if dining in)"
                        value={tableNumber}
                        onChange={(e) => setTableNumber(e.target.value)}
                        min={1}
                        max={20}
                        className="w-full rounded-lg border border-white/10 bg-[#111] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[var(--accent)]"
                      />
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#1a1a1a] p-6">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-white/60">
                      Extras
                    </h3>
                    <div className="mt-4 space-y-3">
                      <textarea
                        placeholder="Special instructions..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        rows={2}
                        className="w-full rounded-lg border border-white/10 bg-[#111] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[var(--accent)]"
                      />
                      <input
                        type="text"
                        placeholder="Promo code"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="w-full rounded-lg border border-white/10 bg-[#111] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[var(--accent)]"
                      />
                    </div>
                  </div>

                  {/* Order Summary */}
                  <div className="rounded-xl border border-white/10 bg-[#1a1a1a] p-6">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-white/60">
                      Order Summary
                    </h3>
                    <div className="mt-3 space-y-2">
                      {items.map((item) => (
                        <div
                          key={item.menuItem.id}
                          className="flex justify-between text-xs text-white/50"
                        >
                          <span>
                            {item.menuItem.name} &times; {item.quantity}
                          </span>
                          <span>
                            {formatPrice(item.menuItem.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                      <div className="border-t border-white/10 pt-2 flex justify-between">
                        <span className="font-semibold text-white/60">Total</span>
                        <span
                          className="font-bold"
                          style={{ color: "var(--accent)" }}
                        >
                          {formatPrice(totalPrice)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {error && (
                    <p className="rounded-lg bg-red-500/10 p-3 text-center text-sm text-red-400">
                      {error}
                    </p>
                  )}

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep("cart")}
                      className="flex-1 rounded-full border border-white/20 py-3 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:border-white"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 rounded-full py-3 text-sm font-bold uppercase tracking-widest text-white transition-transform hover:scale-[1.02] disabled:opacity-50"
                      style={{ backgroundColor: "var(--accent)" }}
                    >
                      {submitting ? "Placing Order..." : "Place Order"}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* Confirmation Step */}
            {step === "confirmation" && (
              <motion.div
                key="confirmation"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-10"
              >
                <div className="rounded-xl border border-white/10 bg-[#1a1a1a] p-10 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 15, stiffness: 200 }}
                  >
                    <svg
                      className="mx-auto h-16 w-16"
                      style={{ color: "var(--accent)" }}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </motion.div>

                  <h2 className="mt-6 text-2xl font-bold uppercase tracking-tight">
                    Order Confirmed!
                  </h2>
                  {order && (
                    <p className="mt-2 text-sm text-white/50">
                      Order ID: {order.id}
                    </p>
                  )}
                  <p className="mt-4 text-base text-white/60">
                    Your order is being prepared. Sit tight — we&apos;ll have it ready
                    shortly!
                  </p>

                  <div className="mt-8 flex flex-wrap justify-center gap-4">
                    <Link
                      href="/menu"
                      className="rounded-full border border-white/20 px-8 py-3 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:border-white"
                    >
                      Order More
                    </Link>
                    <Link
                      href="/"
                      className="rounded-full px-8 py-3 text-sm font-bold uppercase tracking-widest text-white"
                      style={{ backgroundColor: "var(--accent)" }}
                    >
                      Home
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
