import { formatDuration } from "@/lib/balayage";
import { getServiceVisual } from "@/lib/booking-ui";
import type { Service } from "@/lib/config";

type ServicePreviewProps = {
  service?: Service;
  stylistName?: string;
  durationMinutes?: number | null;
  compact?: boolean;
};

export default function ServicePreview({
  service,
  stylistName,
  durationMinutes,
  compact = false,
}: ServicePreviewProps) {
  if (!service) return null;

  const visual = getServiceVisual(service.id);

  return (
    <aside
      className={`glass-card w-full min-w-0 ${
        compact ? "" : "lg:sticky lg:top-28"
      }`}
    >
      <div className={`space-y-2 ${compact ? "p-3 sm:p-4" : "p-4 sm:p-6"}`}>
        <p className="font-display text-xl text-foreground sm:text-2xl">
          {service.name}
        </p>
        <p className="text-xs text-accent sm:text-sm">{visual.mood}</p>
        <p className="text-xs leading-relaxed text-muted sm:text-sm">
          {visual.caption}
        </p>
        {durationMinutes && (
          <p className="text-[0.6rem] uppercase tracking-[0.14em] text-muted sm:text-[0.65rem]">
            Durată · {formatDuration(durationMinutes)}
          </p>
        )}
        {stylistName && (
          <p className="text-[0.6rem] uppercase tracking-[0.14em] text-accent sm:text-[0.65rem]">
            Cu {stylistName}
          </p>
        )}
      </div>
    </aside>
  );
}
