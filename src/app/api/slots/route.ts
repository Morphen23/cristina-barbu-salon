import { NextRequest, NextResponse } from "next/server";
import { addMinutesToTime, formatDuration } from "@/lib/balayage";
import { getBookingsForDate } from "@/lib/bookings";
import { isDateBlocked } from "@/lib/blocked-days";
import { resolveBookingDuration, resolveServiceDuration } from "@/lib/duration";
import { getServiceById } from "@/lib/config";
import { generateSlotsForDate, parseDateKey } from "@/lib/slots";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  try {
    const params = request.nextUrl.searchParams;
    const date = params.get("date");
    const serviceId = params.get("serviceId");

    if (!date || !serviceId) {
      return NextResponse.json(
        { error: "Parametrii date și serviceId sunt obligatorii." },
        { status: 400 },
      );
    }

    const service = getServiceById(serviceId);
    if (!service) {
      return NextResponse.json({ error: "Serviciu invalid." }, { status: 400 });
    }

    const durationMinutes = resolveServiceDuration(serviceId);
    if (durationMinutes === null) {
      return NextResponse.json({ error: "Durată invalidă." }, { status: 400 });
    }

    if (await isDateBlocked(date)) {
      return NextResponse.json({
        slots: [],
        durationMinutes,
        durationLabel: formatDuration(durationMinutes),
        blocked: true,
      });
    }

    const bookings = await getBookingsForDate(date);
    const occupied = bookings.map((b) => ({
      start: b.time,
      durationMinutes: resolveBookingDuration(b),
    }));

    const slots = generateSlotsForDate(
      parseDateKey(date),
      durationMinutes,
      occupied,
    ).map((slot) => ({
      ...slot,
      endTime:
        slot.status === "available"
          ? addMinutesToTime(slot.time, durationMinutes)
          : undefined,
    }));

    return NextResponse.json({
      slots,
      durationMinutes,
      durationLabel: formatDuration(durationMinutes),
    });
  } catch (error) {
    console.error("slots GET:", error);
    return NextResponse.json(
      { error: "Nu s-au putut încărca intervalele disponibile." },
      { status: 500 },
    );
  }
}
