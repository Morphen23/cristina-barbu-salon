"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { salon } from "@/lib/config";
import { navLinks } from "@/lib/nav";
import MobileNav from "@/components/MobileNav";

function scrollHomeTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
  // Fallback for stubborn mobile browsers / sticky layouts
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

export default function Header() {
  const pathname = usePathname();
  const onHome = pathname === "/";

  return (
    <header className="sticky top-0 z-[100] border-b border-espresso/10 bg-ivory/85 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8 md:px-10 md:py-5">
        <Link
          href="/"
          scroll
          className="group min-w-0 flex-1"
          onClick={(e) => {
            if (!onHome) return;
            e.preventDefault();
            scrollHomeTop();
          }}
        >
          <p className="truncate font-display text-xl tracking-wide text-espresso transition-colors group-hover:text-champagne sm:text-2xl">
            {salon.name}
          </p>
          <p className="mt-0.5 truncate text-[0.6rem] uppercase tracking-[0.22em] text-espresso/50 sm:text-[0.65rem]">
            {salon.byline}
          </p>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[0.7rem] uppercase tracking-[0.16em] text-espresso/55 transition-colors hover:text-espresso"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/rezervari"
            className="hidden border border-espresso bg-espresso px-5 py-2.5 text-[0.65rem] uppercase tracking-[0.16em] text-ivory transition-opacity hover:opacity-90 sm:inline-block md:px-6"
          >
            Programează-te
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
