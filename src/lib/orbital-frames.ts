/** Secvență densă 24fps — scroll scrub (fără video play/reverse). */
export const ORBITAL_FRAME_COUNT = 145;
export const ORBITAL_FRAME_EXT = "webp";

export function orbitalFrameSrc(index: number): string {
  const i = Math.min(
    ORBITAL_FRAME_COUNT,
    Math.max(1, Math.floor(index) + 1),
  );
  return `/images/orbital-frames/frame-${String(i).padStart(3, "0")}.${ORBITAL_FRAME_EXT}`;
}

export const ORBITAL_FRAME_PATHS = Array.from(
  { length: ORBITAL_FRAME_COUNT },
  (_, i) => orbitalFrameSrc(i),
);
