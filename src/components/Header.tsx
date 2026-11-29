"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import BrandMonogram from "@/components/BrandMonogram";
import MobileNav from "@/components/MobileNav";
import { navLinks } from "@/lib/nav";
import { subscribePortalProgress } from "@/lib/portal-progress";

function scrollHomeTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

/** Header + BrandMonogram glisează de sus abia după pragul ușii. */
const HEADER_REVEAL = 0.22;

export default function Header() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const portal = useMotionValue(onHome ? 0 : 1);

  useEffect(() => {
    if (!onHome) {
      portal.set(1);
      return;
    }
    return subscribePortalProgress((v) => {
      portal.set(v);
    });
  }, [onHome, portal]);

  const headerOpacity = useTransform(portal, (v) =>
    onHome ? (v < HEADER_REVEAL ? 0 : Math.min(1, (v - HEADER_REVEAL) / 0.08)) : 1,
  );
  const headerY = useTransform(portal, (v) => {
    if (!onHome) return 0;
    if (v < HEADER_REVEAL) return "-100%";
    const t = Math.min(1, (v - HEADER_REVEAL) / 0.08);
    return `${-20 * (1 - t)}px`;
  });
  const headerPe = useTransform(portal, (v) =>
    !onHome || v >= HEADER_REVEAL ? "auto" : "none",
  );

  return (
    <motion.header
      className={`${
        onHome ? "fixed inset-x-0 top-0" : "sticky top-0"
      } z-[100] border-b border-espresso/10 bg-ivory/95 pt-[env(safe-area-inset-top)] md:bg-ivory/85 md:backdrop-blur-md`}
      style={{
        opacity: headerOpacity,
        y: headerY,
        pointerEvents: headerPe,
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:gap-4 sm:px-8 sm:py-4 md:px-10 md:py-5">
        <Link
          href="/"
          scroll
          className="group min-w-0 flex-1 touch-manipulation"
          onClick={(e) => {
            if (!onHome) return;
            e.preventDefault();
            scrollHomeTop();
          }}
        >
          <span className="block min-w-0 max-w-[min(100%,12.5rem)] overflow-hidden transition-opacity group-hover:opacity-80 sm:max-w-none sm:overflow-visible">
            <BrandMonogram size="sm" tone="light" align="start" />
          </span>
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

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="/rezervari"
            className="hidden touch-manipulation border border-espresso bg-espresso px-5 py-2.5 text-[0.65rem] uppercase tracking-[0.16em] text-ivory transition-opacity hover:opacity-90 md:inline-block md:px-6"
          >
            Programează-te
          </Link>
          <MobileNav />
        </div>
      </div>
    </motion.header>
  );
}
