"use client";

import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useInView,
} from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import ServiceCinemaStage from "@/components/home/ServiceCinemaStage";
import { signaturePillars, type SignaturePillar } from "@/lib/config";

function useIsMobileLayout() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const sync = () => setMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return mobile;
}

type SignatureFanProps = {
  onSelectService: (serviceId: string) => void;
};

const spring = { type: "spring" as const, stiffness: 260, damping: 28 };

function FanCard({
  pillar,
  index,
  hovered,
  dimmed,
  layoutId,
  mobile,
  onHover,
  onLeave,
  onOpen,
}: {
  pillar: SignaturePillar;
  index: number;
  hovered: boolean;
  dimmed: boolean;
  layoutId?: string;
  mobile: boolean;
  onHover: () => void;
  onLeave: () => void;
  onOpen: () => void;
}) {
  return (
    <motion.button
      type="button"
      layoutId={layoutId}
      onMouseEnter={mobile ? undefined : onHover}
      onMouseLeave={mobile ? undefined : onLeave}
      onFocus={mobile ? undefined : onHover}
      onBlur={mobile ? undefined : onLeave}
      onClick={onOpen}
      className="group relative w-full max-w-[16.5rem] cursor-pointer touch-manipulation border border-espresso/10 bg-ivory/90 p-5 text-left shadow-[0_18px_50px_rgba(20,17,15,0.08)] backdrop-blur-sm sm:p-6 md:w-[15.5rem] lg:w-[16.5rem]"
      style={{ transformOrigin: "50% 100%" }}
      animate={{
        rotate: mobile ? 0 : hovered ? 0 : pillar.desktopRotate,
        y: mobile ? 0 : hovered ? -18 : 0,
        opacity: dimmed ? (mobile ? 0.72 : 0.55) : 1,
        filter: mobile ? "none" : dimmed ? "blur(1px)" : "blur(0px)",
        borderColor: hovered
          ? "rgba(200, 169, 126, 0.65)"
          : "rgba(20, 17, 15, 0.1)",
      }}
      transition={spring}
      whileTap={{ scale: 0.98 }}
    >
      <span
        className="pointer-events-none absolute inset-x-0 -top-px h-px opacity-0 transition-opacity group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(212,175,55,0.85), transparent)",
        }}
        aria-hidden
      />
      <p className="text-[0.58rem] uppercase tracking-[0.22em] text-champagne">
        0{index + 1} · {pillar.tagline}
      </p>
      <h3 className="mt-3 font-display text-[1.35rem] leading-[1.12] text-espresso sm:text-2xl">
        {pillar.title}
      </h3>
      <p className="mt-3 text-xs leading-relaxed text-espresso/65 sm:text-sm">
        {pillar.description}
      </p>
      <div className="mt-5 flex items-end justify-between gap-3 border-t border-espresso/10 pt-4">
        <p className="text-[0.62rem] uppercase tracking-[0.14em] text-espresso/45">
          {pillar.priceHint}
        </p>
        <span className="text-[0.58rem] uppercase tracking-[0.16em] text-champagne opacity-0 transition-opacity group-hover:opacity-100">
          Deschide →
        </span>
      </div>
    </motion.button>
  );
}

export default function SignatureFan({ onSelectService }: SignatureFanProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const mobile = useIsMobileLayout();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [layoutSourceId, setLayoutSourceId] = useState<string | null>(null);

  const activeAmbient =
    signaturePillars.find((p) => p.id === (hoveredId ?? openId)) ?? null;

  const handleBook = useCallback(
    (serviceId: string) => {
      onSelectService(serviceId);
    },
    [onSelectService],
  );

  const openStage = (id: string) => {
    setLayoutSourceId(id);
    setOpenId(id);
    setHoveredId(null);
  };

  const closeStage = () => {
    setOpenId(null);
    setLayoutSourceId(null);
  };

  const sharedLayoutId = layoutSourceId
    ? `service-stage-${layoutSourceId}`
    : undefined;

  return (
    <LayoutGroup>
      <section
        ref={ref}
        id="servicii"
        className="relative -mt-px overflow-hidden bg-ivory px-4 pb-24 pt-12 sm:px-8 sm:pb-32 sm:pt-16 md:px-10"
      >
        <motion.div
          className="pointer-events-none absolute inset-0"
          animate={{
            background: activeAmbient
              ? `
                radial-gradient(ellipse 55% 45% at 50% 35%, ${activeAmbient.ambient}, transparent 70%),
                radial-gradient(ellipse 40% 35% at 70% 70%, ${activeAmbient.ambientSoft}, transparent 65%),
                #FAF7F2
              `
              : `
                radial-gradient(ellipse 50% 40% at 50% 20%, rgba(200,169,126,0.12), transparent 65%),
                #FAF7F2
              `,
          }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden
        />

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-6xl text-center"
        >
          <p className="text-[0.62rem] uppercase tracking-[0.34em] text-champagne">
            Semnături Color &amp; Balayage
          </p>
          <h2 className="mt-4 font-display text-3xl leading-tight text-espresso sm:text-5xl md:text-6xl">
            Patru Semnături. Un Singur Stil.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-espresso/65 sm:mt-5 sm:text-base">
            <span className="md:hidden">
              Alege o disciplină pentru before &amp; after, ritual și rezervare.
            </span>
            <span className="hidden md:inline">
              Evantai editorial — treci peste o disciplină, lumina se schimbă.
              Click pentru scena cinematică: before &amp; after, ritual și
              rezervare.
            </span>
          </p>
        </motion.div>

        <div className="relative mx-auto mt-10 flex max-w-6xl flex-col items-center gap-4 sm:mt-14 sm:gap-5 md:mt-20 md:flex-row md:items-end md:justify-center md:gap-3 lg:gap-5">
          {signaturePillars.map((pillar, index) => {
            const isSource = layoutSourceId === pillar.id && Boolean(openId);

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 48 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: 0.1 * index,
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex w-full justify-center md:w-auto"
                style={{
                  zIndex:
                    hoveredId === pillar.id || isSource
                      ? 20
                      : 10 - Math.abs(index - 1.5),
                }}
              >
                {isSource ? (
                  <div
                    className="invisible h-[15.5rem] w-full max-w-[16.5rem] md:w-[15.5rem] lg:w-[16.5rem]"
                    aria-hidden
                  />
                ) : (
                  <FanCard
                    pillar={pillar}
                    index={index}
                    hovered={hoveredId === pillar.id}
                    dimmed={Boolean(hoveredId && hoveredId !== pillar.id)}
                    mobile={mobile}
                    layoutId={
                      !openId ? `service-stage-${pillar.id}` : undefined
                    }
                    onHover={() => {
                      if (!openId) setHoveredId(pillar.id);
                    }}
                    onLeave={() => setHoveredId(null)}
                    onOpen={() => openStage(pillar.id)}
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        <p className="relative mx-auto mt-10 max-w-lg text-center text-xs text-espresso/45">
          Listă detaliată și durate pe pagina{" "}
          <Link
            href="/servicii"
            className="text-champagne underline-offset-4 hover:underline"
          >
            Servicii
          </Link>
          .
        </p>
      </section>

      <AnimatePresence>
        {openId && sharedLayoutId ? (
          <ServiceCinemaStage
            pillarId={openId}
            layoutId={sharedLayoutId}
            onClose={closeStage}
            onNavigate={setOpenId}
            onBook={handleBook}
          />
        ) : null}
      </AnimatePresence>
    </LayoutGroup>
  );
}
