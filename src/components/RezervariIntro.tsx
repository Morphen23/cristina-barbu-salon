export default function RezervariIntro() {
  return (
    <div className="mb-10 md:mb-20">
      <p className="booking-reveal text-[0.6rem] uppercase tracking-[0.22em] text-accent sm:tracking-[0.35em]">
        Rezervări online
      </p>
      <div className="booking-reveal booking-reveal-delay-1 gold-rule my-5" />
      <h1 className="booking-reveal booking-reveal-delay-1 font-display text-3xl leading-tight text-foreground sm:text-4xl md:text-6xl">
        Alege ziua și ora
      </h1>
      <p className="booking-reveal booking-reveal-delay-2 elegant-note mt-5 max-w-md">
        Câteva minute. O experiență gândită pentru tine.
      </p>
      <p className="booking-reveal booking-reveal-delay-2 mt-4 text-sm leading-relaxed text-muted sm:mt-6 sm:text-base">
        Parcurge pașii unul câte unul — serviciu, stilist, dată și confirmare.
      </p>
    </div>
  );
}
