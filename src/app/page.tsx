"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FadeIn,
  SplitTextReveal,
  ScrollProgress,
  StaggerChildren,
  StaggerItem,
} from "@/components/animations";
import { useCart } from "@/lib/cart-context";
import { MOCK_MENU_ITEMS } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";

const FEATURED = MOCK_MENU_ITEMS.filter((i) =>
  i.tags?.includes("popular")
).slice(0, 3);

const STATS = [
  { label: "Coffee Drinks", value: "50+" },
  { label: "Board Games", value: "200+" },
  { label: "Happy Customers", value: "10K+" },
];

export default function HomePage() {
  const { addItem } = useCart();

  return (
    <>
      <ScrollProgress />

      {/* Hero */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1210] via-[#0a0a0a] to-[#111]" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: 4 + i * 2,
                height: 4 + i * 2,
                backgroundColor: "var(--accent)",
                left: `${20 + i * 15}%`,
                top: `${30 + i * 10}%`,
              }}
              animate={{ y: [-10, 10, -10], opacity: [0.1, 0.25, 0.1] }}
              transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
        </div>

        <div className="relative z-10 mx-auto w-full max-w-4xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p
              className="text-sm font-bold uppercase tracking-[0.3em]"
              style={{ color: "var(--accent)" }}
            >
              Craft Coffee & Board Games
            </p>
          </motion.div>

          <SplitTextReveal
            as="h1"
            text="Brew & Board"
            className="mt-4 text-6xl font-black uppercase leading-[0.95] tracking-tight md:text-9xl"
            delay={0.1}
          />

          <motion.p
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/60 md:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            Sip, play, repeat. Austin&apos;s coziest café where great coffee meets
            legendary board games. Browse our live menu, reserve a game table, and order
            ahead — all from your phone.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href="/menu"
              className="rounded-full border-2 border-white/30 px-10 py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:border-white"
            >
              View Menu
            </Link>
            <Link
              href="/reserve"
              className="rounded-full px-10 py-4 text-sm font-bold uppercase tracking-widest text-white transition-transform hover:scale-105"
              style={{ backgroundColor: "var(--accent)" }}
            >
              Reserve a Table
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <svg className="h-6 w-6 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="border-y border-white/5 bg-[#111] py-16">
        <div className="mx-auto grid max-w-4xl grid-cols-3 gap-8 px-6">
          {STATS.map((stat) => (
            <FadeIn key={stat.label} className="text-center">
              <p className="text-3xl font-black md:text-5xl" style={{ color: "var(--accent)" }}>
                {stat.value}
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-white/40">
                {stat.label}
              </p>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Featured Items */}
      <section className="bg-[#0a0a0a] py-24">
        <div className="mx-auto max-w-6xl px-6">
          <FadeIn className="text-center">
            <p
              className="text-sm font-bold uppercase tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              Popular Picks
            </p>
            <SplitTextReveal
              as="h2"
              text="Fan Favorites"
              className="mt-4 text-3xl font-bold uppercase tracking-tight md:text-5xl"
            />
          </FadeIn>

          <StaggerChildren className="mt-14 grid gap-6 md:grid-cols-3">
            {FEATURED.map((item) => (
              <StaggerItem key={item.id}>
                <div className="group rounded-xl border border-white/5 bg-[#1a1a1a] p-8 text-center transition-colors hover:border-[var(--accent-border)]">
                  <div
                    className="mx-auto mb-4 h-1 w-10 rounded-full"
                    style={{ backgroundColor: "var(--accent)" }}
                  />
                  <h3 className="text-lg font-bold uppercase tracking-wide text-white">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm text-white/50">{item.description}</p>
                  <p className="mt-3 text-2xl font-black" style={{ color: "var(--accent)" }}>
                    {formatPrice(item.price)}
                  </p>
                  <button
                    type="button"
                    onClick={() => addItem(item)}
                    className="mt-5 rounded-full px-6 py-2 text-xs font-bold uppercase tracking-wider transition-colors hover:text-white"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      color: "var(--accent)",
                    }}
                  >
                    Add to Order
                  </button>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>

          <FadeIn className="mt-12 text-center">
            <Link
              href="/menu"
              className="inline-block rounded-full border-2 border-white/20 px-8 py-3 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:border-white"
            >
              Full Menu &rarr;
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-[#111] py-24">
        <div className="mx-auto max-w-5xl px-6">
          <FadeIn className="text-center">
            <SplitTextReveal
              as="h2"
              text="How It Works"
              className="text-3xl font-bold uppercase tracking-tight md:text-5xl"
            />
          </FadeIn>

          <StaggerChildren className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Browse & Order",
                desc: "Check our live menu from your phone. Add drinks, food, and game rentals to your cart.",
              },
              {
                step: "02",
                title: "Reserve a Table",
                desc: "Pick a time slot and party size. Game tables come with a curated selection of favorites.",
              },
              {
                step: "03",
                title: "Sip & Play",
                desc: "Your order arrives at your table. Grab dice, deal cards, and enjoy the best café experience in Austin.",
              },
            ].map((s) => (
              <StaggerItem key={s.step}>
                <div className="rounded-xl border border-white/5 bg-[#1a1a1a] p-8">
                  <span
                    className="text-4xl font-black"
                    style={{ color: "var(--accent)" }}
                  >
                    {s.step}
                  </span>
                  <h3 className="mt-4 text-lg font-bold uppercase tracking-wide">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/50">
                    {s.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20" style={{ backgroundColor: "var(--accent)" }}>
        <div className="mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <SplitTextReveal
              as="h2"
              text="Ready for Game Night?"
              className="text-3xl font-bold uppercase tracking-tight text-white md:text-5xl"
            />
            <p className="mt-4 text-lg text-white/80">
              Reserve a table, invite your crew, and let us handle the coffee.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/reserve"
                className="rounded-full bg-white px-10 py-4 text-sm font-bold uppercase tracking-widest transition-transform hover:scale-105"
                style={{ color: "var(--accent)" }}
              >
                Book a Table
              </Link>
              <Link
                href="/menu"
                className="rounded-full border-2 border-white/40 px-10 py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:border-white"
              >
                See the Menu
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-[#0a0a0a] py-24">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn className="text-center">
            <SplitTextReveal
              as="h2"
              text="Find Us"
              className="text-3xl font-bold uppercase tracking-tight md:text-5xl"
            />
          </FadeIn>

          <StaggerChildren className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                ),
                icon2: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                ),
                label: "Address",
                value: "1240 Industrial Pkwy, Austin, TX 78758",
              },
              {
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                ),
                label: "Email",
                value: "marcus@brewandboard.com",
              },
              {
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                ),
                label: "Hours",
                value: "Mon-Fri 7am-10pm\nSat-Sun 8am-11pm",
              },
            ].map((item) => (
              <StaggerItem key={item.label}>
                <div className="rounded-xl border border-white/5 bg-[#1a1a1a] p-6 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: "var(--accent-soft)" }}>
                    <svg className="h-5 w-5" style={{ color: "var(--accent)" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {item.icon}
                      {item.icon2}
                    </svg>
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-white/40">
                    {item.label}
                  </p>
                  <p className="mt-2 whitespace-pre-line text-sm font-medium text-white">
                    {item.value}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-[#0a0a0a] py-10">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="text-lg font-bold uppercase tracking-widest text-white">
            Brew & Board
          </p>
          <p className="mt-1 text-sm text-white/40">Craft Coffee & Board Games</p>
          <div
            className="mx-auto mt-2 h-0.5 w-10 rounded-full"
            style={{ backgroundColor: "var(--accent)" }}
          />
          <p className="mt-3 text-sm text-white/30">
            &copy; {new Date().getFullYear()} Brew & Board. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
