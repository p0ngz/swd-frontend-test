# swd-frontend-test

This is a [Next.js](https://nextjs.org) project with internationalization (i18n) support for English and Thai languages.

## Table of Contents

- [swd-frontend-test](#swd-frontend-test)
  - [Table of Contents](#table-of-contents)
  - [Getting Started](#getting-started)
  - [i18n Setup Guide](#i18n-setup-guide)
    - [Step 1: Install Dependencies](#step-1-install-dependencies)
    - [Step 2: Create Translation Files](#step-2-create-translation-files)
    - [Step 3: Create Dictionary Loader](#step-3-create-dictionary-loader)
    - [Step 4: Set Up Middleware](#step-4-set-up-middleware)
    - [Step 5: Create Folder Structure](#step-5-create-folder-structure)
    - [Step 6: Update Layouts](#step-6-update-layouts)
    - [Step 7: Update Language Selector](#step-7-update-language-selector)
    - [Step 8: Use Translations in Pages](#step-8-use-translations-in-pages)
  - [How to Use i18n](#how-to-use-i18n)
    - [Accessing Translations](#accessing-translations)
    - [URL Routing](#url-routing)
    - [Switching Languages](#switching-languages)
  - [Project Structure](#project-structure)
  - [Learn More](#learn-more)
  - [Deploy on Vercel](#deploy-on-vercel)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser. You will be automatically redirected to `/en` or `/th` based on your browser language preference.

## i18n Setup Guide

This project implements internationalization using Next.js App Router patterns. Follow these steps to set up i18n in your own project:

### Step 1: Install Dependencies

No external i18n library is required. This setup uses Next.js built-in features.

```bash
# Optional: If you want to use Ant Design for UI components
npm install antd
```

### Step 2: Create Translation Files

Create JSON files for each language in `src/i18n/messages/`:

**`src/i18n/messages/en.json`:**
```json
{
  "Home": {
    "title": "Welcome",
    "description": "Select a test to begin"
  },
  "Language": {
    "en": "English",
    "th": "Thai"
  },
  "Cards": {
    "test1": {
      "title": "Test Part 1",
      "description": "Web Page Management"
    },
    "test2": {
      "title": "Test Part 2",
      "description": "API Connection"
    },
    "test3": {
      "title": "Test Part 3",
      "description": "Form Management"
    }
  }
}
```

**`src/i18n/messages/th.json`:**
```json
{
  "Home": {
    "title": "ยินดีต้อนรับ",
    "description": "เลือกแบบทดสอบเพื่อเริ่มต้น"
  },
  "Language": {
    "en": "อังกฤษ",
    "th": "ไทย"
  },
  "Cards": {
    "test1": {
      "title": "แบบทดสอบตอนที่ 1",
      "description": "การจัดการหน้าเว็บ"
    },
    "test2": {
      "title": "แบบทดสอบตอนที่ 2",
      "description": "การเชื่อมต่อ API"
    },
    "test3": {
      "title": "แบบทดสอบตอนที่ 3",
      "description": "การจัดการหน้าฟอร์ม"
    }
  }
}
```

### Step 3: Create Dictionary Loader

Create `src/i18n/dictionaries.ts` to load translations:

```typescript
import en from './messages/en.json';
import th from './messages/th.json';

const dictionaries = {
  en,
  th,
};

export type Locale = keyof typeof dictionaries;

export const getDictionary = async (locale: Locale) => {
  return dictionaries[locale];
};

export const hasLocale = (locale: string): locale is Locale => {
  return locale in dictionaries;
};
```

**Why this approach?**
- Type-safe translations with TypeScript
- Simple async/await pattern
- No external dependencies
- Easy to add new languages

### Step 4: Set Up Middleware

Create `src/middleware.ts` for automatic locale detection and redirection:

```typescript
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const locales = ['en', 'th'];
const defaultLocale = 'en';

function getLocale(request: NextRequest): string {
  // Check if locale is saved in cookie
  const localeCookie = request.cookies.get('NEXT_LOCALE')?.value;
  if (localeCookie && locales.includes(localeCookie)) {
    return localeCookie;
  }

  // Check Accept-Language header
  const acceptLanguage = request.headers.get('Accept-Language');
  if (acceptLanguage) {
    const browserLocale = acceptLanguage.split(',')[0].split('-')[0];
    if (locales.includes(browserLocale)) {
      return browserLocale;
    }
  }

  return defaultLocale;
}

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Check if pathname already has a locale
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) return;

  // Redirect to locale-prefixed URL
  const locale = getLocale(request);
  request.nextUrl.pathname = `/${locale}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: [
    // Skip all internal paths (_next, api, static files)
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)',
  ],
};
```

**What this does:**
1. Checks if user has saved locale preference in cookie
2. Falls back to browser's Accept-Language header
3. Redirects `/` to `/en` or `/th` automatically
4. Preserves locale throughout navigation

### Step 5: Create Folder Structure

Restructure your app to use dynamic `[lang]` segments:

```
src/
├── app/
│   ├── layout.tsx          # Root layout (simplified)
│   ├── globals.css
│   └── [lang]/             # Dynamic locale segment
│       ├── layout.tsx      # Locale-specific layout
│       ├── page.tsx        # Homepage
│       └── test/
│           ├── test1/
│           │   └── page.tsx
│           ├── test2/
│           │   └── page.tsx
│           └── test3/
│               └── page.tsx
├── components/
├── i18n/
│   ├── dictionaries.ts
│   └── messages/
│       ├── en.json
│       └── th.json
└── middleware.ts
```

**Move your pages into `[lang]` folder:**
```bash
cd src/app
mkdir [lang]
mv page.tsx [lang]/
mv page.module.css [lang]/
mv test [lang]/
```

### Step 6: Update Layouts

**Root Layout** (`src/app/layout.tsx`):
```typescript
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
```

**Locale Layout** (`src/app/[lang]/layout.tsx`):
```typescript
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
```

**Key points:**
- Root layout just returns `children`
- Locale layout handles HTML structure, fonts, and language selector
- `generateStaticParams()` generates static pages for each locale
- `hasLocale()` validates the locale parameter

### Step 7: Update Language Selector

Create a client component for language switching:

**`src/components/LanguageSelector/LanguageSelector.tsx`:**
```typescript
'use client';

import React from 'react';
import { Select, Space } from 'antd';
import { usePathname, useRouter } from 'next/navigation';
import { Locale } from '@/i18n/dictionaries';
import styles from './LanguageSelector.module.css';

interface LanguageSelectorProps {
  currentLocale: Locale;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ currentLocale }) => {
  const pathname = usePathname();
  const router = useRouter();

  const handleChange = (newLocale: Locale) => {
    // Remove current locale from pathname
    const pathWithoutLocale = pathname.replace(`/${currentLocale}`, '');
    
    // Set locale cookie for persistence
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000`;
    
    // Navigate to new locale path
    router.push(`/${newLocale}${pathWithoutLocale}`);
  };

  return (
    <div className={styles.selectorContainer}>
      <Space wrap>
        <Select
          value={currentLocale}
          style={{ width: "auto" }}
          onChange={handleChange}
          options={[
            { value: 'th', label: 'TH' },
            { value: 'en', label: 'EN' },
          ]}
        />
      </Space>
    </div>
  );
};

export default LanguageSelector;
```

**How it works:**
1. Receives `currentLocale` prop from layout
2. On change, removes old locale from path
3. Sets cookie to remember preference
4. Navigates to new locale URL

### Step 8: Use Translations in Pages

Update your pages to use the dictionary:

**`src/app/[lang]/page.tsx`:**
```typescript
import styles from "./page.module.css";
import Card from "@/components/card/Card";
import { getDictionary, type Locale } from "@/i18n/dictionaries";

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  const cardData = [
    {
      title: dict.Cards.test1.title,
      description: dict.Cards.test1.description,
      url: `/${lang}/test/test1`,
    },
    {
      title: dict.Cards.test2.title,
      description: dict.Cards.test2.description,
      url: `/${lang}/test/test2`,
    },
    {
      title: dict.Cards.test3.title,
      description: dict.Cards.test3.description,
      url: `/${lang}/test/test3`,
    },
  ];

  return (
    <div className={styles.page}>
      {cardData.map((card, index) => {
        return (
          <Card
            title={card.title}
            description={card.description}
            key={index}
            isHomePage={true}
            url={card.url}
          />
        );
      })}
    </div>
  );
}
```

**Important:**
- Server Component (default) - can use async/await
- Call `getDictionary(lang)` to get translations
- Access translations using dot notation: `dict.Cards.test1.title`
- Include locale in all internal URLs: `/${lang}/test/test1`

## How to Use i18n

### Accessing Translations

**In Server Components (pages, layouts):**
```typescript
const dict = await getDictionary(lang as Locale);
const title = dict.Cards.test1.title;
```

**Adding New Translations:**
1. Add keys to both `en.json` and `th.json`
2. Use the same structure in both files
3. Access with dot notation

**Example:**
```json
// en.json & th.json
{
  "NewSection": {
    "field1": "Value in English/Thai",
    "nested": {
      "field2": "Nested value"
    }
  }
}
```

```typescript
// In your page
const dict = await getDictionary(lang);
console.log(dict.NewSection.field1);
console.log(dict.NewSection.nested.field2);
```

### URL Routing

All URLs are prefixed with locale:
- Homepage: `/en` or `/th`
- Test 1: `/en/test/test1` or `/th/test/test1`
- Test 2: `/en/test/test2` or `/th/test/test2`

When creating links, always include the locale:
```typescript
<Link href={`/${lang}/test/test1`}>Test 1</Link>
```

### Switching Languages

Users can switch languages using the dropdown in the top-right corner. The language preference is saved in a cookie and persists across sessions.

## Project Structure

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx                 # Root layout (simplified)
│   ├── fonts/                     # Font files
│   └── [lang]/                    # Dynamic locale segment
│       ├── layout.tsx             # Locale-specific layout
│       ├── page.tsx               # Homepage
│       ├── page.module.css
│       └── test/                  # Test pages
│           ├── test1/
│           ├── test2/
│           └── test3/
├── components/
│   ├── card/
│   │   ├── Card.tsx
│   │   └── Card.module.css
│   ├── LanguageSelector/
│   │   ├── LanguageSelector.tsx
│   │   └── LanguageSelector.module.css
│   └── polygon/
├── i18n/
│   ├── dictionaries.ts            # Dictionary loader with types
│   └── messages/
│       ├── en.json                # English translations
│       └── th.json                # Thai translations
├── lib/
│   └── store.ts                   # Redux store
├── types/
│   ├── cardProps.types.ts
│   └── triangleProps.types.ts
└── middleware.ts                  # Locale detection & redirect
```

## Learn More

To learn more about Next.js and i18n, check out these resources:

- [Next.js Internationalization](https://nextjs.org/docs/app/building-your-application/routing/internationalization) - Official i18n guide
- [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features and API
- [App Router](https://nextjs.org/docs/app) - Next.js App Router documentation

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
