"use client";

import { usePathname } from "next/navigation";
import Footer from "@/components/Footer";

/** Ascunde footerul clasic pe homepage — folosim footer monumental acolo. */
export default function ConditionalFooter() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return <Footer />;
}