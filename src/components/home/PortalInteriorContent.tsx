"use client";

import { signaturePillars } from "@/lib/config";
import type { MotionValue } from "framer-motion";
import { motion } from "framer-motion";

type PortalInteriorContentProps = {
  decorOpacity?: MotionValue<number>;
};

/** Conținut dezvăluit doar prin golul ușii — hero + previzualizare servicii. */
export default function PortalInteriorContent({
  decorOpacity,
}: PortalInteriorContentProps) {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center px-4 py-24 sm:px-8">
      <motion.div
        className="absolute inset-0"
        style={{ opacity: decorOpacity ?? 1 }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 90% 70% at 50% 42%, rgba(255, 232, 198, 0.95) 0%, rgba(250, 247, 242, 0.92) 40%, #f3ebe0 100%),
              linear-gradient(165deg, #faf7f2 0%, #f3e8d8 50%, #e8d9c4 100%)
            `,
          }}
        />
        <div
          className="absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(circle at 28% 36%, rgba(200, 169, 126, 0.3), transparent 45%), radial-gradient(circle at 74% 62%, rgba(255, 210, 160, 0.22), transparent 40%)",
          }}
        />
      </motion.div>

      <motion.div
        className="relative z-10 mx-auto w-full max-w-5xl text-center"
        style={{ opacity: decorOpacity ?? 1 }}
      >
        <p className="text-[0.62rem] uppercase tracking-[0.42em] text-champagne">
          STRW Studio
        </p>
        <h2 className="mt-5 font-display text-[clamp(1.85rem,5.2vw,3.5rem)] leading-[1.08] text-espresso">
          Hair Artistry &amp; Balayage
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-espresso/65 sm:text-base">
          Atelier editorial · lumină caldă, nuanțe naturale, rezultate impecabile.
        </p>
      </motion.div>

      <motion.div
        className="relative z-10 mx-auto mt-14 w-full max-w-5xl"
        style={{ opacity: decorOpacity ?? 1 }}
      >
        <p className="mb-6 text-center text-[0.6rem] uppercase tracking-[0.32em] text-champagne">
          Patru semnături
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {signaturePillars.map((pillar) => (
            <div
              key={pillar.id}
              className="border border-espresso/10 bg-ivory/80 px-3 py-4 text-center shadow-sm sm:px-4 sm:py-5"
            >
              <p className="font-display text-sm text-espresso sm:text-base">
                {pillar.title}
              </p>
              <p className="mt-1 text-[0.58rem] uppercase tracking-[0.12em] text-espresso/45">
                {pillar.priceHint}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}