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
        <div className="pointer-events-none hidden select-none opacity-[0.07] sm:block" aria-hidden>
          <BrandMonogram size="xl" tone="light" />
        </div>

        <div className="relative z-10 -mt-2 flex flex-col items-center px-2 sm:-mt-10">
          <BrandMonogram size="lg" tone="light" className="md:hidden" />
          <BrandMonogram size="xl" tone="light" className="hidden md:block" />
          <MagneticBookButton
            onClick={onBook}
            className="btn-premium mt-8 border border-espresso bg-espresso px-10 py-4 text-[0.65rem] uppercase tracking-[0.22em] text-ivory shadow-[0_20px_50px_rgba(20,17,15,0.2)]"
          >
            Programează-te Acum →
          </MagneticBookButton>
        </div>

        <p className="mt-14 text-center text-[0.58rem] uppercase tracking-[0.2em] text-espresso/40">
          © {new Date().getFullYear()} Color &amp; Balayage · București
        </p>
      </div>
    </footer>
  );
}
