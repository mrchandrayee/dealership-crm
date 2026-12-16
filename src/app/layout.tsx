import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./brand-refinements.css";
import "./dms-showcase.css";
import "./unified-dark-theme.css";
import { CRMProvider } from "@/components/crm-provider";

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export const metadata: Metadata = {
  title: "IAPFSAI DealerOS | Automotive Dealership Platform",
  description: "A connected dealership operating experience by IAPFSAI Technologies — from enquiry and test drive to booking, delivery and service."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <CRMProvider>{children}</CRMProvider>
      </body>
    </html>
  );
}