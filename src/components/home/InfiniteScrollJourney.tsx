"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import BrandMonogram from "@/components/BrandMonogram";
import MagneticBookButton from "@/components/home/MagneticBookButton";
import MacroHairStrand from "@/components/home/MacroHairStrand";
import OrbitalFrameSequence from "@/components/home/OrbitalFrameSequence";
import SalonDoor from "@/components/home/SalonDoor";
import {
  clearPortalProgress,
  resetPortalProgressForHome,
  setPortalProgress,
} from "@/lib/portal-progress";

type InfiniteScrollJourneyProps = {
  onSkipToServices: () => void;
};

/** Orbită 360° din cadre WebP (scroll scrub). */
export const ORBITAL_180 = {
  poster: "/images/orbital-frames/frame-001.webp",
  /** Act 2: 18% → 58% */
  scrubFrom: 0.18,
  scrubTo: 0.58,
} as const;

/** Doar opacity — willChange:transform îngheață layer-ul ca bitmap și pixelează la zoom. */
const gpuOpacity = { willChange: "opacity" } as const;
const VOID = "#090807";

const HOTSPOTS = [
  {
    id: "01",
    title: "Cuticulă Sigilată & Luciu Oglindă",
    body: "Tratament bond-building la nivel molecular care închide cuticula și reflectă lumina.",
    x: "8%",
    y: "22%",
    anchorY: "28%",
  },
  {
    id: "02",
    title: "Tranziție Fără Demarcație (AirTouch / Balayage)",
    body: "Estompare invizibilă la rădăcină, cu creștere naturală timp de 4–6 luni.",
    x: "62%",
    y: "46%",
    anchorY: "48%",
  },
  {
    id: "03",
    title: "Pigment Pur & Protecție Termică",
    body: "Nuanțe personalizate fără tonuri nedorite, menținând elasticitatea firului.",
    x: "10%",
    y: "68%",
    anchorY: "72%",
  },
] as const;

function usePointerWhenVisible(opacity: MotionValue<number>, threshold = 0.04) {
  return useTransform(opacity, (o) => (o > threshold ? "auto" : "none"));
}

/** false pe SSR + primul paint client — evită hydration mismatch pe transform. */
function useIsCompact() {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px), (pointer: coarse)");
    const sync = () => setCompact(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return compact;
}

