"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";

export function FloatingCart() {
  const { items, totalItems, totalPrice, removeItem } = useCart();
  const [open, setOpen] = useState(false);

  if (totalItems === 0) return null;

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            type="button"
            onClick={() => setOpen(true)}
            className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg transition-transform hover:scale-110 md:bottom-8 md:right-8"
            style={{ backgroundColor: "var(--accent)" }}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
            </svg>
            <span
              className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[10px] font-black"
              style={{ color: "var(--accent)" }}
            >
              {totalItems}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-md rounded-t-2xl border-t border-white/10 bg-[#1a1a1a] p-5 shadow-2xl md:inset-x-auto md:bottom-8 md:right-8 md:left-auto md:rounded-2xl md:border"
          >
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-sm font-bold uppercase tracking-widest text-white">
                Your Cart
              </h4>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full p-1 text-white/40 transition-colors hover:text-white"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="max-h-52 space-y-2 overflow-y-auto pr-1">
              {items.map((item) => (
                <div
                  key={item.menuItem.id}
                  className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium text-white">
                      {item.menuItem.name}
                      <span className="ml-2 text-white/40">&times;{item.quantity}</span>
                    </p>
                    <p className="text-[10px]" style={{ color: "var(--accent)" }}>
                      {formatPrice(item.menuItem.price)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.menuItem.id)}
                    className="ml-3 flex-shrink-0 rounded-full p-1 text-white/30 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-3 border-t border-white/10 pt-4">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-white/60">Total</span>
                <span className="font-bold" style={{ color: "var(--accent)" }}>
                  {formatPrice(totalPrice)}
                </span>
              </div>
              <Link
                href="/order"
                onClick={() => setOpen(false)}
                className="block w-full rounded-full py-2.5 text-center text-xs font-bold uppercase tracking-widest text-white transition-transform hover:scale-[1.02]"
                style={{ backgroundColor: "var(--accent)" }}
              >
                Checkout &rarr;
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
