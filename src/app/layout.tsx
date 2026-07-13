import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "AURA - Luxury Architecture & Civil Engineering Landmarks",
  description: "Constructing luxury residential, commercial, and enterprise spaces. Engineering excellence with architectural precision.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} light`}>
      <body className="font-sans antialiased bg-[var(--background)] text-[var(--foreground)] selection:bg-[#C5A880]/30 selection:text-[#8C6D40]">
        {children}
      </body>
    </html>
  );
}
