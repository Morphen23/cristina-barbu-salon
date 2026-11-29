"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import BookingProgress from "@/components/BookingProgress";
import ServicePreview from "@/components/ServicePreview";
import { stylists } from "@/lib/booking-ui";
import {
  formatServiceDuration,
  formatServicePrice,
  services,
  type Service,
} from "@/lib/config";
import { parseDateKey, toDateKey, type TimeSlot } from "@/lib/slots";

type SlotWithEnd = TimeSlot & { endTime?: string };
type StepId = "service" | "stylist" | "schedule" | "contact";
type StepDirection = "forward" | "back";

const RO_MONTHS = [
  "Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie",
  "Iulie", "August", "Septembrie", "Octombrie", "Noiembrie", "Decembrie",
];
const RO_DAYS = ["Du", "Lu", "Ma", "Mi", "Jo", "Vi", "Sâ"];

const bookableServices = services.filter((s) => s.id !== "consultatie");
const steps: StepId[] = ["service", "stylist", "schedule", "contact"];

const stepLabels: Record<StepId, string> = {
  service: "Serviciu",
  stylist: "Stilist",
  schedule: "Data & ora",
  contact: "Confirmare",
};

function formatDateLabel(date: Date): string {
  return `${RO_DAYS[date.getDay()]} ${date.getDate()} ${RO_MONTHS[date.getMonth()]}`;
}

function formatDateLabelShort(date: Date): string {
  return `${RO_DAYS[date.getDay()]} ${date.getDate()}`;
}

function buildSlotsUrl(date: string, serviceId: string): string {
  return `/api/slots?${new URLSearchParams({ date, serviceId })}`;
}

type BookingFormProps = {
  presetService?: string;
  variant?: "default" | "luxury";
};

