
import type { ComponentType, ReactNode } from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SanityLive } from "@/sanity/lib/live";
import SmoothScrollComponent from "@/components/providers/SmoothScroll";
import "./globals.css";

const SmoothScroll = SmoothScrollComponent as ComponentType<{ children: ReactNode }>;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Majter | Turbin Ventilator",
    template: "%s | Majter",
  },
  description:
    "Majter - Produsen turbin ventilator berkualitas untuk kebutuhan ventilasi udara bangunan dan industri.",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll>
          {children}
        </SmoothScroll>

        <SanityLive />
      </body>
    </html>
  );
}
