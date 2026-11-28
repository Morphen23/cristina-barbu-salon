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
  fallback: "/images/orbital-back.jpg",
  /** Interval de scroll unde video-ul e scrub-uit 0→1 */
  scrubFrom: 0.18,
  scrubTo: 0.52,
} as const;

const gpu = { willChange: "transform, opacity" } as const;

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

function useIsCompact() {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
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
  const videoRef = useRef<HTMLVideoElement>(null);
  const targetScrub = useRef(0);
  const rewindLock = useRef(false);
  const rewindTimeout = useRef(0);
  const [progressPct, setProgressPct] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const compact = useIsCompact();
  const compactRef = useRef(compact);
  compactRef.current = compact;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  /** Spring cinematografic — urmarește poziția, fără salturi. */
  const smooth = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 26,
    mass: 0.55,
    restDelta: 0.0001,
    restSpeed: 0.0001,
  });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const markReady = () => {
      if (video.readyState >= 2) setVideoReady(true);
    };

    video.setAttribute("playsinline", "true");
    video.setAttribute("webkit-playsinline", "true");
    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";
    video.defaultPlaybackRate = 1;

    const kick = video.play();
    if (kick) {
      kick
        .then(() => {
          video.pause();
          markReady();
        })
        .catch(() => markReady());
    }

    const unlockRewind = () => {
      rewindLock.current = false;
    };
    video.addEventListener("seeked", unlockRewind);
    video.addEventListener("loadeddata", markReady);
    video.addEventListener("canplay", markReady);
    return () => {
      video.removeEventListener("seeked", unlockRewind);
      video.removeEventListener("loadeddata", markReady);
      video.removeEventListener("canplay", markReady);
    };
  }, []);

  useMotionValueEvent(smooth, "change", (v) => {
    setProgressPct(Math.round(v * 100));
    const span = ORBITAL_180.scrubTo - ORBITAL_180.scrubFrom;
    targetScrub.current = Math.min(
      1,
      Math.max(0, (v - ORBITAL_180.scrubFrom) / span),
    );
  });

  /**
   * Sync tip filmare: pe scroll înainte lăsăm decoder-ul să ruleze frame-uri
   * (play + playbackRate), nu seek — deci nu se mai „framează”.
   * Seek doar când dai înapoi (inevitabil).
   */
  useEffect(() => {
    let alive = true;
    let raf = 0;

    const tick = () => {
      if (!alive) return;
      const video = videoRef.current;

      if (
        video &&
        videoReady &&
        Number.isFinite(video.duration) &&
        video.duration > 0.2
      ) {
        const end = Math.max(0.05, video.duration - 0.05);
        const want = targetScrub.current * end;
        const cur = video.currentTime;
        const diff = want - cur;

        // În afara actului orbital — pauză liniștită
        if (targetScrub.current <= 0.001) {
          if (!video.paused) video.pause();
          video.playbackRate = 1;
        } else if (diff > 0.045 && !rewindLock.current) {
          // Înapoi față de target: redăm înainte ca pe film
          const rate = Math.min(2.2, Math.max(0.55, 0.7 + diff * 1.8));
          video.playbackRate = rate;
          if (video.paused) {
            const p = video.play();
            if (p) p.catch(() => {});
          }
          // Dacă am trecut ușor peste, frânăm
          if (cur > want + 0.03 && !video.paused) {
            video.pause();
          }
        } else if (diff < -0.18 && !rewindLock.current) {
          // Scroll înapoi — un singur seek rar (nu la fiecare frame)
          rewindLock.current = true;
          video.pause();
          video.playbackRate = 1;
          try {
            video.currentTime = Math.max(0, want);
          } catch {
            rewindLock.current = false;
          }
          window.clearTimeout(rewindTimeout.current);
          rewindTimeout.current = window.setTimeout(() => {
            rewindLock.current = false;
          }, 220);
        } else if (Math.abs(diff) <= 0.045) {
          // Pe cadru — pauză, fără seek (păstrează frame-ul curent din film)
          if (!video.paused) video.pause();
          video.playbackRate = 1;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.clearTimeout(rewindTimeout.current);
    };
  }, [videoReady]);

  /* ── Act 1 · Door 0% → 22% ─────────────────────────────── */
  const doorRotate = useTransform(smooth, [0, 0.18], [0, -95]);
  const doorScale = useTransform(smooth, (v) => {
    const max = compactRef.current ? 3.4 : 5.2;
    if (v <= 0.08) return 1;
    if (v >= 0.22) return max;
    return 1 + ((v - 0.08) / 0.14) * (max - 1);
  });
  const doorOpacity = useTransform(smooth, [0.12, 0.22], [1, 0]);
  const doorCopyOpacity = useTransform(smooth, [0, 0.1], [1, 0]);
  const doorPe = usePointerWhenVisible(doorOpacity, 0.05);

  /* ── Act 2 · Orbital — rămâne vizibil până predă către macro ── */
  const orbitalOpacity = useTransform(
    smooth,
    [0.12, 0.18, 0.66, 0.78],
    [0, 1, 1, 0],
  );
  /** Cameră orbitală cu ease sinusoidal — mișcare de film, nu liniară „robotică”. */
  const orbitalRotateY = useTransform(smooth, (v) => {
    const amp = compactRef.current ? 14 : 22;
    const from = ORBITAL_180.scrubFrom;
    const to = ORBITAL_180.scrubTo;
    if (v <= from) return -amp;
    if (v >= to) return amp;
    const t = (v - from) / (to - from);
    const eased = 0.5 - 0.5 * Math.cos(Math.PI * t);
    return -amp + eased * (amp * 2);
  });
  const orbitalX = useTransform(smooth, (v) => {
    const amp = compactRef.current ? 8 : 14;
    const from = ORBITAL_180.scrubFrom;
    const to = ORBITAL_180.scrubTo;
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
    return Math.sin(t * Math.PI) * (compactRef.current ? -6 : -10);
  });
  const orbitalTitleOpacity = useTransform(
    smooth,
    [0.18, 0.24, 0.5, 0.58],
    [0, 1, 1, 0],
  );

  /* ── Act 3 · Dive moderat (pe mobil nu zoom-uim în negru) ── */
  const diveScale = useTransform(smooth, (v) => {
    const max = compactRef.current ? 2.1 : 3.1;
    if (v <= 0.5) return 1;
    if (v >= 0.7) return max;
    return 1 + ((v - 0.5) / 0.2) * (max - 1);
  });

  /* ── Act 4 · Macro — overlap clar cu modelul ───────────── */
  const macroOpacity = useTransform(smooth, [0.58, 0.7], [0, 1]);
  const macroScale = useTransform(smooth, [0.6, 0.78], [0.94, 1]);
  const hotspot1 = useTransform(smooth, [0.72, 0.78], [0, 1]);
  const hotspot2 = useTransform(smooth, [0.78, 0.84], [0, 1]);
  const hotspot3 = useTransform(smooth, [0.84, 0.9], [0, 1]);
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
      className="relative z-0 h-[min(460vh,5200px)] w-full bg-[#0D0B0A] max-md:h-[380vh]"
      aria-label="Infinite Scroll Journey Color & Balayage"
    >
      <div className="sticky top-0 left-0 h-[100dvh] w-full overflow-hidden bg-[#0D0B0A]">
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
          <div className="relative h-[min(72dvh,34rem)] w-[min(92vw,22rem)] max-md:h-[min(68dvh,30rem)]">
            <MacroHairStrand className="h-full w-full" />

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
                className={`absolute max-w-[10.5rem] sm:max-w-[14rem] ${
                  h.x.startsWith("6")
                    ? "right-[1%] text-right"
                    : "left-[1%] text-left"
                }`}
                style={{
                  top: h.y,
                  opacity: hotspotOpacities[i],
                  y: hotspotYs[i],
                  ...gpu,
                }}
              >
                <p className="text-[0.5rem] uppercase tracking-[0.22em] text-[#D4AF37] sm:text-[0.55rem] sm:tracking-[0.28em]">
                  {h.id} ·{" "}
                  <span className="text-[#F5EFE6]/90">{h.title}</span>
                </p>
                <p className="mt-1.5 text-[0.65rem] leading-relaxed text-[#F5EFE6]/65 sm:mt-2 sm:text-xs">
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

        {/* ═══ ACT 2+3 · Orbital + dive ═══ */}
        <motion.div
          className="absolute inset-0 z-[18] flex items-center justify-center [perspective:1200px]"
          style={{
            opacity: orbitalOpacity,
            pointerEvents: "none",
            ...gpu,
          }}
        >
          <motion.div
            className="relative h-[min(72dvh,36rem)] w-[min(90vw,24rem)] overflow-hidden bg-[#1a1512] [transform-style:preserve-3d] max-md:h-[min(68dvh,32rem)]"
            style={{
              rotateY: orbitalRotateY,
              x: orbitalX,
              y: orbitalY,
              scale: diveScale,
              transformOrigin: "50% 38%",
              ...gpu,
            }}
          >
            {/* Fallback stil — rămâne vizibil dacă video-ul eșuează pe iOS */}
            <img
              src={ORBITAL_180.fallback}
              alt=""
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <video
              ref={videoRef}
              src={ORBITAL_180.src}
              poster={ORBITAL_180.poster}
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              controls={false}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                videoReady ? "opacity-100" : "opacity-0"
              }`}
              aria-label="Orbită 180° pe model balayage"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(13,11,10,0.1) 0%, transparent 32%, transparent 72%, rgba(13,11,10,0.4) 100%)",
              }}
            />
          </motion.div>

          <motion.p
            className="pointer-events-none absolute left-4 top-[calc(5.5rem+env(safe-area-inset-top))] max-w-[12rem] text-[0.52rem] uppercase tracking-[0.24em] text-[#D4AF37]/90 sm:left-8 sm:max-w-[14rem] sm:text-[0.6rem] sm:tracking-[0.28em]"
            style={{ opacity: orbitalTitleOpacity, ...gpu }}
          >
            Dimensiune 180° · Tehnica Color &amp; Balayage
          </motion.p>
        </motion.div>

        {/* ═══ ACT 1 · Door ═══ */}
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
              className="h-full origin-left bg-[#D4AF37]"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
