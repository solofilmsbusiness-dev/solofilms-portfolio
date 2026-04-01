import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Solo Films LLC | Cinematic Video Production",
  description:
    "Solo Films LLC — Cincinnati's premier video production company. Music videos, corporate content, weddings, and animations. Cinematic storytelling that elevates your brand.",
  keywords: [
    "video production",
    "Cincinnati",
    "music videos",
    "corporate video",
    "wedding videography",
    "animation",
    "Solo Films",
    "Hoodtorials",
  ],
  openGraph: {
    title: "Solo Films LLC | Cinematic Video Production",
    description:
      "Cincinnati's premier video production company. Music videos, corporate content, weddings, and animations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
