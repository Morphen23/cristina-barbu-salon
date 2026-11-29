"use client";

import { useCallback, useEffect, useState } from "react";
import HomeBookingSection from "@/components/home/HomeBookingSection";
import InfiniteScrollJourney from "@/components/home/InfiniteScrollJourney";
import MonumentalFooter from "@/components/home/MonumentalFooter";
import SignatureFan from "@/components/home/SignatureFan";

export default function HomeExperience() {
  const [presetService, setPresetService] = useState<string | undefined>();

  /** Ecran inițial: negru pur #090807 — fără ivory/grain pe body. */
  useEffect(() => {
    document.documentElement.classList.add("home-void");
    return () => document.documentElement.classList.remove("home-void");
  }, []);

  const scrollToBooking = useCallback(() => {
    document.getElementById("programare")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, []);

  const scrollToServices = useCallback(() => {
    document.getElementById("servicii")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, []);

  const selectServiceForBooking = useCallback(
    (serviceId: string) => {
      setPresetService(serviceId);
      requestAnimationFrame(() => {
        scrollToBooking();
      });
    },
    [scrollToBooking],
  );

  return (
    <>
      <InfiniteScrollJourney onSkipToServices={scrollToServices} />
      <SignatureFan onSelectService={selectServiceForBooking} />
      <HomeBookingSection presetService={presetService} />
      <MonumentalFooter onBook={scrollToBooking} />
    </>
  );
}
