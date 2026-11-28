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
    stiffness: 90,
    damping: 28,
    restDelta: 0.001,
  });

  const doorRotate = useTransform(smooth, [0, 0.45], [0, -85]);
  const doorOpacity = useTransform(smooth, [0.42, 0.85], [1, 0]);
  const cameraScale = useTransform(smooth, [0.45, 0.85], [1, 7]);
  const interiorOpacity = useTransform(smooth, [0.38, 0.72], [0.15, 1]);
  const heroCopyOpacity = useTransform(smooth, [0, 0.32], [1, 0]);
  const vignette = useTransform(smooth, [0.5, 0.9], [0.55, 0]);

  return (
    <section
      ref={containerRef}
      className="cinematic-door-root relative h-[260vh] bg-espresso"
      aria-label="Deschidere cinematică STRW Studio"
    >
      <div className="sticky top-0 h-screen overflow-hidden bg-espresso">
        {/* Lumea din interior — ivory, dezvăluită prin zoom */}
        <motion.div
          className="absolute inset-0 z-0 flex items-center justify-center bg-ivory"
          style={{ scale: cameraScale, opacity: interiorOpacity }}
        >
          <div className="pointer-events-none flex flex-col items-center px-6 text-center">
            <p className="text-[0.65rem] uppercase tracking-[0.38em] text-champagne">
              STRW Studio
            </p>
            <p className="mt-4 font-display text-3xl text-espresso sm:text-4xl md:text-5xl">
              Patru semnături. Un singur stil.
            </p>
          </div>
        </motion.div>

        {/* Scenă ușă */}
        <motion.div
          className="absolute inset-0 z-20 flex items-center justify-center [perspective:1400px]"
          style={{ opacity: doorOpacity }}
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
          className="pointer-events-none absolute inset-0 z-30 bg-[radial-gradient(ellipse_at_center,transparent_20%,#14110F_78%)]"
          style={{ opacity: vignette }}
          aria-hidden
        />

        {/* Copy hero */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] z-40 px-6 pb-8 text-center sm:bottom-12"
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