export default function InfiniteScrollJourney({
  onSkipToServices,
}: InfiniteScrollJourneyProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [progressPct, setProgressPct] = useState(0);
  const compact = useIsCompact();
  const compactRef = useRef(compact);
  compactRef.current = compact;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: compact ? 220 : 160,
    damping: compact ? 38 : 32,
    mass: compact ? 0.22 : 0.28,
    restDelta: 0.0001,
    restSpeed: 0.0001,
  });

  useEffect(() => {
    resetPortalProgressForHome();
    return () => clearPortalProgress();
  }, []);

  useMotionValueEvent(smooth, "change", (v) => {
    setProgressPct(Math.round(v * 100));
    setPortalProgress(v);
  });

  const frameProgress = useTransform(smooth, (v) => {
    const from = ORBITAL_180.scrubFrom;
    const to = ORBITAL_180.scrubTo;
    if (v <= from) return 0;
    if (v >= to) return 1;
    return (v - from) / (to - from);
  });

  /* ── Act 1 · Door 0% → 22% · 4× oversample: 0.25 → 1.5 ─── */
  const doorRotate = useTransform(smooth, [0, 0.22], [0, -95]);
  const doorScale = useTransform(smooth, (v) => {
    /** Mobil 2× buffer: 0.25→0.72 ≈ 140→403px; desktop 4×: 0.25→1.5 */
    const from = 0.25;
    const to = compactRef.current ? 0.72 : 1.5;
    if (v <= 0) return from;
    if (v >= 0.22) return to;
    return from + (v / 0.22) * (to - from);
  });
  const doorOpacity = useTransform(smooth, [0.14, 0.22], [1, 0]);

  /** Chrome UI (skip / progress) — după pragul ușii (≥22%). */
  const chromeOpacity = useTransform(smooth, [0.22, 0.3], [0, 1]);
  const chromePe = usePointerWhenVisible(chromeOpacity, 0.15);

  /** Hero monogram — apare după ușă, apoi cedează orbitei. */
  const heroMonoOpacity = useTransform(smooth, [0.2, 0.26, 0.34, 0.42], [0, 1, 1, 0]);

  /** Halo ambiental — discret de la scroll=0, se intensifică ușor. */
  const ambientOpacity = useTransform(smooth, [0, 0.1, 0.22], [0.55, 0.75, 0.35]);

  /* ── Act 2 · Orbital 18% → 58% ─────────────────────────── */
  const orbitalOpacity = useTransform(
    smooth,
    [0.12, 0.18, 0.58, 0.7],
    [0, 1, 1, 0],
  );
  /** Amplitudini fixe la mount — compact se aplică doar după hydration via ref updates on scroll. */
  const orbitalRotateY = useTransform(smooth, (v) => {
    const from = ORBITAL_180.scrubFrom;
    const to = ORBITAL_180.scrubTo;
    const amp = compactRef.current ? 8 : 14;
    if (v <= from) return -amp;
    if (v >= to) return amp;
    const t = (v - from) / (to - from);
    const eased = 0.5 - 0.5 * Math.cos(Math.PI * t);
    return -amp + eased * (amp * 2);
  });
  const orbitalX = useTransform(smooth, (v) => {
    const from = ORBITAL_180.scrubFrom;
    const to = ORBITAL_180.scrubTo;
    const amp = compactRef.current ? 3 : 8;
    if (v <= from) return -amp;
    if (v >= to) return amp;
    const t = (v - from) / (to - from);
    const eased = 0.5 - 0.5 * Math.cos(Math.PI * t);
    return -amp + eased * (amp * 2);
  });
  const orbitalY = useTransform(smooth, (v) => {
    const from = ORBITAL_180.scrubFrom;
    const to = ORBITAL_180.scrubTo;
    if (v <= from || v >= to) return 0;
    const t = (v - from) / (to - from);
    return Math.sin(t * Math.PI) * (compactRef.current ? -4 : -6);
  });
  const orbitalTitleOpacity = useTransform(
    smooth,
    [0.24, 0.32, 0.48, 0.56],
    [0, 1, 1, 0],
  );

  /* ── Act 3 · Dive 52% → 72% · max 1.95 (claritate nativă) ─ */
  const diveScale = useTransform(smooth, (v) => {
    const from = 1.1;
    const to = compactRef.current ? 1.5 : 1.95;
    if (v <= 0.52) return from;
    if (v >= 0.72) return to;
    return from + ((v - 0.52) / 0.2) * (to - from);
  });

  /* ── Act 4 · Macro: crossfade când dive ≈ 1.65–1.95 ─────── */
  const macroOpacity = useTransform(smooth, [0.62, 0.72], [0, 1]);
  const macroScale = useTransform(smooth, (v) => {
    const to = compactRef.current ? 1.12 : 1.22;
    if (v <= 0.64) return 1;
    if (v >= 0.82) return to;
    return 1 + ((v - 0.64) / 0.18) * (to - 1);
  });
  const hotspot1 = useTransform(smooth, [0.74, 0.8], [0, 1]);
  const hotspot2 = useTransform(smooth, [0.8, 0.86], [0, 1]);
  const hotspot3 = useTransform(smooth, [0.86, 0.92], [0, 1]);
  const hotspotOpacities = [hotspot1, hotspot2, hotspot3];
  const hotspotY1 = useTransform(hotspot1, [0, 1], [12, 0]);
  const hotspotY2 = useTransform(hotspot2, [0, 1], [12, 0]);
  const hotspotY3 = useTransform(hotspot3, [0, 1], [12, 0]);
  const hotspotYs = [hotspotY1, hotspotY2, hotspotY3];
  const ctaOpacity = useTransform(smooth, [0.92, 0.97], [0, 1]);
  const ctaY = useTransform(smooth, [0.92, 0.97], [24, 0]);
  const macroPe = usePointerWhenVisible(macroOpacity, 0.08);
  const ctaPe = usePointerWhenVisible(ctaOpacity, 0.2);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative z-0 h-[460dvh] w-full touch-pan-y max-md:h-[360dvh]"
      style={{ background: VOID }}
      aria-label="Infinite Scroll Journey Color & Balayage"
    >
      <div
        className="sticky top-0 left-0 h-[100dvh] overflow-hidden"
        style={{ background: VOID }}
      >
        <motion.div
          className="pointer-events-none absolute inset-0"
          aria-hidden
          style={{
            opacity: ambientOpacity,
            background: `
              radial-gradient(ellipse 55% 45% at 50% 42%, rgba(200,169,126,0.14), transparent 62%),
              radial-gradient(ellipse 40% 30% at 70% 70%, rgba(200,169,126,0.07), transparent 55%),
              ${VOID}
            `,
            ...gpuOpacity,
          }}
        />

        {/* ═══ ACT 4 · Macro hair ═══ */}
        <motion.div
          className="absolute inset-0 z-[12] flex items-center justify-center"
          style={{
            opacity: macroOpacity,
            scale: macroScale,
            pointerEvents: macroPe,
            ...gpuOpacity,
          }}
        >
          <div className="relative flex h-full w-full max-w-[26rem] flex-col items-center justify-center px-3 pb-16 max-md:px-2 max-md:pb-20 md:h-[min(72dvh,34rem)] md:w-[min(92vw,22rem)] md:pb-0">
            <div className="relative h-[min(42dvh,18rem)] w-[min(72vw,16rem)] max-md:h-[min(38dvh,16rem)] md:h-full md:w-full">
              <MacroHairStrand className="h-full w-full" />

              <svg
                className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden
              >
                {HOTSPOTS.map((h, i) => (
                  <motion.line
                    key={h.id}
                    x1="50"
                    y1={parseFloat(h.anchorY)}
                    x2={h.x.startsWith("6") ? 68 : 32}
                    y2={parseFloat(h.y) + 4}
                    stroke="#C8A97E"
                    strokeWidth="0.15"
                    vectorEffect="non-scaling-stroke"
                    style={{ opacity: hotspotOpacities[i], ...gpuOpacity }}
                  />
                ))}
              </svg>

              {HOTSPOTS.map((h, i) => (
                <motion.aside
                  key={h.id}
                  className={`absolute hidden max-w-[14rem] md:block ${
                    h.x.startsWith("6")
                      ? "right-[1%] text-right"
                      : "left-[1%] text-left"
                  }`}
                  style={{
                    top: h.y,
                    opacity: hotspotOpacities[i],
                    y: hotspotYs[i],
                    ...gpuOpacity,
                  }}
                >
                  <p className="text-[0.55rem] uppercase tracking-[0.22em] text-[#C8A97E]">
                    {h.id} ·{" "}
                    <span className="text-[#F5EFE6]/90">{h.title}</span>
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#F5EFE6]/65">
                    {h.body}
                  </p>
                </motion.aside>
              ))}
            </div>

            {/* Hotspots stacked pe mobil — lizibile */}
            <div className="mt-3 w-full max-w-sm space-y-1.5 overflow-y-auto px-1 max-md:max-h-[28dvh] md:hidden">
              {HOTSPOTS.map((h, i) => (
                <motion.div
                  key={`m-${h.id}`}
                  style={{ opacity: hotspotOpacities[i], ...gpuOpacity }}
                  className="border-l border-[#C8A97E]/50 pl-2.5"
                >
                  <p className="text-[0.6rem] uppercase tracking-[0.14em] text-[#C8A97E]">
                    {h.id} · {h.title}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-[0.65rem] leading-snug text-[#F5EFE6]/70">
                    {h.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            className="absolute inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-20 flex justify-center px-4 max-md:bottom-[max(0.75rem,env(safe-area-inset-bottom))] md:bottom-[max(5.5rem,env(safe-area-inset-bottom))]"
            style={{
              opacity: ctaOpacity,
              y: ctaY,
              pointerEvents: ctaPe,
              ...gpuOpacity,
            }}
          >
            <MagneticBookButton
              onClick={onSkipToServices}
              className="btn-premium min-h-11 max-w-[min(100%,20rem)] border border-[#C8A97E] bg-[#C8A97E] px-5 py-3.5 text-[0.6rem] uppercase tracking-[0.16em] text-[#120F0D] shadow-[0_20px_50px_rgba(200,169,126,0.25)] sm:max-w-none sm:px-8 sm:text-[0.65rem] sm:tracking-[0.2em]"
            >
              <span className="md:hidden">Vezi serviciile ↓</span>
              <span className="hidden md:inline">
                Descoperă Serviciile &amp; Prețurile ↓
              </span>
            </MagneticBookButton>
          </motion.div>
        </motion.div>

        {/* ═══ ACT 2+3 · Orbital + dive (fără willChange:transform pe foto) ═══ */}
        <motion.div
          className="absolute inset-0 z-[18] flex items-center justify-center [perspective:1200px]"
          style={{
            opacity: orbitalOpacity,
            pointerEvents: "none",
            ...gpuOpacity,
          }}
        >
          <motion.div
            className="relative h-[min(62dvh,28rem)] w-[min(86vw,20rem)] overflow-hidden bg-[#1a1512] [transform-style:preserve-3d] sm:h-[min(68dvh,32rem)] sm:w-[min(88vw,22rem)] md:h-[min(72dvh,36rem)] md:w-[min(90vw,24rem)]"
            suppressHydrationWarning
            style={{
              rotateY: orbitalRotateY,
              x: orbitalX,
              y: orbitalY,
              scale: diveScale,
              transformOrigin: "50% 38%",
            }}
          >
            <OrbitalFrameSequence progress={frameProgress} />
          </motion.div>

          <motion.p
            className="pointer-events-none absolute left-3 top-[calc(4.75rem+env(safe-area-inset-top))] max-w-[10rem] text-[0.5rem] uppercase tracking-[0.18em] text-[#C8A97E]/90 sm:left-8 sm:max-w-[14rem] sm:text-[0.6rem] sm:tracking-[0.28em]"
            style={{ opacity: orbitalTitleOpacity, ...gpuOpacity }}
          >
            Dimensiune 360° · Color &amp; Balayage
          </motion.p>
        </motion.div>

        {/* Hero BrandMonogram — după pragul ușii */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-[22] flex items-center justify-center px-4"
          style={{ opacity: heroMonoOpacity, ...gpuOpacity }}
          aria-hidden
        >
          <BrandMonogram size="md" tone="dark" className="md:hidden" />
          <BrandMonogram size="lg" tone="dark" className="hidden md:block" />
        </motion.div>

        {/* ═══ ACT 1 · Door — pointer-events none (nu blochează scroll-ul) ═══ */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-[30] flex items-center justify-center [perspective:1400px]"
          style={{
            scale: doorScale,
            opacity: doorOpacity,
            transformOrigin: "50% 50%",
            ...gpuOpacity,
          }}
        >
          <SalonDoor leafRotateY={doorRotate} />
        </motion.div>

        {/* Chrome: doar după scroll ≥ 22% */}
        <motion.div
          className="absolute inset-x-0 bottom-0 z-[40] flex flex-col items-center gap-3 pb-[max(0.85rem,env(safe-area-inset-bottom))]"
          style={{
            opacity: chromeOpacity,
            pointerEvents: chromePe,
            ...gpuOpacity,
          }}
        >
          <button
            type="button"
            onClick={onSkipToServices}
            className="touch-manipulation min-h-11 border border-[#C8A97E]/35 bg-[#090807]/70 px-4 py-3 text-[0.58rem] uppercase tracking-[0.16em] text-[#C8A97E] transition-colors hover:border-[#C8A97E] sm:text-[0.6rem]"
          >
            Sari la servicii ↓
          </button>
          <div
            className="h-[2px] w-[min(42vw,12rem)] overflow-hidden bg-[#F5EFE6]/12"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progres journey"
          >
            <div
              className="h-full origin-left bg-[#C8A97E]"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
