import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/ui/Navbar";
import { ChatPanel } from "@/components/ui/ChatPanel";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TrendIdea AI — Market Intelligence Platform",
  description: "Discover validated startup ideas from real-world data. AI-powered market intelligence that turns social signals into actionable business opportunities.",
  keywords: "startup ideas, market intelligence, AI, trend analysis, Reddit, product ideas",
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
      <body className="min-h-full flex flex-col bg-[#050508]">
        <Navbar />
        <main className="flex-1 pt-14 pb-16 md:pb-0">
          {children}
        </main>
        <ChatPanel />
      </body>
    </html>
  );
}
