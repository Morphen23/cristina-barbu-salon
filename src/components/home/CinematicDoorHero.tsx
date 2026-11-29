"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import BrandMonogram from "@/components/BrandMonogram";
import PortalInteriorContent from "@/components/home/PortalInteriorContent";
import SalonDoor from "@/components/home/SalonDoor";

type CinematicDoorHeroProps = {
  onSkipToBooking: () => void;
};

const gpuLayerStyle = {
  willChange: "transform, opacity",
} as const;

export default function CinematicDoorHero({ onSkipToBooking }: CinematicDoorHeroProps) {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 35,
    mass: 0.2,
    restDelta: 0.0005,
  });

  const doorRotate = useTransform(smooth, [0, 0.3], [0, -95]);
  const doorFrameScale = useTransform(smooth, [0.2, 0.65], [1, 6]);
  const doorLayerOpacity = useTransform(smooth, [0.35, 0.65], [1, 0]);

  const interiorScale = useTransform(smooth, [0, 0.6], [0.92, 1]);
  const interiorOpacity = useTransform(smooth, [0.05, 0.22], [0, 1]);
  const heroCopyOpacity = useTransform(smooth, [0, 0.12], [1, 0]);
  const doorPointerEvents = useTransform(smooth, (p) =>
    p > 0.65 ? "none" : "auto",
  );

  return (
    <section
      ref={containerRef}
      className="cinematic-door-root relative z-0 h-[175vh] w-full bg-[#0D0B0A]"
      aria-label="Deschidere cinematică Color & Balayage"
    >
      <div className="sticky top-0 left-0 h-screen w-full overflow-hidden bg-[#0D0B0A]">
        {/* Hero real — doar transform + opacity (GPU) */}
        <motion.div
          className="absolute inset-0 z-10 origin-center"
          style={{
            scale: interiorScale,
            opacity: interiorOpacity,
            ...gpuLayerStyle,
          }}
        >
          <PortalInteriorContent onBook={onSkipToBooking} />
        </motion.div>

        {/* Ușă 3D — rotateY pe canat, scale + opacity pe ansamblu */}
        <motion.div
          className="absolute inset-0 z-20 flex items-center justify-center [perspective:1400px]"
          style={{
            scale: doorFrameScale,
            opacity: doorLayerOpacity,
            pointerEvents: doorPointerEvents,
            transformOrigin: "50% 50%",
            ...gpuLayerStyle,
          }}
        >
          <SalonDoor leafRotateY={doorRotate} />
        </motion.div>

        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] z-[30] flex justify-center px-6 pb-8 sm:bottom-12"
          style={{ opacity: heroCopyOpacity, ...gpuLayerStyle }}
        >
          <BrandMonogram size="lg" tone="dark" />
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