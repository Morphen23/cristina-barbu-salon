import { NextResponse } from "next/server";
import { getBlockedDateSet } from "@/lib/blocked-days";
import { getBookableDates, toDateKey } from "@/lib/slots";

export const runtime = "nodejs";

export async function GET() {
  try {
    const blocked = await getBlockedDateSet();
    const dates = getBookableDates().filter(
      (date) => !blocked.has(toDateKey(date)),
    );

    return NextResponse.json({
      dates: dates.map((date) => toDateKey(date)),
    });
  } catch (error) {
    console.error("bookable-dates GET:", error);
    return NextResponse.json(
      { error: "Nu s-au putut încărca zilele disponibile." },
      { status: 500 },
    );
  }
}
