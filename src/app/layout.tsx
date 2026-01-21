import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "swd-frontend-test",
  description: "swd-frontend-test",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
