export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image?: string;
  tags?: string[];
  available: boolean;
}

export interface MenuCategory {
  category: string;
  items: MenuItem[];
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface OrderPayload {
  items: { menuItemId: string; quantity: number }[];
  customerName: string;
  customerEmail?: string;
  notes?: string;
  promoCode?: string;
  tableNumber?: number;
}

export interface Order {
  id: string;
  items: { menuItemId: string; name: string; quantity: number; price: number }[];
  status: "pending" | "preparing" | "ready" | "completed" | "cancelled";
  customerName: string;
  total: number;
  createdAt: string;
  tableNumber?: number;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface AvailabilityResponse {
  date: string;
  partySize: number;
  slots: TimeSlot[];
}

export interface Reservation {
  id: string;
  customerName: string;
  date: string;
  time: string;
  partySize: number;
  status: "confirmed" | "cancelled";
}

export interface TableStatus {
  id: number;
  label: string;
  type: "regular" | "game";
  seats: number;
  status: "available" | "occupied" | "reserved";
  currentOrder?: string;
}
