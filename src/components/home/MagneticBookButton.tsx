"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  type MotionValue,
} from "framer-motion";
import { useRef, type ReactNode } from "react";

type MagneticBookButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  strength?: number;
};

function useMagnetic(strength = 0.35) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 22, mass: 0.4 });

  function onMove(e: React.PointerEvent) {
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
  const { ref, springX, springY, onMove, onLeave } = useMagnetic(strength);

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ x: springX as MotionValue<number>, y: springY as MotionValue<number> }}
      whileTap={{ scale: 0.97 }}
      className={className}
    >
      {children}
    </motion.button>
  );
}