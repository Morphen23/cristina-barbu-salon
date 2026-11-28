import { NextRequest, NextResponse } from "next/server";
import { createBooking, getBookingsForDate } from "@/lib/bookings";
import { isDateBlocked } from "@/lib/blocked-days";
import { resolveBookingDuration, resolveServiceDuration } from "@/lib/duration";
import { getServiceById } from "@/lib/config";
import { sendBookingNotification } from "@/lib/email";
import { generateSlotsForDate, parseDateKey } from "@/lib/slots";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      date,
      time,
      serviceId,
      clientName,
      clientPhone,
      clientEmail,
    } = body;

    if (!date || !time || !serviceId || !clientName || !clientPhone) {
      return NextResponse.json(
        { error: "Completează toate câmpurile obligatorii." },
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
      return NextResponse.json(
        { error: "Ziua selectată nu este disponibilă pentru rezervări." },
        { status: 409 },
      );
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
    );
    const slot = slots.find((s) => s.time === time);

    if (!slot || slot.status !== "available") {
      return NextResponse.json(
        { error: "Intervalul selectat nu mai este disponibil." },
        { status: 409 },
      );
    }

    const booking = await createBooking({
      date,
      time,
      serviceId,
      durationMinutes,
      clientName: String(clientName).trim(),
      clientPhone: String(clientPhone).trim(),
      clientEmail: String(clientEmail || "").trim(),
    });

    void sendBookingNotification(booking);

    return NextResponse.json({ booking }, { status: 201 });
  } catch (error) {
    console.error("bookings POST:", error);
    return NextResponse.json(
      { error: "Rezervarea nu a putut fi salvată. Încearcă din nou." },
      { status: 500 },
    );
  }
}
