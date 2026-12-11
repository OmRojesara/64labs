import type { Metadata } from "next";
import { GeistSans } from "geist/font";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Navbar from "@/components/darkneo/Navbar";
import FooterBanner from "@/components/darkneo/FooterBanner";
import StickyChat from "@/components/darkneo/StickyChat";

export const metadata: Metadata = {
  title: {
    default: "64Labs | Products we believe in",
    template: "%s | 64Labs",
  },
  description:
    "64Labs builds AI-first products and partners with teams to turn ideas into enduring businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}
      >
        <SmoothScroll>
          <div className="min-h-screen">
            <Navbar />
            {children}
            <FooterBanner />
            <StickyChat />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
