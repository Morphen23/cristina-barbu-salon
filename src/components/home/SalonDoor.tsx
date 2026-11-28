"use client";

import type { MotionValue } from "framer-motion";
import { motion } from "framer-motion";

type SalonDoorProps = {
  leafRotateY?: MotionValue<number>;
};

/** Ușă vectorială: cadru fix + canat opac 3D (fără raster). */
export default function SalonDoor({ leafRotateY }: SalonDoorProps) {
  const doorSize =
    "relative h-[min(72vh,34rem)] w-[min(88vw,22rem)] sm:w-[min(70vw,26rem)] md:w-[28rem]";

  return (
    <div className={doorSize}>
      <svg
        viewBox="0 0 320 520"
        className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_40px_80px_rgba(0,0,0,0.55)]"
        aria-hidden
      >
        <defs>
          <linearGradient id="doorGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8D4B0" />
            <stop offset="45%" stopColor="#C8A97E" />
            <stop offset="100%" stopColor="#9A7A52" />
          </linearGradient>
          <clipPath id="doorArchClip">
            <path d="M24 120 Q160 10 296 120 L296 500 L24 500 Z" />
          </clipPath>
        </defs>
        {/* Cadrul arhitectural — rămâne fix la zoom */}
        <path
          d="M8 112 Q160 0 312 112 L312 508 L8 508 Z"
          fill="none"
          stroke="url(#doorGold)"
          strokeWidth="3"
        />
        <path
          d="M20 118 Q160 18 300 118 L300 496 L20 496 Z"
          fill="#0D0B0A"
          stroke="url(#doorGold)"
          strokeWidth="1.5"
        />
        {/* Gol golit — nu desenăm lumina aici; interiorul vine din mască */}
        <path
          d="M24 120 Q160 10 296 120 L296 500 L24 500 Z"
          fill="#0D0B0A"
          opacity="0.85"
        />
      </svg>

      {/* Canat opac — rotație 3D */}
      <motion.div
        className="absolute inset-0 [transform-style:preserve-3d]"
        style={{
          rotateY: leafRotateY ?? 0,
          transformOrigin: "left center",
          willChange: "transform",
        }}
      >
        <svg
          viewBox="0 0 320 520"
          className="h-full w-full"
          aria-hidden
        >
          <defs>
            <linearGradient id="doorGoldLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E8D4B0" />
              <stop offset="45%" stopColor="#C8A97E" />
              <stop offset="100%" stopColor="#9A7A52" />
            </linearGradient>
            <linearGradient id="doorWoodLeaf" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2A221C" />
              <stop offset="100%" stopColor="#14110F" />
            </linearGradient>
            <clipPath id="doorArchClipLeaf">
              <path d="M24 120 Q160 10 296 120 L296 500 L24 500 Z" />
            </clipPath>
          </defs>
          <g clipPath="url(#doorArchClipLeaf)">
            <rect x="24" y="118" width="272" height="378" fill="url(#doorWoodLeaf)" />
            <path
              d="M48 150 L48 468 M160 150 L160 468 M272 150 L272 468"
              stroke="url(#doorGoldLeaf)"
              strokeWidth="0.75"
              opacity="0.35"
            />
            <ellipse
              cx="248"
              cy="310"
              rx="10"
              ry="16"
              fill="url(#doorGoldLeaf)"
              opacity="0.9"
            />
            <path
              d="M70 170 Q160 130 250 170"
              fill="none"
              stroke="url(#doorGoldLeaf)"
              strokeWidth="1.2"
              opacity="0.55"
            />
            <text
              x="160"
              y="208"
              textAnchor="middle"
              fill="#C8A97E"
              fontSize="9"
              fontFamily="Georgia, serif"
              letterSpacing="3.5"
              opacity="0.75"
            >
              {"COLOR &"}
            </text>
            <text
              x="160"
              y="226"
              textAnchor="middle"
              fill="#C8A97E"
              fontSize="9"
              fontFamily="Georgia, serif"
              letterSpacing="2.5"
              opacity="0.75"
            >
              BALAYAGE
            </text>
          </g>
        </svg>
      </motion.div>
    </div>
  );
}