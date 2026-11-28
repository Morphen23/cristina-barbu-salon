import Image from "next/image";
import Link from "next/link";
import { business } from "@/lib/config";
import { categoryLabels, portfolio } from "@/lib/portfolio";

export const metadata = {
  title: `Portofoliu · ${business.name}`,
  description:
    "Transformări before & after: balayage, AirTouch și colorimetrie — Color & Balayage by Cristina Barbu.",
};

export default function PortofoliuPage() {
  return (
    <div className="mx-auto w-full min-w-0 max-w-6xl px-4 py-14 sm:px-8 sm:py-20 md:px-10 md:py-28">
      <div className="mb-12 max-w-2xl sm:mb-16">
        <p className="text-[0.65rem] uppercase tracking-[0.28em] text-accent">
          Portofoliu
        </p>
        <h1 className="mt-4 font-display text-4xl leading-tight text-foreground sm:text-5xl md:text-6xl">
          Before &amp; After
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          Transformări reale din atelier — lumină, nuanță și mișcare pe măsură.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:gap-10">
        {portfolio.map((item) => (
          <article key={item.id} className="group flex flex-col">
            <div className="relative aspect-[3/4] overflow-hidden bg-background-subtle sm:aspect-[4/5]">
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </div>
            <div className="mt-4 border-t border-border pt-4">
              <p className="text-[0.6rem] uppercase tracking-[0.22em] text-accent">
                {categoryLabels[item.category]}
              </p>
              <h2 className="mt-2 font-display text-xl text-foreground sm:text-2xl">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-16 border-t border-border pt-12 text-center sm:mt-20">
        <h2 className="font-display text-2xl text-foreground sm:text-3xl">
          Vrei o transformare similară?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted">
          Programează o consultație — alegem împreună tehnica potrivită pentru tine.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <Link
            href="/#programare"
            className="btn-premium w-full border border-accent bg-accent px-8 py-3.5 text-center text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-background sm:w-auto"
          >
            Programează-te
          </Link>
          <Link
            href="/servicii"
            className="btn-premium w-full border border-border-strong px-8 py-3.5 text-center text-[0.7rem] uppercase tracking-[0.18em] text-foreground sm:w-auto"
          >
            Vezi serviciile
          </Link>
        </div>
      </div>
    </div>
  );
}
