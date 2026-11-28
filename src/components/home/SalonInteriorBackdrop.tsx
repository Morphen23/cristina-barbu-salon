"use client";

/** Fundal cald din spatele ușii — gradient + particule de lumină (fără imagini raster). */
export default function SalonInteriorBackdrop() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 90% 70% at 50% 42%, rgba(255, 232, 198, 0.95) 0%, rgba(250, 247, 242, 0.88) 38%, rgba(245, 235, 220, 0.75) 62%, #ece3d4 100%),
            linear-gradient(165deg, #faf7f2 0%, #f3e8d8 45%, #e8d9c4 100%)
          `,
        }}
      />
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(circle at 30% 35%, rgba(200, 169, 126, 0.35), transparent 42%), radial-gradient(circle at 72% 58%, rgba(255, 210, 160, 0.28), transparent 38%)",
        }}
      />
      {[
        { top: "18%", left: "22%", size: 6, delay: "0s" },
        { top: "32%", left: "68%", size: 4, delay: "1.2s" },
        { top: "55%", left: "38%", size: 5, delay: "0.6s" },
        { top: "48%", left: "78%", size: 3, delay: "2s" },
        { top: "72%", left: "52%", size: 4, delay: "1.5s" },
      ].map((p, i) => (
        <span
          key={i}
          className="door-light-particle pointer-events-none absolute rounded-full bg-champagne/70 blur-[1px]"
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
}