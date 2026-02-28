// BEFORE (what’s causing the error)
// import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import "../styles/editor.css";
import "../styles/canvas.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Flipbook Editor",
  description: "Next.js flipbook for sequential art",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
