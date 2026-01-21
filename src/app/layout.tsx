import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import LanguageSelector from "@/components/LanguageSelector/LanguageSelector";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "swd-frontend-test",
  description: "swd-frontend-test",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <LanguageSelector />
        {children}
      </body>
    </html>
  );
}
