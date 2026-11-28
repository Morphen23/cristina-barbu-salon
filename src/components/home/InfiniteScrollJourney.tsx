"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef, useState } from "react";
import MagneticBookButton from "@/components/home/MagneticBookButton";
import MacroHairStrand from "@/components/home/MacroHairStrand";
import SalonDoor from "@/components/home/SalonDoor";
import { salon } from "@/lib/config";

type InfiniteScrollJourneyProps = {
  onSkipToServices: () => void;
};

/**
 * Un singur asset 180° (turntable video) — fără crossfade pe frame-uri.
 * Înlocuiește `ORBITAL_180.src` cu un clip real din salon când ai unul.
 */
export const ORBITAL_180 = {
  src: "/images/orbital-180.mp4",
  poster: "/images/orbital-semi.jpg",
  /** Interval de scroll unde video-ul e scrub-uit 0→1 */
  scrubFrom: 0.2,
  scrubTo: 0.5,
} as const;

const gpu = { willChange: "transform, opacity" } as const;

const HOTSPOTS = [
  {
    id: "01",
    title: "Cuticulă Sigilată & Luciu Oglindă",
    body: "Tratament bond-building la nivel molecular care închide cuticula și reflectă lumina.",
    // line from strand mid → callout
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

export default function InfiniteScrollJourney({
  onSkipToServices,
}: InfiniteScrollJourneyProps) {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progressPct, setProgressPct] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 36,
    mass: 0.22,
    restDelta: 0.0005,
  });

  useMotionValueEvent(smooth, "change", (v) => {
    setProgressPct(Math.round(v * 100));

    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;

    const span = ORBITAL_180.scrubTo - ORBITAL_180.scrubFrom;
    const t = Math.min(1, Math.max(0, (v - ORBITAL_180.scrubFrom) / span));
    const nextTime = t * video.duration;
    // Avoid thrashing currentTime when nearly identical
    if (Math.abs(video.currentTime - nextTime) > 0.033) {
      video.currentTime = nextTime;
    }
  });

  /* ── Act 1 · Door 0% → 22% ─────────────────────────────── */
  const doorRotate = useTransform(smooth, [0, 0.18], [0, -95]);
  const doorScale = useTransform(smooth, [0.08, 0.22], [1, 5.5]);
  const doorOpacity = useTransform(smooth, [0.12, 0.22], [1, 0]);
  const doorCopyOpacity = useTransform(smooth, [0, 0.1], [1, 0]);
  const doorPe = usePointerWhenVisible(doorOpacity, 0.05);

  /* ── Act 2 · Orbital 180° continuous (single video) ───── */
  const orbitalOpacity = useTransform(
    smooth,
    [0.12, 0.18, 0.55, 0.72],
    [0, 1, 1, 0],
  );
  /** Perspectivă subtilă pe container — mișcarea principală e în video. */
  const orbitalRotateY = useTransform(
    smooth,
    [0.2, 0.35, 0.5],
    [-8, 0, 8],
  );
  const orbitalX = useTransform(smooth, [0.2, 0.35, 0.5], [-12, 0, 12]);
  const orbitalTitleOpacity = useTransform(
    smooth,
    [0.18, 0.24, 0.48, 0.56],
    [0, 1, 1, 0],
  );

  /* ── Act 3 · Camera dive 50% → 72% ─────────────────────── */
  const diveScale = useTransform(smooth, [0.5, 0.72], [1, 4.8]);

  /* ── Act 4 · Macro 65% → 100% ──────────────────────────── */
  const macroOpacity = useTransform(smooth, [0.62, 0.72], [0, 1]);
  const macroScale = useTransform(smooth, [0.65, 0.82], [0.92, 1]);
  const hotspot1 = useTransform(smooth, [0.74, 0.8], [0, 1]);
  const hotspot2 = useTransform(smooth, [0.8, 0.86], [0, 1]);
  const hotspot3 = useTransform(smooth, [0.86, 0.92], [0, 1]);
  const hotspotOpacities = [hotspot1, hotspot2, hotspot3];
  const hotspotY1 = useTransform(hotspot1, [0, 1], [12, 0]);
  const hotspotY2 = useTransform(hotspot2, [0, 1], [12, 0]);
  const hotspotY3 = useTransform(hotspot3, [0, 1], [12, 0]);
  const hotspotYs = [hotspotY1, hotspotY2, hotspotY3];
  const ctaOpacity = useTransform(smooth, [0.93, 0.98], [0, 1]);
  const ctaY = useTransform(smooth, [0.93, 0.98], [24, 0]);
  const macroPe = usePointerWhenVisible(macroOpacity, 0.08);
  const ctaPe = usePointerWhenVisible(ctaOpacity, 0.2);

  return (
    <section
      ref={containerRef}
      className="relative z-0 h-[460vh] w-full bg-[#0D0B0A]"
      aria-label="Infinite Scroll Journey Color & Balayage"
    >
      <div className="sticky top-0 left-0 h-screen w-full overflow-hidden bg-[#0D0B0A]">
        {/* Ambient gold glow (static — not scroll-blurred) */}
        <div
          className="pointer-events-none absolute inset-0 opacity-80"
          aria-hidden
          style={{
            background: `
              radial-gradient(ellipse 55% 45% at 50% 42%, rgba(212,175,55,0.14), transparent 62%),
              radial-gradient(ellipse 40% 30% at 70% 70%, rgba(200,169,126,0.08), transparent 55%),
              #0D0B0A
            `,
          }}
        />

        {/* ═══ ACT 4 · Macro hair ═══ */}
        <motion.div
          className="absolute inset-0 z-[12] flex items-center justify-center"
          style={{
            opacity: macroOpacity,
            scale: macroScale,
            pointerEvents: macroPe,
            ...gpu,
          }}
        >
          <div className="relative h-[min(78vh,36rem)] w-[min(92vw,22rem)]">
            <MacroHairStrand className="h-full w-full" />

            {/* Gold connector lines + hotspots */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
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
                  stroke="#D4AF37"
                  strokeWidth="0.15"
                  vectorEffect="non-scaling-stroke"
                  style={{ opacity: hotspotOpacities[i], ...gpu }}
                />
              ))}
            </svg>

            {HOTSPOTS.map((h, i) => (
              <motion.aside
                key={h.id}
                className={`absolute max-w-[11.5rem] sm:max-w-[14rem] ${
                  h.x.startsWith("6") ? "right-[2%] text-right" : "left-[2%] text-left"
                }`}
                style={{
                  top: h.y,
                  opacity: hotspotOpacities[i],
                  y: hotspotYs[i],
                  ...gpu,
                }}
              >
                <p className="text-[0.55rem] uppercase tracking-[0.28em] text-[#D4AF37]">
                  {h.id} ·{" "}
                  <span className="text-[#F5EFE6]/90">{h.title}</span>
                </p>
                <p className="mt-2 text-[0.7rem] leading-relaxed text-[#F5EFE6]/65 sm:text-xs">
                  {h.body}
                </p>
              </motion.aside>
            ))}
          </div>

          <motion.div
            className="absolute inset-x-0 bottom-[max(5.5rem,env(safe-area-inset-bottom))] z-20 flex justify-center px-4"
            style={{
              opacity: ctaOpacity,
              y: ctaY,
              pointerEvents: ctaPe,
              ...gpu,
            }}
          >
            <MagneticBookButton
              onClick={onSkipToServices}
              className="btn-premium border border-[#D4AF37] bg-[#D4AF37] px-8 py-4 text-[0.65rem] uppercase tracking-[0.2em] text-[#120F0D] shadow-[0_20px_50px_rgba(212,175,55,0.25)]"
            >
              Descoperă Serviciile &amp; Prețurile ↓
            </MagneticBookButton>
          </motion.div>
        </motion.div>

        {/* ═══ ACT 2+3 · Orbital turn + camera dive ═══ */}
        <motion.div
          className="absolute inset-0 z-[18] flex items-center justify-center [perspective:1200px]"
          style={{
            opacity: orbitalOpacity,
            pointerEvents: "none",
            ...gpu,
          }}
        >
          <motion.div
            className="relative h-[min(78vh,38rem)] w-[min(88vw,26rem)] overflow-hidden [transform-style:preserve-3d]"
            style={{
              rotateY: orbitalRotateY,
              x: orbitalX,
              scale: diveScale,
              transformOrigin: "52% 42%",
              ...gpu,
            }}
          >
            <video
              ref={videoRef}
              src={ORBITAL_180.src}
              poster={ORBITAL_180.poster}
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              controls={false}
              className="h-full w-full object-cover"
              aria-label="Orbită 180° pe model balayage"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(13,11,10,0.15) 0%, transparent 28%, transparent 68%, rgba(13,11,10,0.55) 100%)",
              }}
            />
          </motion.div>

          <motion.p
            className="pointer-events-none absolute left-4 top-[calc(5.5rem+env(safe-area-inset-top))] max-w-[14rem] text-[0.55rem] uppercase tracking-[0.28em] text-[#D4AF37]/90 sm:left-8 sm:text-[0.6rem]"
            style={{ opacity: orbitalTitleOpacity, ...gpu }}
          >
            Dimensiune 180° · Tehnica Color &amp; Balayage
          </motion.p>
        </motion.div>

        {/* ═══ ACT 1 · Door portal ═══ */}
        <motion.div
          className="absolute inset-0 z-[30] flex items-center justify-center [perspective:1400px]"
          style={{
            scale: doorScale,
            opacity: doorOpacity,
            pointerEvents: doorPe,
            transformOrigin: "50% 50%",
            ...gpu,
          }}
        >
          <SalonDoor leafRotateY={doorRotate} />
        </motion.div>

        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] z-[32] px-6 pb-10 text-center sm:bottom-14"
          style={{ opacity: doorCopyOpacity, ...gpu }}
        >
          <p className="text-[0.6rem] uppercase tracking-[0.32em] text-[#D4AF37]/90">
            {salon.byline}
          </p>
          <h1 className="mt-3 font-display text-4xl text-[#FAF7F2] sm:text-5xl md:text-6xl">
            Color &amp; Balayage
          </h1>
          <p className="mt-4 text-[0.58rem] uppercase tracking-[0.24em] text-[#FAF7F2]/45">
            Scroll pentru a intra ↓
          </p>
        </motion.div>

        {/* Progress + skip */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[40] flex flex-col items-center gap-3 pb-[max(0.85rem,env(safe-area-inset-bottom))]">
          <div className="pointer-events-auto">
            <button
              type="button"
              onClick={onSkipToServices}
              className="border border-[#D4AF37]/35 bg-[#0D0B0A]/55 px-3 py-1.5 text-[0.55rem] uppercase tracking-[0.18em] text-[#D4AF37] transition-colors hover:border-[#D4AF37] sm:text-[0.58rem]"
            >
              Sari la servicii ↓
            </button>
          </div>
          <div
            className="h-[2px] w-[min(42vw,12rem)] overflow-hidden bg-[#F5EFE6]/12"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progres journey"
          >
            <div
              className="h-full origin-left bg-[#D4AF37] transition-[width] duration-75 ease-linear"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
