import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CurrencyProvider } from "@/components/CurrencyProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import { BuyNowModalProvider } from "@/components/BuyNowModalProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OwnPanda Store (Clone)",
  description: "Storefront UI clone built with Next.js",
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
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          <CurrencyProvider>
            <BuyNowModalProvider>
              <SiteHeader />
              <main className="flex-1 bg-[#050505] text-zinc-100">{children}</main>
              <SiteFooter />
            </BuyNowModalProvider>
          </CurrencyProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
