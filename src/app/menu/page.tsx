"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FadeIn,
  SplitTextReveal,
  ScrollProgress,
  StaggerChildren,
  StaggerItem,
} from "@/components/animations";
import { useCart } from "@/lib/cart-context";
import { fetchMenu } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import type { MenuCategory } from "@/types";

export default function MenuPage() {
  const { addItem } = useCart();
  const [menu, setMenu] = useState<MenuCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  useEffect(() => {
    fetchMenu()
      .then((data) => {
        setMenu(data);
        if (data.length > 0) setActiveCategory(data[0].category);
      })
      .finally(() => setLoading(false));
  }, []);

  const filteredMenu = activeCategory
    ? menu.filter((c) => c.category === activeCategory)
    : menu;

  return (
    <>
      <ScrollProgress />
      <div className="min-h-screen bg-[#0a0a0a] pt-24 pb-20">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn className="text-center">
            <p
              className="text-sm font-bold uppercase tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              Live from our POS
            </p>
            <SplitTextReveal
              as="h1"
              text="Our Menu"
              className="mt-4 text-4xl font-black uppercase tracking-tight md:text-6xl"
            />
            <p className="mx-auto mt-4 max-w-xl text-base text-white/50">
              Pulled fresh from our kitchen system. Prices and availability update in
              real time.
            </p>
          </FadeIn>

          {loading ? (
            <div className="mt-20 flex justify-center">
              <motion.div
                className="h-8 w-8 rounded-full border-2 border-t-transparent"
                style={{ borderColor: "var(--accent)", borderTopColor: "transparent" }}
                animate={{ rotate: 360 }}
                transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
              />
            </div>
          ) : (
            <>
              {/* Category Tabs */}
              <div className="mt-10 flex flex-wrap justify-center gap-2">
                {menu.map((cat) => (
                  <button
                    key={cat.category}
                    type="button"
                    onClick={() => setActiveCategory(cat.category)}
                    className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest transition-colors ${
                      activeCategory === cat.category
                        ? "text-white"
                        : "text-white/40 hover:text-white/70"
                    }`}
                    style={
                      activeCategory === cat.category
                        ? { backgroundColor: "var(--accent)" }
                        : { backgroundColor: "transparent", border: "1px solid rgba(255,255,255,0.1)" }
                    }
                  >
                    {cat.category}
                  </button>
                ))}
              </div>

              {/* Menu Items */}
              <div className="mt-10 space-y-12">
                {filteredMenu.map((cat) => (
                  <FadeIn key={cat.category}>
                    <div className="mb-6 text-center">
                      <h2
                        className="text-xs font-black uppercase tracking-[0.3em]"
                        style={{ color: "var(--accent)" }}
                      >
                        {cat.category}
                      </h2>
                      <div
                        className="mx-auto mt-2 h-0.5 w-16"
                        style={{ backgroundColor: "var(--accent)" }}
                      />
                    </div>
                    <StaggerChildren className="space-y-3">
                      {cat.items.map((item) => (
                        <StaggerItem key={item.id}>
                          <div className="group flex items-center justify-between rounded-lg border border-white/5 bg-[#1a1a1a] px-5 py-4 transition-colors hover:border-[var(--accent-border)]">
                            <div className="flex-1">
                              <div className="flex items-center gap-3">
                                <span className="text-sm font-semibold text-white">
                                  {item.name}
                                </span>
                                {!item.available && (
                                  <span className="rounded bg-red-500/20 px-2 py-0.5 text-[10px] font-bold text-red-400">
                                    Sold Out
                                  </span>
                                )}
                              </div>
                              <p className="mt-1 text-xs text-white/40">
                                {item.description}
                              </p>
                              {item.tags && item.tags.length > 0 && (
                                <div className="mt-2 flex gap-1">
                                  {item.tags.map((tag) => (
                                    <span
                                      key={tag}
                                      className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-white/30"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                            <div className="flex items-center gap-3 ml-4">
                              <span
                                className="text-sm font-bold"
                                style={{ color: "var(--accent)" }}
                              >
                                {formatPrice(item.price)}
                              </span>
                              <button
                                type="button"
                                onClick={() => addItem(item)}
                                disabled={!item.available}
                                className="flex-shrink-0 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
                                style={{
                                  backgroundColor: "var(--accent-soft)",
                                  color: "var(--accent)",
                                }}
                              >
                                Add
                              </button>
                            </div>
                          </div>
                        </StaggerItem>
                      ))}
                    </StaggerChildren>
                  </FadeIn>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
