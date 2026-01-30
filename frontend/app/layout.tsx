import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@/styles/globals.css";
import { metadata as siteMetadata } from "@/config/metadata";
import { CursorFollower } from "@/components/ui/cursor-follower";
import { SmoothScroll } from "@/components/ui/smooth-scroll";
import SessionProviderWrapper from "@/context/SessionProvider";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = siteMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-black antialiased`}
      >
        <SessionProviderWrapper >
          <CursorFollower />
          <SmoothScroll>
            <Toaster />
            {children}
          </SmoothScroll>
        </SessionProviderWrapper>
      </body>
    </html>
  );
}
