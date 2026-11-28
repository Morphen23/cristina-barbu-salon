/** Fir de păr macro: textură + cuticulă SVG luminoasă (clară la orice rezoluție). */
export default function MacroHairStrand({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`} aria-hidden>
      <svg
        viewBox="0 0 320 640"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="hairCore" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3D2A1A" />
            <stop offset="22%" stopColor="#8B5A2B" />
            <stop offset="48%" stopColor="#D4AF37" />
            <stop offset="62%" stopColor="#F0E0B0" />
            <stop offset="78%" stopColor="#C8963E" />
            <stop offset="100%" stopColor="#5C3A1E" />
          </linearGradient>
          <linearGradient id="hairSheen" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF6D8" stopOpacity="0.55" />
            <stop offset="35%" stopColor="#D4AF37" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#0D0B0A" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="goldLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
            <stop offset="50%" stopColor="#E8D4B0" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Ambient glow behind strand (opacity only — no blur filters) */}
        <ellipse
          cx="160"
          cy="320"
          rx="70"
          ry="280"
          fill="#D4AF37"
          opacity="0.12"
        />
        <ellipse
          cx="160"
          cy="320"
          rx="42"
          ry="240"
          fill="#E8D4B0"
          opacity="0.08"
        />

        {/* Main strand body */}
        <path
          d="M148 24
             C132 90 170 140 152 210
             C134 280 168 330 150 400
             C132 470 166 520 154 580
             C150 605 155 620 158 636
             L172 636
             C176 620 180 605 176 580
             C164 520 198 470 180 400
             C162 330 196 280 178 210
             C160 140 198 90 182 24
             Z"
          fill="url(#hairCore)"
        />

        {/* Cuticle ridges */}
        {Array.from({ length: 18 }).map((_, i) => {
          const y = 48 + i * 32;
          const wobble = Math.sin(i * 0.7) * 6;
          return (
            <path
              key={i}
              d={`M${152 + wobble} ${y} Q160 ${y + 6} ${178 - wobble} ${y + 2}`}
              fill="none"
              stroke="url(#goldLine)"
              strokeWidth="1.1"
              opacity={0.35 + (i % 3) * 0.08}
            />
          );
        })}

        {/* Specular sheen */}
        <path
          d="M162 40
             C158 120 166 200 160 280
             C154 360 164 440 158 520
             C155 560 160 600 162 630"
          fill="none"
          stroke="url(#hairSheen)"
          strokeWidth="7"
          strokeLinecap="round"
          opacity="0.75"
        />

        {/* Fine highlight edge */}
        <path
          d="M170 36 C166 150 174 280 168 420 C164 520 172 580 170 632"
          fill="none"
          stroke="#FFF8E7"
          strokeWidth="1.4"
          opacity="0.55"
        />
      </svg>
    </div>
  );
}
