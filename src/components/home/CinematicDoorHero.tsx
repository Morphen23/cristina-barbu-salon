"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { salon } from "@/lib/config";
import PortalInteriorContent from "@/components/home/PortalInteriorContent";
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
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  const doorRotate = useTransform(smooth, [0, 0.4], [0, -105]);
  const doorFrameScale = useTransform(smooth, [0, 0.4, 0.85], [1, 1, 8.5]);
  const doorOpacity = useTransform(smooth, [0.85, 1], [1, 0]);
  const doorPointerEvents = useTransform(smooth, (p) =>
    p > 0.8 ? "none" : "auto",
  );

  const clipPath = useTransform(
    smooth,
    [0, 0.05, 0.22, 0.4, 0.85],
    [
      "inset(50% 50% 50% 50%)",
      "inset(46% 48% 42% 48%)",
      "inset(40% 42% 36% 42%)",
      "inset(34% 36% 30% 36%)",
      "inset(0% 0% 0% 0%)",
    ],
  );

  const interiorDecorOpacity = useTransform(smooth, [0, 0.12, 0.28], [0, 0, 1]);
  const heroCopyOpacity = useTransform(smooth, [0, 0.22], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="cinematic-door-root relative z-0 h-[300vh] w-full bg-[#0D0B0A]"
      aria-label="Deschidere cinematică STRW Studio"
    >
      <div className="sticky top-0 left-0 h-screen w-full overflow-hidden bg-[#0D0B0A]">
        {/* Conținut mascat — vizibil doar prin clip + golul ușii */}
        <motion.div
          className="absolute inset-0 z-10 overflow-hidden"
          style={{ clipPath }}
        >
          <PortalInteriorContent decorOpacity={interiorDecorOpacity} />
        </motion.div>

        {/* Ansamblu ușă — zoom + fade */}
        <motion.div
          className="absolute inset-0 z-20 flex items-center justify-center [perspective:1400px]"
          style={{
            scale: doorFrameScale,
            opacity: doorOpacity,
            pointerEvents: doorPointerEvents,
            transformOrigin: "50% 50%",
          }}
        >
          <SalonDoor leafRotateY={doorRotate} />
        </motion.div>

        {/* Nume salon pe ecranul curat (exterior) */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] z-[30] px-6 pb-8 text-center sm:bottom-12"
          style={{ opacity: heroCopyOpacity }}
        >
          <p className="text-[0.6rem] uppercase tracking-[0.32em] text-champagne/90">
            {salon.byline}
          </p>
          <h1 className="mt-3 font-display text-4xl text-[#FAF7F2] sm:text-5xl md:text-6xl">
            {salon.name}
          </h1>
        </motion.div>

        <button
          type="button"
          onClick={onSkipToBooking}
          className="absolute right-4 top-[calc(5.5rem+env(safe-area-inset-top))] z-50 border border-champagne/35 bg-[#0D0B0A]/60 px-3 py-2 text-[0.58rem] uppercase tracking-[0.16em] text-champagne backdrop-blur-sm transition-colors hover:border-champagne sm:right-8 sm:px-4 sm:text-[0.62rem]"
        >
          Sari direct la Programare ↓
        </button>
      </div>
    </section>
  );
}