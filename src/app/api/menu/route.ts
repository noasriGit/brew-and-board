import { NextResponse } from "next/server";
import { getMockMenuCategories } from "@/lib/mock-data";

export async function GET() {
  const menu = getMockMenuCategories();
  return NextResponse.json(menu);
}
