import { NextResponse } from "next/server";
import { getMockTimeSlots } from "@/lib/mock-data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date") || new Date().toISOString().split("T")[0];
  const partySize = parseInt(searchParams.get("partySize") || "2");

  const slots = getMockTimeSlots(date);

  return NextResponse.json({
    date,
    partySize,
    slots,
  });
}
