import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { VisualEditsMessenger } from "orchids-visual-edits";
import { Toaster } from "sonner";
import { CookieBanner } from "@/components/sections/cookie-banner";
import { AIChatBox } from "@/components/sections/ai-chat-box";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SoundTekAI - Voice AI APIs",
  description: "Build with the most accurate, realistic, and cost-effective APIs for speech-to-text, text-to-speech, and voice agents.",

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Toaster />
        <VisualEditsMessenger />
        <CookieBanner />
        <AIChatBox />
      </body>
    </html>
  );
}
