"use client";

import BrandMonogram from "@/components/BrandMonogram";
import MagneticBookButton from "@/components/home/MagneticBookButton";

type MonumentalFooterProps = {
  onBook: () => void;
};

export default function MonumentalFooter({ onBook }: MonumentalFooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-champagne/20 bg-ivory pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-[100vw] flex-col items-center px-4 py-16 sm:py-24">
        <div className="relative z-10 flex flex-col items-center px-4">
          <BrandMonogram size="lg" tone="light" className="mx-auto max-w-full" />
          <MagneticBookButton
            onClick={onBook}
            className="btn-premium mt-8 border border-espresso bg-espresso px-10 py-4 text-[0.65rem] uppercase tracking-[0.22em] text-ivory shadow-[0_20px_50px_rgba(20,17,15,0.2)]"
          >
            Programează-te Acum →
          </MagneticBookButton>
        </div>

        <p className="mt-14 text-center text-[0.58rem] uppercase tracking-[0.18em] text-espresso/40 sm:tracking-[0.2em]">
          © {new Date().getFullYear()} · Color &amp; Balayage · București
        </p>
      </div>
    </footer>
  );
}
