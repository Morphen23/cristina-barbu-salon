"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

type MagneticBookButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  strength?: number;
};

function useCanMagnet() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setOk(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return ok;
}

function useMagnetic(strength = 0.35, enabled = true) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 22, mass: 0.4 });

  function onMove(e: React.PointerEvent) {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * strength);
    y.set((e.clientY - cy) * strength);
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return { ref, springX, springY, onMove, onLeave };
}

export default function MagneticBookButton({
  children,
  onClick,
  className = "",
  strength = 0.35,
}: MagneticBookButtonProps) {
  const magnet = useCanMagnet();
  const { ref, springX, springY, onMove, onLeave } = useMagnetic(
    strength,
    magnet,
  );

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      onPointerMove={magnet ? onMove : undefined}
      onPointerLeave={magnet ? onLeave : undefined}
      style={
        magnet
          ? {
              x: springX as MotionValue<number>,
              y: springY as MotionValue<number>,
            }
          : undefined
      }
      whileTap={{ scale: 0.97 }}
      className={`touch-manipulation ${className}`}
    >
      {children}
    </motion.button>
  );
}
