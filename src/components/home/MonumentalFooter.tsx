"use client";

import MagneticBookButton from "@/components/home/MagneticBookButton";

type MonumentalFooterProps = {
  onBook: () => void;
};

export default function MonumentalFooter({ onBook }: MonumentalFooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-champagne/20 bg-ivory pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-[100vw] flex-col items-center px-4 py-16 sm:py-24">
        <p
          className="pointer-events-none select-none text-center font-display font-medium leading-[0.85] tracking-[-0.04em] text-espresso/[0.06] sm:leading-[0.82]"
          style={{ fontSize: "clamp(3.5rem, 14vw, 11rem)" }}
          aria-hidden
        >
          COLOR &amp; BALAYAGE
        </p>

        <div className="relative z-10 -mt-10 flex flex-col items-center sm:-mt-14">
          <p className="text-[0.62rem] uppercase tracking-[0.34em] text-champagne">
            by Cristina Barbu
          </p>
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