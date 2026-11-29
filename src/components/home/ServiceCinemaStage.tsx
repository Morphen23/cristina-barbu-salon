"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useRef } from "react";
import BeforeAfterSlider from "@/components/home/BeforeAfterSlider";
import {
  formatServicePrice,
  getServiceById,
  signaturePillars,
  type SignaturePillar,
} from "@/lib/config";

type ServiceCinemaStageProps = {
  pillarId: string;
  layoutId: string;
  onClose: () => void;
  onNavigate: (pillarId: string) => void;
  onBook: (serviceId: string) => void;
};

const spring = { type: "spring" as const, stiffness: 220, damping: 28, mass: 0.85 };

const curtain = {
  enter: (dir: number) => ({
    clipPath: dir >= 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)",
  }),
  center: {
    clipPath: "inset(0 0% 0 0%)",
  },
  exit: (dir: number) => ({
    clipPath: dir >= 0 ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)",
  }),
};

function MaskedLine({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ ...spring, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function StageBody({
  pillar,
  direction,
  onBook,
}: {
  pillar: SignaturePillar;
  direction: number;
  onBook: (serviceId: string) => void;
}) {
  const defaultService = getServiceById(pillar.defaultServiceId);
  const reduce = useReducedMotion();

  return (
    <motion.div
      key={pillar.id}
      custom={direction}
      variants={reduce ? undefined : curtain}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.55, ease: [0.65, 0.05, 0.2, 1] }}
      className="grid h-full min-h-0 grid-rows-[auto_1fr] gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:grid-rows-1 lg:gap-10"
    >
      <div className="relative min-h-[280px] lg:min-h-0">
        <BeforeAfterSlider
          beforeSrc={pillar.beforeImage}
          afterSrc={pillar.afterImage}
          className="h-full min-h-[280px] border border-[#D4AF37]/25 lg:min-h-full"
        />
      </div>

      <div className="flex min-h-0 flex-col justify-center text-[#F5EFE6]">
        <p className="text-[0.58rem] uppercase tracking-[0.32em] text-[#D4AF37]">
          <MaskedLine delay={0.05}>{pillar.tagline}</MaskedLine>
        </p>

        <h3 className="mt-3 font-display text-[clamp(1.75rem,4vw,3.25rem)] leading-[1.05] text-[#F5EFE6]">
          <MaskedLine delay={0.1}>{pillar.title}</MaskedLine>
        </h3>

        <div className="mt-5 overflow-hidden">
          <motion.p
            className="max-w-md text-sm leading-relaxed text-[#F5EFE6]/70 sm:text-base"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ ...spring, delay: 0.18 }}
          >
            {pillar.editorial}
          </motion.p>
        </div>

        <motion.div
          className="mt-6 flex flex-wrap gap-x-8 gap-y-2 border-y border-[#D4AF37]/20 py-4 text-[0.62rem] uppercase tracking-[0.18em] text-[#D4AF37]/90"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.28 }}
        >
          <span>Durată · {pillar.durationHint}</span>
          <span>
            Preț ·{" "}
            {defaultService
              ? formatServicePrice(defaultService)
              : pillar.priceHint}
          </span>
        </motion.div>

        <ol className="mt-6 space-y-2.5">
          {pillar.ritual.map((step, i) => (
            <li key={step} className="overflow-hidden">
              <motion.div
                className="flex items-baseline gap-3 text-sm text-[#F5EFE6]/75"
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ ...spring, delay: 0.22 + i * 0.06 }}
              >
                <span className="font-display text-xs text-[#D4AF37]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{step}</span>
              </motion.div>
            </li>
          ))}
        </ol>

        <motion.button
          type="button"
          onClick={() => onBook(pillar.defaultServiceId)}
          className="btn-premium mt-8 w-full border border-[#D4AF37] bg-[#D4AF37] px-8 py-4 text-[0.65rem] uppercase tracking-[0.2em] text-[#120F0D] transition-opacity hover:opacity-90 sm:w-auto"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.45 }}
        >
          Rezervă acest Serviciu →
        </motion.button>
      </div>
    </motion.div>
  );
}

export default function ServiceCinemaStage({
  pillarId,
  layoutId,
  onClose,
  onNavigate,
  onBook,
}: ServiceCinemaStageProps) {
  const index = signaturePillars.findIndex((p) => p.id === pillarId);
  const safeIndex = index >= 0 ? index : 0;
  const pillar = signaturePillars[safeIndex];
  const directionRef = useRef(0);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose, safeIndex]);

  function go(delta: number) {
    const next =
      (safeIndex + delta + signaturePillars.length) % signaturePillars.length;
    directionRef.current = delta;
    onNavigate(signaturePillars[next].id);
  }

  return (
    <motion.div
      className="fixed inset-0 z-[110] flex items-stretch justify-center bg-[#120F0D]/92 p-3 sm:p-5 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      onClick={onClose}
    >
      <motion.div
        layoutId={layoutId}
        className="relative flex h-full w-full max-w-6xl flex-col overflow-hidden border border-[#D4AF37]/30 bg-[#120F0D] shadow-[0_40px_120px_rgba(0,0,0,0.55)]"
        transition={spring}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          aria-hidden
          style={{
            background: `
              radial-gradient(ellipse 70% 50% at 20% 30%, ${pillar.ambient}, transparent 55%),
              radial-gradient(ellipse 50% 40% at 85% 70%, ${pillar.ambientSoft}, transparent 50%)
            `,
          }}
        />

        <header className="relative z-10 flex items-center justify-between gap-3 border-b border-[#D4AF37]/15 px-4 py-3 sm:px-6">
          <p className="text-[0.55rem] uppercase tracking-[0.28em] text-[#D4AF37]/80">
            Color &amp; Balayage · Scenă
          </p>
          <button
            type="button"
            onClick={onClose}
            className="touch-manipulation flex min-h-11 min-w-11 items-center justify-center text-[0.62rem] uppercase tracking-[0.18em] text-[#F5EFE6]/70 transition-colors hover:text-[#D4AF37]"
          >
            Închide ✕
          </button>
        </header>

        <div className="relative z-10 min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-7 md:px-8">
          <AnimatePresence mode="wait" custom={directionRef.current}>
            <StageBody
              pillar={pillar}
              direction={directionRef.current}
              onBook={(id) => {
                onBook(id);
                onClose();
              }}
            />
          </AnimatePresence>
        </div>

        <footer className="relative z-10 flex flex-col gap-1 border-t border-[#D4AF37]/15 px-4 py-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-6 sm:py-3">
          <button
            type="button"
            onClick={() => go(-1)}
            className="touch-manipulation min-h-11 w-full text-left text-[0.62rem] uppercase tracking-[0.16em] text-[#F5EFE6]/65 transition-colors hover:text-[#D4AF37] sm:w-auto"
          >
            ← Anteriorul
          </button>
          <p className="py-1 text-center text-[0.55rem] uppercase tracking-[0.22em] text-[#D4AF37]/55 sm:py-0">
            {safeIndex + 1} / {signaturePillars.length}
          </p>
          <button
            type="button"
            onClick={() => go(1)}
            className="touch-manipulation min-h-11 w-full text-right text-[0.62rem] uppercase tracking-[0.16em] text-[#F5EFE6]/65 transition-colors hover:text-[#D4AF37] sm:w-auto"
          >
            Următorul →
          </button>
        </footer>
      </motion.div>
    </motion.div>
  );
}
