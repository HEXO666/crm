import type { Metadata } from "next";
import { JetBrains_Mono, Manrope } from "next/font/google";

import { AppProviders } from "@/providers/app-providers";

import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hextech CRM",
  description: "Private founder operating system for CRM, delivery, content, ideas, and AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-slate-50 font-sans text-slate-950">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
