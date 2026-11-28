import Link from "next/link";
import {
  business,
  categoryLabels,
  categoryOrder,
  formatServiceDuration,
  formatServicePrice,
  services,
} from "@/lib/config";

export const metadata = {
  title: `Servicii · ${business.name}`,
  description: business.description,
};

export default function ServiciiPage() {
  const grouped = categoryOrder.map((cat) => ({
    category: cat,
    label: categoryLabels[cat],
    items: services.filter((s) => s.category === cat),
  }));

  return (
    <div className="mx-auto w-full min-w-0 max-w-6xl px-4 py-14 sm:px-8 sm:py-20 md:px-10 md:py-28">
      <div className="mb-12 max-w-2xl sm:mb-20">
        <p className="text-[0.65rem] uppercase tracking-[0.28em] text-accent">
          Servicii
        </p>
        <h1 className="mt-4 font-display text-4xl leading-tight text-foreground sm:text-5xl md:text-6xl">
          Servicii & ritualuri de salon
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          Colorimetrie, balayage, tuns și tratamente — prețurile orientative depind
          de lungime, stare și complexitate. Consultația la programare este gratuită.
        </p>
      </div>

      <div className="space-y-14 sm:space-y-20">
        {grouped.map((group) => (
          <section key={group.category}>
            <h2 className="mb-6 border-b border-border pb-4 font-display text-2xl text-foreground sm:mb-8 sm:text-3xl">
              {group.label}
            </h2>
            <div className="divide-y divide-border">
              {group.items.map((service) => (
                <div
                  key={service.id}
                  className="flex flex-col gap-3 py-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8 sm:py-8"
                >
                  <div className="min-w-0 max-w-xl">
                    <h3 className="font-display text-lg text-foreground sm:text-xl">
                      {service.name}
                    </h3>
                    <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted">
                      {service.description}
                    </p>
                    <p className="mt-3 text-[0.65rem] uppercase tracking-[0.18em] text-muted/80">
                      Durată: {formatServiceDuration(service)}
                    </p>
                  </div>
                  <p className="shrink-0 font-display text-xl text-accent sm:text-2xl">
                    {formatServicePrice(service)}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-16 border-t border-border pt-12 text-center sm:mt-24">
        <h2 className="font-display text-2xl text-foreground sm:text-3xl">
          Discutăm lucrarea ta
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted">
          Programează online sau contactează studio-ul pentru
          programări pe teren.
        </p>
        <a
          href={business.phoneHref}
          className="btn-premium mt-8 inline-block w-full border border-accent bg-accent px-8 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-background sm:w-auto"
        >
          Sună {business.phone}
        </a>
        <div className="mt-4">
          <Link
            href="/portofoliu"
            className="text-[0.7rem] uppercase tracking-[0.2em] text-accent hover:text-foreground"
          >
            Vezi portofoliul →
          </Link>
        </div>
      </div>
    </div>
  );
}
