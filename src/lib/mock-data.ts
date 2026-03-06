import type {
  MenuItem,
  MenuCategory,
  Order,
  TimeSlot,
  TableStatus,
} from "@/types";

export const MOCK_MENU_ITEMS: MenuItem[] = [
  {
    id: "espresso-01",
    name: "Classic Espresso",
    description: "Rich, bold double shot pulled from our La Marzocca.",
    price: 3.5,
    category: "Coffee",
    tags: ["hot", "classic"],
    available: true,
  },
  {
    id: "latte-01",
    name: "Oat Milk Latte",
    description: "Smooth espresso layered with creamy oat milk and a hint of vanilla.",
    price: 5.5,
    category: "Coffee",
    tags: ["hot", "dairy-free"],
    available: true,
  },
  {
    id: "pourover-01",
    name: "Single Origin Pour Over",
    description: "Rotating seasonal bean, brewed to order. Ask your barista for today's origin.",
    price: 6.0,
    category: "Coffee",
    tags: ["hot", "specialty"],
    available: true,
  },
  {
    id: "coldbrew-01",
    name: "Nitro Cold Brew",
    description: "24-hour steeped cold brew on nitro tap. Creamy, smooth, no sugar needed.",
    price: 5.75,
    category: "Coffee",
    tags: ["cold", "popular"],
    available: true,
  },
  {
    id: "matcha-01",
    name: "Ceremonial Matcha Latte",
    description: "Premium Japanese matcha whisked with your choice of milk.",
    price: 6.0,
    category: "Coffee",
    tags: ["hot", "non-coffee"],
    available: true,
  },
  {
    id: "toast-01",
    name: "Avocado Toast",
    description: "Sourdough, smashed avo, everything seasoning, micro greens, poached egg.",
    price: 12.0,
    category: "Food",
    tags: ["breakfast", "popular"],
    available: true,
  },
  {
    id: "bowl-01",
    name: "Açaí Power Bowl",
    description: "Organic açaí blended with banana, topped with granola, berries & honey.",
    price: 13.5,
    category: "Food",
    tags: ["breakfast", "vegan"],
    available: true,
  },
  {
    id: "sandwich-01",
    name: "Turkey Club Panini",
    description: "Smoked turkey, bacon, swiss, arugula on pressed ciabatta.",
    price: 14.0,
    category: "Food",
    tags: ["lunch"],
    available: true,
  },
  {
    id: "cookie-01",
    name: "Brown Butter Cookie",
    description: "House-baked with dark chocolate chunks and sea salt.",
    price: 4.0,
    category: "Food",
    tags: ["snack", "popular"],
    available: true,
  },
  {
    id: "croissant-01",
    name: "Almond Croissant",
    description: "Flaky, buttery croissant filled with almond frangipane.",
    price: 5.5,
    category: "Food",
    tags: ["pastry"],
    available: true,
  },
  {
    id: "catan-01",
    name: "Catan: Board Game Rental",
    description: "The classic resource-trading strategy game. 3-4 players, ~90 min.",
    price: 5.0,
    category: "Board Games",
    tags: ["strategy", "classic"],
    available: true,
  },
  {
    id: "ticket-01",
    name: "Ticket to Ride: Rental",
    description: "Build railway routes across the map. Great for beginners. 2-5 players.",
    price: 5.0,
    category: "Board Games",
    tags: ["family", "beginner"],
    available: true,
  },
  {
    id: "wingspan-01",
    name: "Wingspan: Board Game Rental",
    description: "Beautiful bird-themed engine builder. 1-5 players, ~60 min.",
    price: 5.0,
    category: "Board Games",
    tags: ["engine-builder", "popular"],
    available: true,
  },
  {
    id: "codenames-01",
    name: "Codenames: Rental",
    description: "Team-based word association party game. 4+ players.",
    price: 3.0,
    category: "Board Games",
    tags: ["party", "group"],
    available: true,
  },
  {
    id: "azul-01",
    name: "Azul: Board Game Rental",
    description: "Tile-drafting puzzle game with gorgeous components. 2-4 players.",
    price: 5.0,
    category: "Board Games",
    tags: ["puzzle", "abstract"],
    available: true,
  },
];

export function getMockMenuCategories(): MenuCategory[] {
  const map = new Map<string, MenuItem[]>();
  for (const item of MOCK_MENU_ITEMS) {
    const list = map.get(item.category) || [];
    list.push(item);
    map.set(item.category, list);
  }
  return Array.from(map.entries()).map(([category, items]) => ({
    category,
    items,
  }));
}

export const MOCK_ORDERS: Order[] = [
  {
    id: "ord-001",
    items: [
      { menuItemId: "latte-01", name: "Oat Milk Latte", quantity: 2, price: 5.5 },
      { menuItemId: "toast-01", name: "Avocado Toast", quantity: 1, price: 12.0 },
    ],
    status: "preparing",
    customerName: "Alex M.",
    total: 23.0,
    createdAt: new Date(Date.now() - 600000).toISOString(),
    tableNumber: 3,
  },
  {
    id: "ord-002",
    items: [
      { menuItemId: "coldbrew-01", name: "Nitro Cold Brew", quantity: 1, price: 5.75 },
      { menuItemId: "catan-01", name: "Catan: Board Game Rental", quantity: 1, price: 5.0 },
    ],
    status: "pending",
    customerName: "Jordan K.",
    total: 10.75,
    createdAt: new Date(Date.now() - 120000).toISOString(),
    tableNumber: 7,
  },
  {
    id: "ord-003",
    items: [
      { menuItemId: "matcha-01", name: "Ceremonial Matcha Latte", quantity: 3, price: 6.0 },
      { menuItemId: "wingspan-01", name: "Wingspan: Board Game Rental", quantity: 1, price: 5.0 },
    ],
    status: "ready",
    customerName: "Sam T.",
    total: 23.0,
    createdAt: new Date(Date.now() - 1800000).toISOString(),
    tableNumber: 5,
  },
];

export function getMockTimeSlots(date: string): TimeSlot[] {
  const slots: TimeSlot[] = [];
  for (let h = 9; h <= 21; h++) {
    const time = `${h.toString().padStart(2, "0")}:00`;
    const available = Math.random() > 0.3;
    slots.push({ time, available });
    if (h < 21) {
      const halfTime = `${h.toString().padStart(2, "0")}:30`;
      slots.push({ time: halfTime, available: Math.random() > 0.25 });
    }
  }
  return slots;
}

export const MOCK_TABLES: TableStatus[] = [
  { id: 1, label: "Window 1", type: "regular", seats: 2, status: "available" },
  { id: 2, label: "Window 2", type: "regular", seats: 2, status: "occupied", currentOrder: "ord-001" },
  { id: 3, label: "Bar Counter", type: "regular", seats: 4, status: "available" },
  { id: 4, label: "Game Table A", type: "game", seats: 4, status: "occupied", currentOrder: "ord-002" },
  { id: 5, label: "Game Table B", type: "game", seats: 6, status: "reserved" },
  { id: 6, label: "Game Table C", type: "game", seats: 4, status: "available" },
  { id: 7, label: "Booth 1", type: "regular", seats: 4, status: "available" },
  { id: 8, label: "Booth 2", type: "regular", seats: 6, status: "occupied", currentOrder: "ord-003" },
  { id: 9, label: "Patio 1", type: "regular", seats: 2, status: "available" },
  { id: 10, label: "Big Game Table", type: "game", seats: 8, status: "available" },
];
