"use client";

import { useMotionValueEvent, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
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
 * Canvas + 145 cadre preîncărcate.
 * Progress-ul e lerp-uit în rAF ca să treacă prin cadre intermediare
 * (nu sare), cu blend între două cadre vecine — aspect de film, nu slideshow.
 */
export default function OrbitalFrameSequence({
  progress,
  className = "",
}: OrbitalFrameSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>([]);
  const targetRef = useRef(0);
  const displayRef = useRef(0);
  const readyRef = useRef(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const frames: (HTMLImageElement | null)[] = new Array(
      ORBITAL_FRAME_COUNT,
    ).fill(null);
    framesRef.current = frames;
    let loaded = 0;

    ORBITAL_FRAME_PATHS.forEach((src, i) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        frames[i] = img;
        loaded += 1;
        if (!cancelled && loaded >= ORBITAL_FRAME_COUNT) {
          readyRef.current = true;
          setReady(true);
        }
      };
      img.onerror = () => {
        loaded += 1;
        if (!cancelled && loaded >= ORBITAL_FRAME_COUNT) {
          readyRef.current = true;
          setReady(true);
        }
      };
      img.src = src;
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useMotionValueEvent(progress, "change", (p) => {
    targetRef.current = Math.min(1, Math.max(0, p));
  });

  useEffect(() => {
    let alive = true;
    let raf = 0;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const draw = (norm: number) => {
      const frames = framesRef.current;
      const max = ORBITAL_FRAME_COUNT - 1;
      const t = norm * max;
      const i0 = Math.floor(t);
      const i1 = Math.min(max, i0 + 1);
      const blend = t - i0;
      const a = frames[i0];
      const b = frames[i1];

      const w = canvas.width;
      const h = canvas.height;
      if (w < 2 || h < 2) return;

      ctx.fillStyle = "#1a1512";
      ctx.fillRect(0, 0, w, h);

      const paint = (img: HTMLImageElement | null, alpha: number) => {
        if (!img || !img.complete || img.naturalWidth < 1 || alpha <= 0.001)
          return;
        const iw = img.naturalWidth;
        const ih = img.naturalHeight;
        const scale = Math.max(w / iw, h / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        const dx = (w - dw) / 2;
        const dy = (h - dh) / 2;
        ctx.globalAlpha = alpha;
        ctx.drawImage(img, dx, dy, dw, dh);
      };

      // Cadru curent + următorul, blend — trece fluid, fără „slideshow”
      paint(a, 1);
      if (i1 !== i0) paint(b, blend);
      ctx.globalAlpha = 1;

      // Vignette ușoară (fără blur pe scroll)
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "rgba(13,11,10,0.18)");
      g.addColorStop(0.28, "rgba(13,11,10,0)");
      g.addColorStop(0.72, "rgba(13,11,10,0)");
      g.addColorStop(1, "rgba(13,11,10,0.45)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = parent.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      draw(displayRef.current);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const tick = () => {
      if (!alive) return;

      const target = targetRef.current;
      const cur = displayRef.current;
      const delta = target - cur;

      // Catch-up proporțional: trece prin cadre intermediare, nu sare
      // Factor mai mare = urmărește scroll-ul; tot lerp → fără salturi
      const step = Math.sign(delta) * Math.min(Math.abs(delta), Math.max(0.004, Math.abs(delta) * 0.28));
      displayRef.current = cur + step;

      if (readyRef.current || Math.abs(delta) > 0.0005) {
        draw(displayRef.current);
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#1a1512] ${className}`}>
      {/* Poster până se încarcă secvența */}
      {!ready && (
        <img
          src={orbitalFrameSrc(0)}
          alt=""
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
        style={{ opacity: ready ? 1 : 0 }}
        aria-label="Orbită 180° — secvență foto"
      />
    </div>
  );
}
