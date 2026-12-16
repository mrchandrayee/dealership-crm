import type { Metadata } from "next";
import "./globals.css";
import { CRMProvider } from "@/components/crm-provider";
export const metadata: Metadata = {
  title: "IAPFSAI | Dealership CRM Demo",
  description: "Automotive dealership operating platform by IAPFSAI Technologies"
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><CRMProvider>{children}</CRMProvider></body></html>;
}