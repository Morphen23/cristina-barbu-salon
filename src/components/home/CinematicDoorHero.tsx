"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { salon } from "@/lib/config";
import SalonDoor from "@/components/home/SalonDoor";
import SalonInteriorBackdrop from "@/components/home/SalonInteriorBackdrop";

type CinematicDoorHeroProps = {
  onSkipToBooking: () => void;
};

export default function CinematicDoorHero({ onSkipToBooking }: CinematicDoorHeroProps) {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  const doorRotate = useTransform(smooth, [0, 0.4], [0, -105]);
  const doorFrameScale = useTransform(smooth, [0.35, 0.85], [1, 9]);
  const doorOpacity = useTransform(smooth, [0.7, 0.85], [1, 0]);
  const interiorScale = useTransform(smooth, [0, 0.4, 0.85], [0.85, 0.92, 1]);
  const interiorOpacity = useTransform(smooth, [0, 0.2, 0.55], [0.2, 0.55, 1]);
  const heroCopyOpacity = useTransform(smooth, [0, 0.28], [1, 0]);
  const vignette = useTransform(smooth, [0.45, 0.88], [0.65, 0]);

  return (
    <section
      ref={containerRef}
      className="cinematic-door-root relative z-0 h-[300vh] w-full bg-espresso"
      aria-label="Deschidere cinematică STRW Studio"
    >
      <div className="sticky top-0 left-0 h-screen w-full overflow-hidden bg-espresso">
        {/* Strat 1 — interior salon, dezvăluit în spatele ușii */}
        <motion.div
          className="absolute inset-0 z-10 flex items-center justify-center"
          style={{
            scale: interiorScale,
            opacity: interiorOpacity,
            transformOrigin: "50% 50%",
          }}
        >
          <SalonInteriorBackdrop />
          <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
            <p className="text-[0.62rem] uppercase tracking-[0.42em] text-champagne/90">
              STRW Studio
            </p>
            <h2 className="mt-5 font-display text-[clamp(1.75rem,5vw,3.25rem)] leading-[1.08] text-espresso">
              STRW Studio · Hair Artistry &amp; Balayage
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-espresso/60 sm:text-base">
              Lumină caldă, nuanțe naturale, atelier editorial de color.
            </p>
          </div>
        </motion.div>

        {/* Strat 2 — ușă 3D + zoom prin cadru */}
        <motion.div
          className="absolute inset-0 z-20 flex items-center justify-center [perspective:1400px]"
          style={{
            scale: doorFrameScale,
            opacity: doorOpacity,
            transformOrigin: "50% 50%",
          }}
        >
          <motion.div
            className="relative [transform-style:preserve-3d]"
            style={{
              rotateY: doorRotate,
              transformOrigin: "left center",
            }}
          >
            <SalonDoor />
          </motion.div>
        </motion.div>

        <motion.div
          className="pointer-events-none absolute inset-0 z-[25] bg-[radial-gradient(ellipse_at_center,transparent_18%,#14110F_80%)]"
          style={{ opacity: vignette }}
          aria-hidden
        />

        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] z-[30] px-6 pb-8 text-center sm:bottom-12"
          style={{ opacity: heroCopyOpacity }}
        >
          <p className="text-[0.6rem] uppercase tracking-[0.32em] text-champagne/90">
            {salon.byline}
          </p>
          <h1 className="mt-3 font-display text-4xl text-ivory sm:text-5xl md:text-6xl">
            {salon.name}
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ivory/70 sm:text-base">
            {salon.description}
          </p>
        </motion.div>

        <button
          type="button"
          onClick={onSkipToBooking}
          className="absolute right-4 top-[calc(5.5rem+env(safe-area-inset-top))] z-50 border border-champagne/35 bg-espresso/50 px-3 py-2 text-[0.58rem] uppercase tracking-[0.16em] text-champagne backdrop-blur-sm transition-colors hover:border-champagne hover:bg-espresso/80 sm:right-8 sm:px-4 sm:text-[0.62rem]"
        >
          Sari direct la Programare ↓
        </button>
      </div>
    </section>
  );
}