import localFont from "next/font/local";
import { notFound } from "next/navigation";
import LanguageSelector from "@/components/LanguageSelector/LanguageSelector";
import { hasLocale, type Locale } from "@/i18n/dictionaries";

const geistSans = localFont({
  src: "../fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "../fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "th" }];
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!hasLocale(lang)) {
    notFound();
  }

  return (
    <html lang={lang}>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <LanguageSelector currentLocale={lang as Locale} />
        {children}
      </body>
    </html>
  );
}
