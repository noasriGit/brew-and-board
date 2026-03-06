"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fetchOrders, updateOrderStatus } from "@/lib/api";
import { MOCK_TABLES } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import type { Order, TableStatus } from "@/types";

export default function StaffDashboard() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [tables, setTables] = useState<TableStatus[]>(MOCK_TABLES);
  const [activeTab, setActiveTab] = useState<"orders" | "tables">("orders");
  const [loading, setLoading] = useState(false);

  const loadOrders = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchOrders();
      setOrders(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) loadOrders();
  }, [authenticated, loadOrders]);

  useEffect(() => {
    if (!authenticated) return;
    const interval = setInterval(loadOrders, 30000);
    return () => clearInterval(interval);
  }, [authenticated, loadOrders]);

  function handleAuth(e: React.FormEvent) {
    e.preventDefault();
    if (password === "brew-staff-2024" || password === process.env.NEXT_PUBLIC_STAFF_PASSWORD) {
      setAuthenticated(true);
      setAuthError("");
    } else {
      setAuthError("Invalid password");
    }
  }

  async function handleStatusChange(orderId: string, status: Order["status"]) {
    await updateOrderStatus(orderId, status);
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  }

  function toggleTableStatus(tableId: number) {
    setTables((prev) =>
      prev.map((t) => {
        if (t.id !== tableId) return t;
        const next =
          t.status === "available"
            ? "occupied"
            : t.status === "occupied"
              ? "reserved"
              : "available";
        return { ...t, status: next as TableStatus["status"] };
      })
    );
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a] px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm rounded-xl border border-white/10 bg-[#1a1a1a] p-8"
        >
          <h1 className="text-center text-xl font-bold uppercase tracking-widest">
            Staff Login
          </h1>
          <div
            className="mx-auto mt-2 h-1 w-10 rounded-full"
            style={{ backgroundColor: "var(--accent)" }}
          />
          <form onSubmit={handleAuth} className="mt-6 space-y-4">
            <input
              type="password"
              placeholder="Staff Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
              className="w-full rounded-lg border border-white/10 bg-[#111] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[var(--accent)]"
            />
            {authError && (
              <p className="text-center text-xs text-red-400">{authError}</p>
            )}
            <button
              type="submit"
              className="w-full rounded-full py-3 text-sm font-bold uppercase tracking-widest text-white transition-transform hover:scale-[1.02]"
              style={{ backgroundColor: "var(--accent)" }}
            >
              Login
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-500/20 text-yellow-400",
    preparing: "bg-blue-500/20 text-blue-400",
    ready: "bg-green-500/20 text-green-400",
    completed: "bg-white/10 text-white/40",
    cancelled: "bg-red-500/20 text-red-400",
  };

  const tableStatusColors: Record<string, string> = {
    available: "border-green-500/50 bg-green-500/10",
    occupied: "border-red-500/50 bg-red-500/10",
    reserved: "border-yellow-500/50 bg-yellow-500/10",
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] px-6 pt-6 pb-20">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black uppercase tracking-tight">
              Staff Dashboard
            </h1>
            <p className="text-xs text-white/40">
              Brew & Board &mdash; Real-time order management
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={loadOrders}
              disabled={loading}
              className="rounded-full border border-white/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-white/60 transition-colors hover:border-white/30 hover:text-white disabled:opacity-50"
            >
              {loading ? "Refreshing..." : "Refresh"}
            </button>
            <button
              type="button"
              onClick={() => setAuthenticated(false)}
              className="rounded-full border border-white/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-6 flex gap-2">
          {(["orders", "tables"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-full px-6 py-2 text-xs font-bold uppercase tracking-widest transition-colors ${
                activeTab === tab
                  ? "text-white"
                  : "border border-white/10 text-white/40 hover:text-white/70"
              }`}
              style={
                activeTab === tab
                  ? { backgroundColor: "var(--accent)" }
                  : {}
              }
            >
              {tab === "orders" ? "Orders Queue" : "Table Map"}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "orders" && (
            <motion.div
              key="orders"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-6"
            >
              {orders.length === 0 ? (
                <div className="rounded-xl border border-white/10 bg-[#1a1a1a] p-10 text-center">
                  <p className="text-white/40">No orders yet</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="rounded-xl border border-white/5 bg-[#1a1a1a] p-5"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-3">
                            <h3 className="text-sm font-bold text-white">
                              {order.customerName}
                            </h3>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${statusColors[order.status]}`}
                            >
                              {order.status}
                            </span>
                            {order.tableNumber && (
                              <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-bold text-white/50">
                                Table {order.tableNumber}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs text-white/30">
                            {order.id} &middot;{" "}
                            {new Date(order.createdAt).toLocaleTimeString()}
                          </p>
                        </div>
                        <span
                          className="text-lg font-bold"
                          style={{ color: "var(--accent)" }}
                        >
                          {formatPrice(order.total)}
                        </span>
                      </div>

                      <div className="mt-3 space-y-1">
                        {order.items.map((item, i) => (
                          <div
                            key={i}
                            className="flex justify-between text-xs text-white/50"
                          >
                            <span>
                              {item.name} &times; {item.quantity}
                            </span>
                            <span>{formatPrice(item.price * item.quantity)}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 flex gap-2">
                        {order.status === "pending" && (
                          <button
                            type="button"
                            onClick={() =>
                              handleStatusChange(order.id, "preparing")
                            }
                            className="rounded-full bg-blue-500/20 px-4 py-1.5 text-xs font-bold text-blue-400 transition-colors hover:bg-blue-500/30"
                          >
                            Start Preparing
                          </button>
                        )}
                        {order.status === "preparing" && (
                          <button
                            type="button"
                            onClick={() =>
                              handleStatusChange(order.id, "ready")
                            }
                            className="rounded-full bg-green-500/20 px-4 py-1.5 text-xs font-bold text-green-400 transition-colors hover:bg-green-500/30"
                          >
                            Mark Ready
                          </button>
                        )}
                        {order.status === "ready" && (
                          <button
                            type="button"
                            onClick={() =>
                              handleStatusChange(order.id, "completed")
                            }
                            className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-white/60 transition-colors hover:bg-white/20"
                          >
                            Complete
                          </button>
                        )}
                        {order.status !== "completed" &&
                          order.status !== "cancelled" && (
                            <button
                              type="button"
                              onClick={() =>
                                handleStatusChange(order.id, "cancelled")
                              }
                              className="rounded-full bg-red-500/10 px-4 py-1.5 text-xs font-bold text-red-400 transition-colors hover:bg-red-500/20"
                            >
                              Cancel
                            </button>
                          )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {activeTab === "tables" && (
            <motion.div
              key="tables"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-6"
            >
              <div className="mb-4 flex gap-4 text-xs text-white/40">
                <span className="flex items-center gap-1">
                  <span className="inline-block h-3 w-3 rounded-full border border-green-500/50 bg-green-500/10" />{" "}
                  Available
                </span>
                <span className="flex items-center gap-1">
                  <span className="inline-block h-3 w-3 rounded-full border border-red-500/50 bg-red-500/10" />{" "}
                  Occupied
                </span>
                <span className="flex items-center gap-1">
                  <span className="inline-block h-3 w-3 rounded-full border border-yellow-500/50 bg-yellow-500/10" />{" "}
                  Reserved
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                {tables.map((table) => (
                  <button
                    key={table.id}
                    type="button"
                    onClick={() => toggleTableStatus(table.id)}
                    className={`rounded-xl border p-4 text-left transition-colors ${tableStatusColors[table.status]}`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-white">
                        {table.label}
                      </span>
                      {table.type === "game" && (
                        <span className="text-[10px]">🎲</span>
                      )}
                    </div>
                    <p className="mt-1 text-[10px] text-white/40">
                      {table.seats} seats &middot; {table.status}
                    </p>
                    {table.currentOrder && (
                      <p className="mt-1 text-[10px]" style={{ color: "var(--accent)" }}>
                        {table.currentOrder}
                      </p>
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
