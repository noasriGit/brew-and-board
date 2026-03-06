import { NextResponse } from "next/server";
import { MOCK_ORDERS, MOCK_MENU_ITEMS } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json(MOCK_ORDERS);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { items, customerName, notes, promoCode, tableNumber } = body;

  const orderItems = (items || []).map(
    (i: { menuItemId: string; quantity: number }) => {
      const menuItem = MOCK_MENU_ITEMS.find((m) => m.id === i.menuItemId);
      return {
        menuItemId: i.menuItemId,
        name: menuItem?.name || i.menuItemId,
        quantity: i.quantity,
        price: menuItem?.price || 0,
      };
    }
  );

  const total = orderItems.reduce(
    (sum: number, i: { price: number; quantity: number }) =>
      sum + i.price * i.quantity,
    0
  );

  const order = {
    id: `ord-${Date.now().toString(36)}`,
    items: orderItems,
    status: "pending" as const,
    customerName: customerName || "Guest",
    total,
    createdAt: new Date().toISOString(),
    tableNumber,
    notes,
    promoCode,
  };

  return NextResponse.json(order, { status: 201 });
}
