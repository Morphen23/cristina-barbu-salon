/** Progresul scroll al portalului homepage — consumat de Header. */
type Listener = (value: number) => void;

let portalProgress = 1; // default 1 = header vizibil pe pagini non-home până se montează journey
const listeners = new Set<Listener>();

export function setPortalProgress(value: number) {
  portalProgress = value;
  listeners.forEach((listener) => listener(value));
}

/** La montarea journey-ului pe home: pornește de la 0 (header ascuns). */
export function resetPortalProgressForHome() {
  setPortalProgress(0);
}

/** La demontare home: header din nou vizibil pe alte rute. */
export function clearPortalProgress() {
  setPortalProgress(1);
}

export function getPortalProgress() {
  return portalProgress;
}

export function subscribePortalProgress(listener: Listener) {
  listeners.add(listener);
  listener(portalProgress);
  return () => {
    listeners.delete(listener);
  };
}
