import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { salon } from "@/lib/config";
import "./globals.css";

const display = Playfair_Display({
  variable: "--font-display-serif",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700"],
});

const sans = Plus_Jakarta_Sans({
  variable: "--font-sans-ui",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: `${salon.name} · ${salon.byline}`,
    template: `%s · ${salon.name}`,
  },
  description: salon.description,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#FAF7F2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ro"
      className={`${display.variable} ${sans.variable} h-full overflow-x-hidden`}
    >
      <body className="flex min-h-full w-full max-w-[100vw] flex-col overflow-x-hidden font-sans antialiased pb-[env(safe-area-inset-bottom)]">
        {children}
      </body>
    </html>
  );
}