export default function BookingForm({
  presetService,
  variant = "default",
}: BookingFormProps = {}) {
  const searchParams = useSearchParams();

  const [bookableDates, setBookableDates] = useState<Date[]>([]);
  const [datesLoading, setDatesLoading] = useState(true);

  const [step, setStep] = useState<StepId>("service");
  const [direction, setDirection] = useState<StepDirection>("forward");
  const [serviceId, setServiceId] = useState("");
  const [stylistId, setStylistId] = useState(stylists[0]?.id ?? "");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [slots, setSlots] = useState<SlotWithEnd[]>([]);
  const [durationMinutes, setDurationMinutes] = useState<number | null>(null);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");

  useEffect(() => {
    const preset = presetService ?? searchParams.get("service");
    if (preset && bookableServices.some((s) => s.id === preset)) {
      setServiceId(preset);
      setStep("service");
    }
  }, [searchParams, presetService]);

  useEffect(() => {
    let cancelled = false;

    async function loadDates() {
      try {
        const res = await fetch("/api/bookable-dates");
        if (!res.ok) {
          setError("Nu am putut încărca zilele disponibile. Reîncarcă pagina.");
          return;
        }
        const data = await res.json();
        if (cancelled) return;

        const dates = ((data.dates as string[]) ?? []).map(parseDateKey);
        setBookableDates(dates);
        setSelectedDate((prev) => {
          if (prev && dates.some((d) => toDateKey(d) === prev)) return prev;
          return dates[0] ? toDateKey(dates[0]) : "";
        });
      } catch {
        if (!cancelled) {
          setError("Nu am putut încărca zilele disponibile. Reîncarcă pagina.");
        }
      } finally {
        if (!cancelled) setDatesLoading(false);
      }
    }

    void loadDates();
    return () => {
      cancelled = true;
    };
  }, []);

  const stepIndex = steps.indexOf(step);
  const selectedService = services.find((s) => s.id === serviceId) as Service | undefined;
  const selectedStylist = stylists.find((s) => s.id === stylistId);
  const estimatedDuration = selectedService?.durationMinutes ?? null;

  const canLoadSlots = step === "schedule" && !!serviceId && !!selectedDate;

  const fetchSlots = useCallback(async () => {
    if (!canLoadSlots) return;
    setLoadingSlots(true);
    setSelectedTime(null);
    setError(null);
    try {
      const res = await fetch(buildSlotsUrl(selectedDate, serviceId));
      let data: { error?: string; slots?: SlotWithEnd[]; durationMinutes?: number } = {};
      try {
        data = await res.json();
      } catch {
        setSlots([]);
        setError("Nu am putut încărca intervalele. Încearcă din nou.");
        return;
      }
      if (!res.ok) {
        setSlots([]);
        setError(data.error ?? "Nu am putut încărca intervalele.");
        return;
      }
      setSlots(data.slots ?? []);
      setDurationMinutes(data.durationMinutes ?? null);
    } catch {
      setSlots([]);
      setError("Nu am putut încărca intervalele. Încearcă din nou.");
    } finally {
      setLoadingSlots(false);
    }
  }, [canLoadSlots, selectedDate, serviceId]);

  useEffect(() => {
    fetchSlots();
  }, [fetchSlots]);

  function goTo(next: StepId, dir: StepDirection = "forward") {
    setDirection(dir);
    setStep(next);
    setError(null);
  }

  function goNext() {
    const idx = steps.indexOf(step);
    if (idx < steps.length - 1) goTo(steps[idx + 1]!);
  }

  function goBack() {
    const idx = steps.indexOf(step);
    if (idx > 0) goTo(steps[idx - 1]!, "back");
  }

  function handleServiceSelect(id: string) {
    setServiceId(id);
    setSelectedTime(null);
  }

  function canContinue(): boolean {
    switch (step) {
      case "service":
        return !!serviceId;
      case "stylist":
        return !!stylistId;
      case "schedule":
        return !!selectedTime;
      default:
        return false;
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedTime) return;

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date: selectedDate,
          time: selectedTime,
          serviceId,
          clientName,
          clientPhone,
          clientEmail,
        }),
      });
      let data: { error?: string } = {};
      try {
        data = await res.json();
      } catch {
        setError("Eroare de conexiune. Încearcă din nou.");
        return;
      }

      if (!res.ok) {
        setError(data.error ?? "Rezervarea nu a putut fi finalizată.");
        return;
      }

      setSuccess(true);
      setClientName("");
      setClientPhone("");
      setClientEmail("");
      setSelectedTime(null);
      setServiceId("");
      setStep("service");
    } catch {
      setError("Eroare de conexiune. Încearcă din nou.");
    } finally {
      setSubmitting(false);
    }
  }

  const selectedSlot = slots.find((s) => s.time === selectedTime);
  const stepAnim = direction === "forward" ? "step-enter-forward" : "step-enter-back";

  if (success) {
    return (
      <div className="booking-reveal glass-card p-8 text-center sm:p-12 md:p-16">
        <p className="font-display text-3xl text-foreground sm:text-4xl">Rezervare confirmată</p>
        <p className="mx-auto mt-6 max-w-md leading-relaxed text-muted">
          Îți mulțumim! Te așteptăm la salon. Vei primi un mesaj de confirmare.
        </p>
        <button
          type="button"
          onClick={() => setSuccess(false)}
          className="btn-premium mt-10 border border-border-strong px-8 py-3.5 text-[0.65rem] uppercase tracking-[0.22em] text-foreground"
        >
          Rezervă alt interval
        </button>
      </div>
    );
  }

  return (
    <div
      className={`w-full min-w-0 pb-28 md:pb-0 ${variant === "luxury" ? "booking-luxury" : ""}`}
      data-booking-theme={variant}
    >
      <BookingProgress
        steps={steps.map((id) => stepLabels[id])}
        currentIndex={stepIndex}
      />

      {error && step !== "contact" && (
        <p className="mb-6 text-sm text-[#9a6b6b]">{error}</p>
      )}

      <div key={step} className={stepAnim}>
        {step === "service" && (
          <section className="space-y-6 sm:space-y-8">
            <div>
              <h2 className="font-display text-2xl text-foreground sm:text-3xl md:text-4xl">
                Ce serviciu îți dorești?
              </h2>
              <p className="mt-2 text-sm text-muted sm:mt-3 sm:text-base">
                Alege o singură opțiune.
              </p>
            </div>
            <div className="space-y-2.5 sm:space-y-3">
              {bookableServices.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => handleServiceSelect(service.id)}
                  className={`glass-card glass-card-interactive flex w-full min-w-0 items-center justify-between gap-3 p-4 text-left sm:p-5 md:p-6 ${
                    serviceId === service.id ? "glass-slot-selected" : ""
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-lg text-foreground sm:text-xl">{service.name}</p>
                    <p className="mt-0.5 text-xs text-muted sm:mt-1 sm:text-sm">
                      {formatServicePrice(service)} · {formatServiceDuration(service)}
                    </p>
                  </div>
                  <span className="shrink-0 text-[0.6rem] uppercase tracking-[0.16em] text-accent sm:text-[0.65rem]">
                    {serviceId === service.id ? "Selectat" : "Alege"}
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        {step === "stylist" && (
          <section className="space-y-6 sm:space-y-8">
            <div>
              <h2 className="font-display text-2xl text-foreground sm:text-3xl md:text-4xl">
                Cu cine programezi?
              </h2>
            </div>
            <div className="space-y-3 sm:space-y-4">
              {stylists.map((stylist) => (
                <button
                  key={stylist.id}
                  type="button"
                  onClick={() => setStylistId(stylist.id)}
                  className={`glass-card glass-card-interactive flex w-full min-w-0 items-start gap-4 p-4 text-left sm:items-center sm:gap-5 sm:p-5 md:p-6 ${
                    stylistId === stylist.id ? "glass-slot-selected" : ""
                  }`}
                >
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-border-strong bg-background-subtle font-display text-lg text-accent sm:h-20 sm:w-20 sm:text-xl">
                    {stylist.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-xl text-foreground sm:text-2xl">{stylist.name}</p>
                    <p className="mt-0.5 text-xs text-accent sm:mt-1 sm:text-sm">{stylist.role}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted sm:mt-2 sm:text-sm">{stylist.bio}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {step === "schedule" && (
          <section className="min-w-0">
            <div className="mb-6 sm:mb-10">
              <h2 className="font-display text-2xl text-foreground sm:text-3xl md:text-4xl">
                Alege ziua și ora
              </h2>
            </div>

            <div className="flex min-w-0 flex-col gap-6 lg:grid lg:grid-cols-[minmax(240px,300px)_1fr] lg:gap-12">
              <ServicePreview
                service={selectedService}
                stylistName={selectedStylist?.name}
                durationMinutes={estimatedDuration ?? durationMinutes}
              />

              <div className="min-w-0 space-y-6 sm:space-y-8">
                <div className="min-w-0">
                  <p className="mb-3 text-[0.6rem] uppercase tracking-[0.14em] text-muted sm:mb-4">
                    Ziua
                  </p>
                  <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 sm:gap-3">
                    {datesLoading ? (
                      <p className="px-1 text-sm text-muted">Se încarcă zilele disponibile...</p>
                    ) : bookableDates.length === 0 ? (
                      <p className="px-1 text-sm text-muted">
                        Nu există zile disponibile momentan. Contactează salonul direct.
                      </p>
                    ) : (
                      bookableDates.slice(0, 14).map((date) => {
                        const key = toDateKey(date);
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => {
                              setSelectedDate(key);
                              setSelectedTime(null);
                            }}
                            className={`glass-slot glass-slot-interactive min-w-[4.25rem] shrink-0 px-2.5 py-3 text-center text-xs sm:min-w-[5.5rem] sm:px-3 sm:text-sm ${
                              selectedDate === key ? "glass-slot-selected font-medium" : "text-muted"
                            }`}
                          >
                            <span className="sm:hidden">{formatDateLabelShort(date)}</span>
                            <span className="hidden sm:inline">{formatDateLabel(date)}</span>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>

                <div className="min-w-0">
                  <p className="mb-3 text-[0.6rem] uppercase tracking-[0.14em] text-muted sm:mb-4">
                    Ora
                  </p>
                  {loadingSlots ? (
                    <p className="text-muted">Se încarcă intervalele...</p>
                  ) : slots.length === 0 ? (
                    <p className="text-muted">
                      Nu există intervale libere în această zi. Încearcă altă dată.
                    </p>
                  ) : (
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3">
                      {slots.map((slot, index) => {
                        const isAvailable = slot.status === "available";
                        const isSelected = selectedTime === slot.time;
                        return (
                          <button
                            key={slot.time}
                            type="button"
                            disabled={!isAvailable}
                            onClick={() => setSelectedTime(slot.time)}
                            style={{ animationDelay: `${Math.min(index, 8) * 0.035}s` }}
                            className={`booking-reveal min-h-[3rem] px-2 py-2.5 text-center text-xs sm:px-4 sm:py-3.5 sm:text-left sm:text-sm ${
                              !isAvailable
                                ? "glass-slot-occupied cursor-not-allowed text-muted/45"
                                : isSelected
                                  ? "glass-slot glass-slot-interactive glass-slot-selected font-medium"
                                  : "glass-slot glass-slot-interactive"
                            }`}
                          >
                            <span className="block font-medium">{slot.time}</span>
                            {isAvailable && slot.endTime && durationMinutes && durationMinutes >= 120 && (
                              <span className="mt-1 block text-xs text-muted">→ {slot.endTime}</span>
                            )}
                            {!isAvailable && (
                              <span className="mt-1 block text-xs opacity-50">ocupat</span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {step === "contact" && (
          <form onSubmit={handleSubmit} className="min-w-0 space-y-6 sm:space-y-10">
            <div className="flex min-w-0 flex-col gap-6 lg:grid lg:grid-cols-[minmax(220px,260px)_1fr] lg:gap-12">
              <ServicePreview
                service={selectedService}
                stylistName={selectedStylist?.name}
                durationMinutes={durationMinutes ?? estimatedDuration}
                compact
              />
              <div className="min-w-0 space-y-5 sm:space-y-6">
                <div>
                  <h2 className="font-display text-2xl text-foreground sm:text-3xl md:text-4xl">
                    Ultimele detalii
                  </h2>
                  <p className="mt-2 text-sm text-muted sm:mt-3">
                    {formatDateLabel(
                      bookableDates.find((d) => toDateKey(d) === selectedDate) ?? new Date(),
                    )}{" "}
                    · {selectedTime}
                    {selectedSlot?.endTime && ` – ${selectedSlot.endTime}`}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                  <label className="block sm:col-span-2">
                    <span className="mb-2 block text-[0.65rem] uppercase tracking-[0.18em] text-muted">
                      Nume complet
                    </span>
                    <input
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="glass-slot w-full px-4 py-3.5 outline-none focus:glass-slot-selected"
                      placeholder="Numele tău"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-[0.65rem] uppercase tracking-[0.18em] text-muted">
                      Telefon
                    </span>
                    <input
                      required
                      type="tel"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      className="glass-slot w-full px-4 py-3.5 outline-none focus:glass-slot-selected"
                      placeholder="07xx xxx xxx"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-[0.65rem] uppercase tracking-[0.18em] text-muted">
                      Email (opțional)
                    </span>
                    <input
                      type="email"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      className="glass-slot w-full px-4 py-3.5 outline-none focus:glass-slot-selected"
                      placeholder="email@exemplu.ro"
                    />
                  </label>
                </div>

                {error && <p className="text-sm text-[#9a6b6b]">{error}</p>}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-premium w-full border border-foreground bg-foreground py-4 text-[0.65rem] uppercase tracking-[0.22em] text-background disabled:opacity-50 sm:w-auto sm:px-14"
                >
                  {submitting ? "Se procesează..." : "Confirmă rezervarea"}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>

      {step !== "contact" && (
        <div
          className={`fixed inset-x-0 bottom-0 z-40 border-t px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:static md:mt-10 md:border-0 md:bg-transparent md:px-0 md:py-0 ${
            variant === "luxury"
              ? "border-white/10 bg-[#14110f]/95 backdrop-blur-md"
              : "border-border bg-background"
          }`}
        >
          <div className="mx-auto flex max-w-5xl items-center gap-3">
            {stepIndex > 0 ? (
              <button
                type="button"
                onClick={goBack}
                className={`touch-manipulation min-h-11 shrink-0 px-2 py-3 text-[0.6rem] uppercase tracking-[0.16em] sm:text-[0.65rem] ${
                  variant === "luxury" ? "text-ivory/70" : "text-muted"
                }`}
              >
                ← Înapoi
              </button>
            ) : (
              <span className="w-14 shrink-0 sm:w-auto" />
            )}
            <button
              type="button"
              onClick={goNext}
              disabled={!canContinue()}
              className="btn-premium min-h-[48px] flex-1 touch-manipulation border border-foreground bg-foreground py-3.5 text-[0.65rem] uppercase tracking-[0.18em] text-background disabled:cursor-not-allowed disabled:opacity-40 md:flex-none md:px-10"
            >
              Continuă →
            </button>
          </div>
        </div>
      )}

      {step === "contact" && stepIndex > 0 && (
        <div className="mt-6 border-t border-border pt-6 md:mt-8 md:pt-8">
          <button
            type="button"
            onClick={goBack}
            className="touch-manipulation min-h-11 px-1 py-3 text-[0.6rem] uppercase tracking-[0.16em] text-muted sm:text-[0.65rem]"
          >
            ← Înapoi la programare
          </button>
        </div>
      )}
    </div>
  );
}
