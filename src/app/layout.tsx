import type { Metadata } from "next";
import { IBM_Plex_Sans, Space_Grotesk } from "next/font/google";
import { AssistantGate } from "@/components/assistant/assistant-gate";
import "./globals.css";

const body = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body-src",
});

const heading = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading-src",
});

export const metadata: Metadata = {
  title: {
    default: "MerchFlow | Garments & Textile ERP",
    template: "%s | MerchFlow",
  },
  description: "Garments and textile ERP",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${body.variable} ${heading.variable}`}>
      <body className="bg-paper font-sans text-ink antialiased">{children}
        <AssistantGate />
      </body>
    </html>
  );
}
