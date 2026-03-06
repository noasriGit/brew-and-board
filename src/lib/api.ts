import type {
  MenuCategory,
  OrderPayload,
  Order,
  AvailabilityResponse,
} from "@/types";
import {
  getMockMenuCategories,
  getMockTimeSlots,
  MOCK_ORDERS,
} from "./mock-data";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.brewandboard.com/v1";
const API_KEY = process.env.NEXT_PUBLIC_API_KEY || "";

const USE_MOCK = !API_KEY || API_KEY === "your-api-key-here";

async function apiFetch<T>(
  path: string,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
      ...init?.headers,
    },
  });
  if (!res.ok) throw new Error(`API ${res.status}: ${res.statusText}`);
  return res.json();
}

export async function fetchMenu(): Promise<MenuCategory[]> {
  if (USE_MOCK) return getMockMenuCategories();
  return apiFetch<MenuCategory[]>("/menu");
}

export async function submitOrder(
  payload: OrderPayload
): Promise<Order> {
  if (USE_MOCK) {
    const id = `ord-${Date.now().toString(36)}`;
    return {
      id,
      items: payload.items.map((i) => ({
        menuItemId: i.menuItemId,
        name: i.menuItemId,
        quantity: i.quantity,
        price: 0,
      })),
      status: "pending",
      customerName: payload.customerName,
      total: 0,
      createdAt: new Date().toISOString(),
      tableNumber: payload.tableNumber,
    };
  }
  return apiFetch<Order>("/orders", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function fetchAvailability(
  date: string,
  partySize: number
): Promise<AvailabilityResponse> {
  if (USE_MOCK) {
    return {
      date,
      partySize,
      slots: getMockTimeSlots(date),
    };
  }
  return apiFetch<AvailabilityResponse>(
    `/availability?date=${date}&partySize=${partySize}`
  );
}

export async function fetchOrders(): Promise<Order[]> {
  if (USE_MOCK) return MOCK_ORDERS;
  return apiFetch<Order[]>("/orders");
}

export async function updateOrderStatus(
  orderId: string,
  status: Order["status"]
): Promise<Order> {
  if (USE_MOCK) {
    const order = MOCK_ORDERS.find((o) => o.id === orderId);
    if (order) order.status = status;
    return order || ({} as Order);
  }
  return apiFetch<Order>(`/orders/${orderId}`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}
