"use client";

import {
  motion,
  useMotionValueEvent,
  type MotionValue,
} from "framer-motion";
import { useEffect, useState } from "react";
import {
  ORBITAL_FRAME_COUNT,
  ORBITAL_FRAME_PATHS,
  orbitalFrameSrc,
} from "@/lib/orbital-frames";

type OrbitalFrameSequenceProps = {
  /** 0 → 1 pe durata actului orbital */
  progress: MotionValue<number>;
  className?: string;
};

/**
 * Multe poze lipite în secvență: scroll down / up trece înainte / înapoi
 * prin cadre, cu blend între două frame-uri vecine (pare clip natural).
 */
export default function OrbitalFrameSequence({
  progress,
  className = "",
}: OrbitalFrameSequenceProps) {
  const [aIndex, setAIndex] = useState(0);
  const [bIndex, setBIndex] = useState(1);
  const [blend, setBlend] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let loaded = 0;
    const total = ORBITAL_FRAME_PATHS.length;

    ORBITAL_FRAME_PATHS.forEach((src) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = img.onerror = () => {
        loaded += 1;
        if (!cancelled && loaded >= total) setReady(true);
      };
      img.src = src;
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useMotionValueEvent(progress, "change", (p) => {
    const t = Math.min(1, Math.max(0, p)) * (ORBITAL_FRAME_COUNT - 1);
    const i0 = Math.floor(t);
    const i1 = Math.min(ORBITAL_FRAME_COUNT - 1, i0 + 1);
    setAIndex(i0);
    setBIndex(i1);
    setBlend(t - i0);
  });

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#1a1512] ${className}`}>
      {/* Cadru A */}
      <img
        src={orbitalFrameSrc(aIndex)}
        alt=""
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
        style={{
          opacity: ready ? 1 - blend : 1,
          willChange: "opacity",
        }}
      />
      {/* Cadru B — lipit/suprapus pentru trecere naturală */}
      <img
        src={orbitalFrameSrc(bIndex)}
        alt=""
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
        style={{
          opacity: ready ? blend : 0,
          willChange: "opacity",
        }}
      />
      <motion.div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "linear-gradient(180deg, rgba(13,11,10,0.1) 0%, transparent 32%, transparent 72%, rgba(13,11,10,0.4) 100%)",
        }}
      />
    </div>
  );
}
