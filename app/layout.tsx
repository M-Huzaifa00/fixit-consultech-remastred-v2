import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { MotionProvider } from "@/lib/motion";
import { ConsultationRoot } from "@/components/consult/ConsultationDialog";
import "./globals.css";
import "./consult.css";

// Self-hosted by next/font. The generated @font-face rules keep the real family names
// ("Inter", "Inter Tight"), which is what the design's CSS asks for, so no CSS changes are needed.
// The variables are exposed too, for any new CSS that prefers var(--font-inter).
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-inter", display: "swap" });
const interTight = Inter_Tight({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-inter-tight", display: "swap" });

export const metadata: Metadata = {
  title: "FixIT Consul-Tech — Your finance team, live",
  description:
    "Bookkeeping, tax and CFO services for 1000+ businesses across the U.S. and North America, run by a dedicated team you can watch at work.",
};

// No maximum-scale / user-scalable: pinch-zoom stays available.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0D2138",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${interTight.variable}`}>
      {/* Browser extensions (ColorZilla's cz-shortcut-listen, Grammarly, etc.) add attributes to
          <body> before React hydrates. This only silences attribute mismatches on this one element. */}
      <body suppressHydrationWarning>
        <MotionProvider>
          {children}
          {/* The one consultation dialog; any button opens it with openConsultation(). */}
          <ConsultationRoot />
        </MotionProvider>
      </body>
    </html>
  );
}
