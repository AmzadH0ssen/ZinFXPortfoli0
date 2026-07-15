import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/lib/store";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ZinFX — Creative Graphic Design Agency by Amzad Hossain",
  description:
    "ZinFX is a creative graphic design agency led by Amzad Hossain with 1.5 years of professional experience in logo design, branding, UI/UX, social media, and print design.",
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
      <body className="min-h-full flex flex-col bg-zinfx-darkest text-zinfx-white">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
