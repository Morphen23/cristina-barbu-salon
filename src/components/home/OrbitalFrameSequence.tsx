"use client";

import { useMotionValueEvent, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  ORBITAL_FRAME_COUNT,
  orbitalFrameSrc,
} from "@/lib/orbital-frames";

type OrbitalFrameSequenceProps = {
  progress: MotionValue<number>;
  className?: string;
};

/**
 * Canvas + cadre preîncărcate.
 * Pe mobil: pas 3 (≈50 cadre), oversample 1.25×, rAF idle.
 */
export default function OrbitalFrameSequence({
  progress,
  className = "",
}: OrbitalFrameSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>([]);
  const frameCountRef = useRef(ORBITAL_FRAME_COUNT);
  const targetRef = useRef(0);
  const displayRef = useRef(0);
  const readyRef = useRef(false);
  const rafRef = useRef(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const coarse =
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
    const stride = coarse ? 3 : 1;
    const indices: number[] = [];
    for (let i = 0; i < ORBITAL_FRAME_COUNT; i += stride) indices.push(i);
    if (indices[indices.length - 1] !== ORBITAL_FRAME_COUNT - 1) {
      indices.push(ORBITAL_FRAME_COUNT - 1);
    }

    const frames: (HTMLImageElement | null)[] = new Array(indices.length).fill(
      null,
    );
    framesRef.current = frames;
    frameCountRef.current = indices.length;
    let loaded = 0;
    const total = indices.length;
    /** Pe mobil: afișează canvas după ~40% din cadre (start mai rapid). */
    const readyAt = coarse ? Math.max(8, Math.ceil(total * 0.4)) : total;

    indices.forEach((srcIndex, i) => {
      const img = new Image();
      img.decoding = "async";
      const mark = () => {
        frames[i] = img;
        loaded += 1;
        if (!cancelled && loaded >= readyAt && !readyRef.current) {
          readyRef.current = true;
          setReady(true);
        }
      };
      img.onload = mark;
      img.onerror = () => {
        loaded += 1;
        if (!cancelled && loaded >= readyAt && !readyRef.current) {
          readyRef.current = true;
          setReady(true);
        }
      };
      img.src = orbitalFrameSrc(srcIndex);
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
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const draw = (norm: number) => {
      const frames = framesRef.current;
      const max = Math.max(1, frameCountRef.current - 1);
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

      paint(a, 1);
      if (i1 !== i0) paint(b, blend);
      ctx.globalAlpha = 1;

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
      const coarse = window.matchMedia("(max-width: 768px)").matches;
      /** Mobil: 1.25× (dive ≤1.5); desktop: 2× (dive ≤1.95) */
      const dpr = Math.min(window.devicePixelRatio || 1, coarse ? 1.25 : 2);
      const oversample = coarse ? 1.25 : 2;
      const rect = parent.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width * dpr * oversample));
      const h = Math.max(1, Math.floor(rect.height * dpr * oversample));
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
      const moving = Math.abs(delta) > 0.00045;

      if (moving) {
        const step =
          Math.sign(delta) *
          Math.min(Math.abs(delta), Math.max(0.004, Math.abs(delta) * 0.28));
        displayRef.current = cur + step;
        if (readyRef.current) draw(displayRef.current);
        rafRef.current = requestAnimationFrame(tick);
      } else {
        displayRef.current = target;
        rafRef.current = 0;
      }
    };

    const wake = () => {
      if (!alive || rafRef.current) return;
      rafRef.current = requestAnimationFrame(tick);
    };

    const unsub = progress.on("change", wake);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      alive = false;
      unsub();
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
      ro.disconnect();
    };
  }, [progress]);

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#1a1512] ${className}`}
    >
      {!ready && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={orbitalFrameSrc(0)}
          alt=""
          draggable={false}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
        style={{ opacity: ready ? 1 : 0 }}
        aria-label="Orbită 360° — secvență foto"
      />
    </div>
  );
}
