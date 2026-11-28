"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type BeforeAfterSliderProps = {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
  alt?: string;
  className?: string;
};

/** Comparator luminos before/after — pattern Image Comparison (21st / ibelick). */
export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel = "Înainte",
  afterLabel = "După",
  alt = "Comparație înainte și după",
  className = "",
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(52);
  const [width, setWidth] = useState(0);
  const dragging = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const sync = () => setWidth(el.offsetWidth);
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(96, Math.max(4, next)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    updateFromClientX(e.clientX);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    dragging.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative aspect-[4/5] w-full touch-none select-none overflow-hidden bg-[#1a1512] ${className}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      role="slider"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      aria-label="Glisează pentru comparație înainte și după"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") setPosition((p) => Math.max(4, p - 3));
        if (e.key === "ArrowRight") setPosition((p) => Math.min(96, p + 3));
      }}
    >
      <img
        src={afterSrc}
        alt=""
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <span className="pointer-events-none absolute right-3 top-3 z-20 border border-[#D4AF37]/50 bg-[#120F0D]/55 px-2.5 py-1 text-[0.55rem] uppercase tracking-[0.2em] text-[#D4AF37] backdrop-blur-sm">
        {afterLabel}
      </span>

      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${position}%` }}
      >
        <img
          src={beforeSrc}
          alt=""
          draggable={false}
          className="absolute inset-y-0 left-0 h-full max-w-none object-cover"
          style={{ width: width ? `${width}px` : "100%" }}
        />
        <span className="pointer-events-none absolute left-3 top-3 z-20 border border-white/25 bg-[#120F0D]/55 px-2.5 py-1 text-[0.55rem] uppercase tracking-[0.2em] text-white/80 backdrop-blur-sm">
          {beforeLabel}
        </span>
      </div>

      <div
        className="absolute inset-y-0 z-30 w-px bg-[#D4AF37]"
        style={{
          left: `${position}%`,
          boxShadow: "0 0 18px rgba(212,175,55,0.55)",
        }}
        aria-hidden
      >
        <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4AF37] bg-[#120F0D] shadow-[0_0_24px_rgba(212,175,55,0.45)]">
          <span className="text-[0.65rem] tracking-tight text-[#D4AF37]">⟷</span>
        </div>
      </div>

      <span className="sr-only">{alt}</span>
    </div>
  );
}
