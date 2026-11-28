"use client";

import { useCallback, useState } from "react";
import CinematicDoorHero from "@/components/home/CinematicDoorHero";
import HomeBookingSection from "@/components/home/HomeBookingSection";
import MonumentalFooter from "@/components/home/MonumentalFooter";
import SignatureFan from "@/components/home/SignatureFan";

export default function HomeExperience() {
  const [presetService, setPresetService] = useState<string | undefined>();

  const scrollToBooking = useCallback(() => {
    document.getElementById("programare")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, []);

  const selectServiceForBooking = useCallback((serviceId: string) => {
    setPresetService(serviceId);
    requestAnimationFrame(() => {
      scrollToBooking();
    });
  }, [scrollToBooking]);

  return (
    <>
      <CinematicDoorHero onSkipToBooking={scrollToBooking} />
      <SignatureFan onSelectService={selectServiceForBooking} />
      <HomeBookingSection presetService={presetService} />
      <MonumentalFooter onBook={scrollToBooking} />
    </>
  );
}