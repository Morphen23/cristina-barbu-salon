"use client";

import Link from "next/link";
import { salon } from "@/lib/config";

type PortalInteriorContentProps = {
  onBook: () => void;
};

/** Hero luminos din spatele ușii — static; animările sunt doar pe părinte (GPU). */
export default function PortalInteriorContent({ onBook }: PortalInteriorContentProps) {
  return (
    <div className="relative flex h-full min-h-screen w-full flex-col items-center justify-center px-4 py-20 sm:px-8">
      <div
        className="absolute inset-0"
        aria-hidden
        style={{
          background: `
            radial-gradient(ellipse 88% 68% at 50% 40%, rgba(255, 232, 198, 0.98) 0%, rgba(250, 247, 242, 0.96) 42%, #f0e6d8 100%),
            linear-gradient(168deg, #faf7f2 0%, #f3e8d8 48%, #e5d5c0 100%)
          `,
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        aria-hidden
        style={{
          background:
            "radial-gradient(circle at 26% 34%, rgba(200, 169, 126, 0.28), transparent 44%), radial-gradient(circle at 76% 58%, rgba(255, 210, 160, 0.2), transparent 42%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <p className="text-[0.62rem] uppercase tracking-[0.4em] text-champagne">
          Color &amp; Balayage · București
        </p>
        <h2 className="mt-4 font-display text-[clamp(2rem,5.5vw,3.75rem)] leading-[1.06] text-espresso">
          {salon.name}
        </h2>
        <p className="mt-2 text-sm uppercase tracking-[0.22em] text-espresso/55">
          {salon.byline}
        </p>
        <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-espresso/70 sm:text-base">
          {salon.description}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onBook}
            className="btn-premium border border-espresso bg-espresso px-10 py-4 text-[0.65rem] uppercase tracking-[0.2em] text-ivory"
          >
            Programează-te acum
          </button>
          <Link
            href="/servicii"
            className="btn-premium border border-espresso/25 px-10 py-4 text-[0.65rem] uppercase tracking-[0.2em] text-espresso"
          >
            Vezi serviciile
          </Link>
        </div>
      </div>
    </div>
  );
}