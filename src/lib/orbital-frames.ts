/** Secvență densă de cadre — extrase din orbital-180 (scroll scrub, fără video). */
export const ORBITAL_FRAME_COUNT = 73;

export function orbitalFrameSrc(index: number): string {
  const i = Math.min(
    ORBITAL_FRAME_COUNT,
    Math.max(1, Math.round(index) + 1),
  );
  return `/images/orbital-frames/frame-${String(i).padStart(3, "0")}.jpg`;
}

export const ORBITAL_FRAME_PATHS = Array.from(
  { length: ORBITAL_FRAME_COUNT },
  (_, i) => orbitalFrameSrc(i),
);
