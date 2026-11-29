"use client";

import type { MotionValue } from "framer-motion";
import { motion, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

type SalonDoorProps = {
  leafRotateY: MotionValue<number>;
};

/**
 * Oversample: 4× desktop (1120×1960), 2× mobil (560×980) — clar la zoom, mai ușor pe telefon.
 * Fără willChange:transform.
 */
export default function SalonDoor({ leafRotateY }: SalonDoorProps) {
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px), (pointer: coarse)");
    const sync = () => setMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const lightRayOpacity = useTransform(leafRotateY, (deg) => {
    const t = Math.min(1, Math.max(0, Math.abs(deg) / 55));
    return t * 0.85;
  });

  /** 2× pe mobil, 4× pe desktop — același raport vizual la scale 0.25 */
  const W = mobile ? 560 : 1120;
  const H = mobile ? 980 : 1960;
  const inset = mobile ? 52 : 105;
  const titlePx = mobile ? 36 : 88;
  const ruleW = mobile ? 80 : 160;
  const ruleH = mobile ? 1 : 2;
  const gap = mobile ? 10 : 16;
  const rayW = mobile ? 32 : 64;

  return (
    <div
      className="relative [perspective:5600px]"
      style={{
        width: W,
        height: H,
        transformStyle: "preserve-3d",
      }}
    >
      <div
        className="pointer-events-none absolute -inset-[6%] rounded-[40%] md:-inset-[8%]"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 48% 55% at 50% 48%, rgba(200,169,126,0.14) 0%, rgba(200,169,126,0.04) 42%, transparent 68%)",
        }}
      />

      <svg
        viewBox="0 0 320 560"
        className={`pointer-events-none absolute inset-0 h-full w-full ${
          mobile
            ? "drop-shadow-[0_40px_80px_rgba(0,0,0,0.55)]"
            : "drop-shadow-[0_144px_280px_rgba(0,0,0,0.65)]"
        }`}
        aria-hidden
      >
        <defs>
          <linearGradient id="archBrass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8D4B0" />
            <stop offset="48%" stopColor="#C8A97E" />
            <stop offset="100%" stopColor="#8A6B42" />
          </linearGradient>
          <linearGradient id="archEspresso" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1E1915" />
            <stop offset="100%" stopColor="#161210" />
          </linearGradient>
        </defs>

        <rect
          x="6"
          y="6"
          width="308"
          height="548"
          rx="2"
          fill="url(#archEspresso)"
          stroke="url(#archBrass)"
          strokeWidth="1.25"
        />
        <rect
          x="16"
          y="16"
          width="288"
          height="528"
          fill="#14100D"
          stroke="url(#archBrass)"
          strokeWidth="0.7"
          opacity="0.95"
        />
        <rect
          x="24"
          y="24"
          width="272"
          height="512"
          fill="#0F0C0A"
          stroke="url(#archBrass)"
          strokeWidth="1.5"
        />
        <rect
          x="30"
          y="30"
          width="260"
          height="500"
          fill="none"
          stroke="#C8A97E"
          strokeWidth="0.4"
          opacity="0.35"
        />
      </svg>

      <motion.div
        className="absolute [transform-style:preserve-3d]"
        style={{
          inset,
          rotateY: leafRotateY,
          transformOrigin: "left center",
        }}
      >
        <svg viewBox="0 0 260 500" className="h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="leafVelvet" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1A1512" />
              <stop offset="55%" stopColor="#12100E" />
              <stop offset="100%" stopColor="#0C0A09" />
            </linearGradient>
            <linearGradient id="leafBrass" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F0E0C0" />
              <stop offset="40%" stopColor="#C8A97E" />
              <stop offset="100%" stopColor="#8A6B42" />
            </linearGradient>
            <linearGradient id="bevelLight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3A322C" />
              <stop offset="100%" stopColor="#0A0908" />
            </linearGradient>
          </defs>

          <rect width="260" height="500" fill="url(#leafVelvet)" />
          <rect
            x="1"
            y="1"
            width="258"
            height="498"
            fill="none"
            stroke="url(#leafBrass)"
            strokeWidth="1.1"
            opacity="0.55"
          />

          <g>
            <rect
              x="22"
              y="28"
              width="216"
              height="200"
              fill="url(#bevelLight)"
              stroke="#2A2420"
              strokeWidth="1"
            />
            <rect
              x="28"
              y="34"
              width="204"
              height="188"
              fill="#0E0C0B"
              stroke="#C8A97E"
              strokeWidth="0.55"
              opacity="0.9"
            />
            <path
              d="M28 34 H232 V42 H36 V222 H28 Z"
              fill="#3D342E"
              opacity="0.55"
            />
            <path
              d="M232 34 V222 H224 V42 H28 V34 Z"
              fill="#050403"
              opacity="0.65"
            />
            <rect
              x="36"
              y="42"
              width="188"
              height="172"
              fill="#100E0C"
              stroke="#1F1A16"
              strokeWidth="0.8"
            />
          </g>

          <g>
            <rect
              x="22"
              y="252"
              width="216"
              height="220"
              fill="url(#bevelLight)"
              stroke="#2A2420"
              strokeWidth="1"
            />
            <rect
              x="28"
              y="258"
              width="204"
              height="208"
              fill="#0E0C0B"
              stroke="#C8A97E"
              strokeWidth="0.55"
              opacity="0.9"
            />
            <path
              d="M28 258 H232 V266 H36 V466 H28 Z"
              fill="#3D342E"
              opacity="0.55"
            />
            <path
              d="M232 258 V466 H224 V266 H28 V258 Z"
              fill="#050403"
              opacity="0.65"
            />
            <rect
              x="36"
              y="266"
              width="188"
              height="192"
              fill="#100E0C"
              stroke="#1F1A16"
              strokeWidth="0.8"
            />
            <path
              d="M130 320 L158 360 L130 400 L102 360 Z"
              fill="none"
              stroke="url(#leafBrass)"
              strokeWidth="0.9"
              opacity="0.45"
            />
            <path
              d="M130 340 L142 360 L130 380 L118 360 Z"
              fill="url(#leafBrass)"
              opacity="0.25"
            />
          </g>

          {[72, 250, 428].map((cy) => (
            <g key={cy}>
              <rect
                x="0"
                y={cy - 14}
                width="10"
                height="28"
                rx="4"
                fill="url(#leafBrass)"
              />
              <rect
                x="1.5"
                y={cy - 11}
                width="7"
                height="22"
                rx="3"
                fill="#A88858"
                opacity="0.55"
              />
              <circle cx="5" cy={cy} r="1.6" fill="#F0E0C0" opacity="0.8" />
            </g>
          ))}

          <g>
            <circle
              cx="214"
              cy="250"
              r="14"
              fill="url(#leafBrass)"
              stroke="#8A6B42"
              strokeWidth="0.8"
            />
            <circle cx="214" cy="250" r="9" fill="#1A1512" opacity="0.35" />
            <circle
              cx="214"
              cy="250"
              r="5.5"
              fill="none"
              stroke="#E8D4B0"
              strokeWidth="0.7"
              opacity="0.7"
            />
            <rect
              x="214"
              y="244"
              width="32"
              height="12"
              rx="6"
              fill="url(#leafBrass)"
            />
            <rect
              x="218"
              y="246.5"
              width="24"
              height="7"
              rx="3.5"
              fill="#E8D4B0"
              opacity="0.35"
            />
          </g>

          <rect
            x="256"
            y="0"
            width="4"
            height="500"
            fill="#C8A97E"
            opacity="0.22"
          />
        </svg>

        <div
          className="pointer-events-none absolute inset-x-[14%] top-[8.5%] z-[2] flex h-[34%] min-h-0 items-center justify-center px-6 md:px-10"
          aria-hidden
        >
          <div
            className="flex max-w-full flex-col items-center"
            style={{ gap }}
          >
            <span
              className="mx-auto bg-[#C8A97E]/45"
              style={{ width: ruleW, height: ruleH }}
            />
            <p
              className="whitespace-nowrap text-center font-normal leading-none tracking-[0.02em] text-[#D4B483]"
              style={{
                fontFamily: "var(--font-couture)",
                fontSize: titlePx,
                WebkitFontSmoothing: "antialiased",
                textRendering: "geometricPrecision",
              }}
            >
              Color <span className="italic text-[#E2C699]">&amp;</span>{" "}
              Balayage
            </p>
            <span
              className="mx-auto bg-[#C8A97E]/45"
              style={{ width: ruleW, height: ruleH }}
            />
          </div>
        </div>

        <motion.div
          className="pointer-events-none absolute inset-y-0 -right-2 md:-right-3"
          aria-hidden
          style={{
            width: rayW,
            opacity: lightRayOpacity,
            background:
              "linear-gradient(90deg, transparent 0%, rgba(232,212,176,0.15) 35%, rgba(200,169,126,0.55) 70%, rgba(255,236,200,0.75) 100%)",
            willChange: "opacity",
          }}
        />
      </motion.div>
    </div>
  );
}
