"use client";

import { Suspense } from "react";
import BookingForm from "@/components/BookingForm";
import { salon } from "@/lib/config";

type HomeBookingSectionProps = {
  presetService?: string;
};

export default function HomeBookingSection({
  presetService,
}: HomeBookingSectionProps) {
  return (
    <section
      id="programare"
      className="scroll-mt-[calc(5.5rem+env(safe-area-inset-top))] border-t border-espresso/10 bg-espresso px-4 py-16 text-ivory sm:px-8 sm:py-28 md:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(280px,360px)] lg:gap-16">
          <div className="min-w-0">
            <p className="text-[0.62rem] uppercase tracking-[0.34em] text-champagne">
              Programare online
            </p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl">
              Rezervă experiența ta
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory/70 sm:text-base">
              Alege serviciul, data și ora — confirmarea ajunge instant la studio.
              Pentru balayage extins, rezervă un interval care acoperă durata completă.
            </p>

            <div className="mt-10 rounded-sm border border-ivory/10 bg-ivory/[0.04] p-2 sm:p-3">
              <Suspense
                fallback={
                  <p className="p-6 text-sm text-ivory/60">
                    Se încarcă formularul de rezervare...
                  </p>
                }
              >
                <BookingForm presetService={presetService} variant="luxury" />
              </Suspense>
            </div>
          </div>

          <aside className="space-y-6">
            <div>
              <p className="text-[0.62rem] uppercase tracking-[0.28em] text-champagne">
                Studio
              </p>
              <h3 className="mt-3 font-display text-2xl">{salon.name}</h3>
              <p className="mt-1 text-sm text-ivory/70">{salon.byline}</p>
              <p className="mt-4 text-sm leading-relaxed text-ivory/65">
                {salon.address}
                <br />
                {salon.addressDetail}
              </p>
              <a
                href={salon.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-[0.65rem] uppercase tracking-[0.16em] text-champagne hover:text-ivory"
              >
                Deschide în Google Maps →
              </a>
            </div>

            <div className="overflow-hidden rounded-sm border border-ivory/15">
              <iframe
                title={`Hartă ${salon.name}`}
                src={salon.mapEmbedUrl}
                className="aspect-[4/3] w-full min-h-[220px] border-0 grayscale-[30%] contrast-[1.05]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="space-y-2 text-sm text-ivory/65">
              <p className="text-[0.62rem] uppercase tracking-[0.24em] text-champagne">
                Contact
              </p>
              <a
                href={salon.phoneHref}
                className="block text-ivory hover:text-champagne"
              >
                {salon.phone}
              </a>
              <p>{salon.instagram}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}