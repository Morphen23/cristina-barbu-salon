"use client";

/** Ușă arhitecturală vectorială — scalabilă, fără raster. */
export default function SalonDoor() {
  return (
    <div className="relative h-[min(72vh,34rem)] w-[min(88vw,22rem)] sm:w-[min(70vw,26rem)] md:w-[28rem]">
      <svg
        viewBox="0 0 320 520"
        className="h-full w-full drop-shadow-[0_40px_80px_rgba(0,0,0,0.55)]"
        aria-hidden
      >
        <defs>
          <linearGradient id="doorGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8D4B0" />
            <stop offset="45%" stopColor="#C8A97E" />
            <stop offset="100%" stopColor="#9A7A52" />
          </linearGradient>
          <linearGradient id="doorWood" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2A221C" />
            <stop offset="100%" stopColor="#14110F" />
          </linearGradient>
          <radialGradient id="doorWarmth" cx="65%" cy="50%" r="55%">
            <stop offset="0%" stopColor="rgba(255, 214, 170, 0.9)" />
            <stop offset="55%" stopColor="rgba(255, 180, 120, 0.35)" />
            <stop offset="100%" stopColor="rgba(20, 17, 15, 0)" />
          </radialGradient>
          <clipPath id="doorArchClip">
            <path d="M24 120 Q160 10 296 120 L296 500 L24 500 Z" />
          </clipPath>
        </defs>

        {/* Cadrul arhitectural */}
        <path
          d="M8 112 Q160 0 312 112 L312 508 L8 508 Z"
          fill="none"
          stroke="url(#doorGold)"
          strokeWidth="3"
        />
        <path
          d="M20 118 Q160 18 300 118 L300 496 L20 496 Z"
          fill="#0E0C0A"
          stroke="url(#doorGold)"
          strokeWidth="1.5"
          opacity="0.95"
        />

        {/* Lumina caldă din interior (vizibilă când ușa se deschide) */}
        <rect
          x="24"
          y="118"
          width="272"
          height="378"
          fill="url(#doorWarmth)"
          clipPath="url(#doorArchClip)"
          opacity="0.85"
        />

        {/* Panoul ușii */}
        <g clipPath="url(#doorArchClip)">
          <rect x="24" y="118" width="272" height="378" fill="url(#doorWood)" />
          <path
            d="M48 150 L48 468 M160 150 L160 468 M272 150 L272 468"
            stroke="url(#doorGold)"
            strokeWidth="0.75"
            opacity="0.35"
          />
          <ellipse
            cx="248"
            cy="310"
            rx="10"
            ry="16"
            fill="url(#doorGold)"
            opacity="0.9"
          />
          <path
            d="M70 170 Q160 130 250 170"
            fill="none"
            stroke="url(#doorGold)"
            strokeWidth="1.2"
            opacity="0.55"
          />
          <text
            x="160"
            y="220"
            textAnchor="middle"
            fill="#C8A97E"
            fontSize="11"
            fontFamily="Georgia, serif"
            letterSpacing="4"
            opacity="0.7"
          >
            STRW
          </text>
        </g>
      </svg>
    </div>
  );
}