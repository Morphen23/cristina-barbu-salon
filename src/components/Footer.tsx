import BrandMonogram from "@/components/BrandMonogram";
import { salon } from "@/lib/config";
import { navLinks } from "@/lib/nav";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-espresso/10 bg-background-subtle pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-12 sm:px-8 sm:py-16 md:flex-row md:items-start md:justify-between md:px-10 md:py-20">
        <div className="min-w-0 max-w-md">
          <BrandMonogram size="lg" tone="light" align="start" className="md:hidden" />
          <BrandMonogram size="xl" tone="light" align="start" className="hidden md:block" />
          <p className="mt-5 text-sm leading-relaxed text-espresso/60">
            {salon.description}
          </p>
        </div>
        <div className="flex flex-col gap-8 sm:flex-row sm:gap-16">
          <nav className="flex flex-col gap-2 text-sm text-espresso/60">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-espresso"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="space-y-1.5 text-sm text-espresso/60">
            <p className="text-[0.65rem] uppercase tracking-[0.2em] text-champagne">
              Contact
            </p>
            <a
              href={salon.phoneHref}
              className="block text-espresso transition-colors hover:text-champagne"
            >
              {salon.phone}
            </a>
            <p>{salon.instagram}</p>
            <p className="pt-2">{salon.address}</p>
          </div>
        </div>
      </div>
      <div className="border-t border-espresso/10 px-4 py-5 text-center">
        <p className="text-[0.6rem] uppercase tracking-[0.18em] text-espresso/45 sm:text-[0.65rem]">
          © {new Date().getFullYear()} {salon.name}
        </p>
      </div>
    </footer>
  );
}
