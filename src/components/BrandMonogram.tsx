type BrandMonogramProps = {
  size?: "sm" | "md" | "lg" | "xl";
  tone?: "light" | "dark";
  className?: string;
  /** Aliniere — header stânga, hero/footer centru */
  align?: "center" | "start";
};

/** Header sm · Hero lg · Footer xl — tipografie responsivă pentru mobil */
const sizeStyles = {
  sm: {
    title: "text-[0.95rem] tracking-tight min-[380px]:text-[1.05rem] sm:text-xl md:text-2xl sm:tracking-[0.01em]",
    byline: "mt-0.5 text-[8.5px] tracking-[0.1em] min-[380px]:text-[9px] sm:mt-1 sm:text-[10px] sm:tracking-[0.12em]",
  },
  md: {
    title: "text-xl sm:text-2xl md:text-3xl",
    byline: "mt-1 text-[10px] sm:mt-1.5 sm:text-xs",
  },
  lg: {
    title: "text-2xl sm:text-3xl md:text-4xl",
    byline: "mt-1 text-[10px] sm:mt-1.5 sm:text-xs",
  },
  xl: {
    title: "text-3xl sm:text-4xl md:text-5xl",
    byline: "mt-1 text-xs sm:mt-1.5 sm:text-sm",
  },
} as const;

/**
 * Color & Balayage
 * by Cristina Barbu
 */
export default function BrandMonogram({
  size = "md",
  tone = "light",
  className = "",
  align = "center",
}: BrandMonogramProps) {
  const s = sizeStyles[size];
  const primary = tone === "light" ? "text-espresso" : "text-[#FAF7F2]";
  const gold = "text-[#C8A97E]";
  const byline =
    tone === "light" ? "text-espresso/75" : "text-[#FAF7F2]/75";
  const alignCls =
    align === "start"
      ? "items-start text-left"
      : "items-center text-center";

  return (
    <div
      className={`inline-flex max-w-full flex-col ${alignCls} ${className}`}
      style={{ fontFamily: "var(--font-couture)" }}
      aria-label="Color & Balayage by Cristina Barbu"
    >
      <p
        className={`max-w-full whitespace-nowrap font-normal leading-none tracking-[0.01em] ${s.title} ${primary}`}
      >
        Color <span className={`italic ${gold}`}>&amp;</span> Balayage
      </p>
      <p
        className={`font-normal italic leading-none tracking-[0.14em] ${s.byline} ${byline}`}
      >
        by Cristina Barbu
      </p>
    </div>
  );
}
