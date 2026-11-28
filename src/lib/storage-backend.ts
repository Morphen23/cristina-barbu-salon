import { isBlobConfigured } from "./blob-storage";
import { isSupabaseConfigured } from "./supabase-server";

/** Normalize Postgres `date` / ISO strings to YYYY-MM-DD. */
export function normalizeDateKey(value: unknown): string {
  if (value instanceof Date) {
    const y = value.getFullYear();
    const m = String(value.getMonth() + 1).padStart(2, "0");
    const d = String(value.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }
  if (typeof value === "string") return value.slice(0, 10);
  return String(value);
}

export function isSupabaseReady(): boolean {
  const url = process.env.SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  return !!(url && key && /^https?:\/\//i.test(url));
}

export function getActiveStorageBackend(): "supabase" | "blob" | "local" {
  if (isSupabaseReady()) return "supabase";
  if (isBlobConfigured()) return "blob";
  return "local";
}

export function logStorageFallback(scope: string, error: unknown): void {
  let message: string;
  if (error instanceof Error) {
    message = error.message;
  } else if (typeof error === "object" && error !== null) {
    const record = error as Record<string, unknown>;
    message = [record.message, record.code, record.details, record.hint]
      .filter(Boolean)
      .map(String)
      .join(" — ");
    if (!message) message = JSON.stringify(error);
  } else {
    message = String(error);
  }
  console.error(`[storage:${scope}] Supabase failed, using fallback — ${message}`);
}
