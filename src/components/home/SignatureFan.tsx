"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  formatServicePrice,
  getServiceById,
  signaturePillars,
  type SignaturePillar,
} from "@/lib/config";
import Link from "next/link";

type SignatureFanProps = {
  onSelectService: (serviceId: string) => void;
};

function SignatureCard({
  pillar,
  selected,
  onSelect,
  onChooseService,
}: {
  pillar: SignaturePillar;
  selected: boolean;
  onSelect: () => void;
  onChooseService: (id: string) => void;
}) {
  const services = pillar.serviceIds
    .map((id) => getServiceById(id))
    .filter(Boolean);

  return (
    <motion.article
      layout
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onSelect();
      }}
      role="button"
      tabIndex={0}
      className={`group relative w-full max-w-[15.5rem] cursor-pointer border bg-ivory/90 p-5 shadow-[0_18px_50px_rgba(20,17,15,0.08)] backdrop-blur-sm transition-colors sm:max-w-[16.5rem] sm:p-6 ${
        selected
          ? "z-20 -translate-y-4 border-champagne shadow-[0_28px_60px_rgba(20,17,15,0.14)]"
          : "border-espresso/10 hover:border-champagne/50"
      } md:w-[16.5rem]`}
      animate={{
        y: selected ? -16 : 0,
        rotate: selected ? 0 : pillar.desktopRotate,
      }}
      transition={{ type: "spring", stiffness: 280, damping: 26 }}
    >
      <p className="text-[0.58rem] uppercase tracking-[0.22em] text-champagne">
        {pillar.tagline}
      </p>
      <h3 className="mt-3 font-display text-xl leading-tight text-espresso sm:text-2xl">
        {pillar.title}
      </h3>
      <p className="mt-3 text-xs leading-relaxed text-espresso/65 sm:text-sm">
        {pillar.description}
      </p>
      <p className="mt-4 text-[0.65rem] uppercase tracking-[0.14em] text-espresso/50">
        de la {pillar.priceHint}
      </p>

      <motion.div
        initial={false}
        animate={{ height: selected ? "auto" : 0, opacity: selected ? 1 : 0 }}
        className="overflow-hidden"
      >
        <ul className="mt-4 space-y-2 border-t border-espresso/10 pt-4 text-xs text-espresso/75">
          {services.map((svc) => (
            <li key={svc!.id} className="flex justify-between gap-2">
              <span>{svc!.name}</span>
              <span className="shrink-0 text-champagne">
                {formatServicePrice(svc!)}
              </span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onChooseService(pillar.defaultServiceId);
          }}
          className="mt-5 w-full border border-espresso bg-espresso py-3 text-[0.62rem] uppercase tracking-[0.18em] text-ivory transition-opacity hover:opacity-90"
        >
          Programează acest serviciu
        </button>
      </motion.div>
    </motion.article>
  );
}

export default function SignatureFan({ onSelectService }: SignatureFanProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px" });
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <section
      ref={ref}
      className="relative -mt-px bg-ivory px-4 pb-24 pt-12 sm:px-8 sm:pb-32 sm:pt-16 md:px-10"
      id="semnaturi"
    >
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-6xl text-center"
      >
        <p className="text-[0.62rem] uppercase tracking-[0.34em] text-champagne">
          Semnături STRW
        </p>
        <h2 className="mt-4 font-display text-4xl text-espresso sm:text-5xl md:text-6xl">
          Patru Semnături. Un Singur Stil.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-espresso/65 sm:text-base">
          Alege disciplina care te definește — apoi continuă direct la programare
          cu serviciul preselectat.
        </p>
      </motion.div>

      <div className="mx-auto mt-14 flex max-w-6xl flex-col items-center gap-5 md:mt-20 md:flex-row md:items-end md:justify-center md:gap-4 lg:gap-6">
        {signaturePillars.map((pillar, index) => (
          <motion.div
            key={pillar.id}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{
              delay: 0.08 * index,
              duration: 0.75,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="w-full flex justify-center md:w-auto"
          >
            <SignatureCard
              pillar={pillar}
              selected={activeId === pillar.id}
              onSelect={() =>
                setActiveId((cur) => (cur === pillar.id ? null : pillar.id))
              }
              onChooseService={onSelectService}
            />
          </motion.div>
        ))}
      </div>

      <p className="mx-auto mt-10 max-w-lg text-center text-xs text-espresso/45">
        Listă detaliată și durate pe pagina{" "}
        <Link href="/servicii" className="text-champagne underline-offset-4 hover:underline">
          Servicii
        </Link>
        .
      </p>
    </section>
  );
}