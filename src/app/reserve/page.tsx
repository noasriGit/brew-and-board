"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FadeIn,
  SplitTextReveal,
  ScrollProgress,
} from "@/components/animations";
import { fetchAvailability } from "@/lib/api";
import type { TimeSlot } from "@/types";

export default function ReservePage() {
  const [date, setDate] = useState("");
  const [partySize, setPartySize] = useState("2");
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [searched, setSearched] = useState(false);

  async function checkAvailability(e: React.FormEvent) {
    e.preventDefault();
    if (!date) return;
    setLoading(true);
    setSelectedSlot(null);
    try {
      const data = await fetchAvailability(date, parseInt(partySize));
      setSlots(data.slots);
      setSearched(true);
    } finally {
      setLoading(false);
    }
  }

  function handleReserve(e: React.FormEvent) {
    e.preventDefault();
    setConfirmed(true);
  }

  const today = new Date().toISOString().split("T")[0];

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
              Game Night Awaits
            </p>
            <SplitTextReveal
              as="h1"
              text="Reserve a Table"
              className="mt-4 text-4xl font-black uppercase tracking-tight md:text-6xl"
            />
            <p className="mx-auto mt-4 max-w-xl text-base text-white/50">
              Pick your date, party size, and time. We&apos;ll have a table ready with
              your favorite games.
            </p>
          </FadeIn>

          <AnimatePresence mode="wait">
            {confirmed ? (
              <motion.div
                key="confirmed"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-10 rounded-xl border border-white/10 bg-[#1a1a1a] p-10 text-center"
              >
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
                  Reservation Confirmed!
                </h2>
                <p className="mt-4 text-white/60">
                  {name}, we&apos;ve saved your table for{" "}
                  <strong className="text-white">{partySize}</strong> on{" "}
                  <strong className="text-white">{date}</strong> at{" "}
                  <strong className="text-white">{selectedSlot}</strong>.
                </p>
                <p className="mt-2 text-sm text-white/40">
                  A confirmation has been sent to {email || "your email"}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmed(false);
                    setSelectedSlot(null);
                    setSlots([]);
                    setSearched(false);
                    setDate("");
                    setName("");
                    setEmail("");
                  }}
                  className="mt-6 rounded-full border border-white/20 px-8 py-3 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:border-white"
                >
                  Make Another Reservation
                </button>
              </motion.div>
            ) : (
              <motion.div key="form" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                {/* Search Form */}
                <form
                  onSubmit={checkAvailability}
                  className="mt-10 rounded-xl border border-white/10 bg-[#1a1a1a] p-6"
                >
                  <h3 className="text-sm font-bold uppercase tracking-widest text-white/60">
                    Check Availability
                  </h3>
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    <div>
                      <label className="mb-1 block text-xs text-white/40">Date</label>
                      <input
                        required
                        type="date"
                        value={date}
                        min={today}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full rounded-lg border border-white/10 bg-[#111] px-4 py-3 text-sm text-white outline-none transition-colors focus:border-[var(--accent)]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs text-white/40">
                        Party Size
                      </label>
                      <select
                        value={partySize}
                        onChange={(e) => setPartySize(e.target.value)}
                        className="w-full appearance-none rounded-lg border border-white/10 bg-[#111] px-4 py-3 text-sm text-white outline-none transition-colors focus:border-[var(--accent)]"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? "guest" : "guests"}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-4 w-full rounded-full py-3 text-sm font-bold uppercase tracking-widest text-white transition-transform hover:scale-[1.02] disabled:opacity-50"
                    style={{ backgroundColor: "var(--accent)" }}
                  >
                    {loading ? "Checking..." : "Check Time Slots"}
                  </button>
                </form>

                {/* Time Slots */}
                {searched && slots.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 rounded-xl border border-white/10 bg-[#1a1a1a] p-6"
                  >
                    <h3 className="text-sm font-bold uppercase tracking-widest text-white/60">
                      Available Times for {date}
                    </h3>
                    <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-5">
                      {slots.map((slot) => (
                        <button
                          key={slot.time}
                          type="button"
                          disabled={!slot.available}
                          onClick={() => setSelectedSlot(slot.time)}
                          className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                            selectedSlot === slot.time
                              ? "text-white"
                              : slot.available
                                ? "border border-white/10 text-white/60 hover:border-white/30"
                                : "border border-white/5 text-white/20 cursor-not-allowed line-through"
                          }`}
                          style={
                            selectedSlot === slot.time
                              ? { backgroundColor: "var(--accent)" }
                              : {}
                          }
                        >
                          {slot.time}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Reservation Details */}
                {selectedSlot && (
                  <motion.form
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    onSubmit={handleReserve}
                    className="mt-6 rounded-xl border border-white/10 bg-[#1a1a1a] p-6"
                  >
                    <h3 className="text-sm font-bold uppercase tracking-widest text-white/60">
                      Your Details
                    </h3>
                    <p className="mt-2 text-xs text-white/40">
                      Reserving for {partySize} at {selectedSlot} on {date}
                    </p>
                    <div className="mt-4 space-y-3">
                      <input
                        required
                        type="text"
                        placeholder="Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-lg border border-white/10 bg-[#111] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[var(--accent)]"
                      />
                      <input
                        type="email"
                        placeholder="Email (for confirmation)"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-lg border border-white/10 bg-[#111] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[var(--accent)]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="mt-4 w-full rounded-full py-3 text-sm font-bold uppercase tracking-widest text-white transition-transform hover:scale-[1.02]"
                      style={{ backgroundColor: "var(--accent)" }}
                    >
                      Confirm Reservation
                    </button>
                  </motion.form>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
