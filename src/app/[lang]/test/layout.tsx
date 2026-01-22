"use client";
import styles from "./layout.module.css";
import { useRouter, useParams } from "next/navigation";
import { Locale } from "@/i18n/dictionaries";

import en from "@/i18n/messages/en.json";
import th from "@/i18n/messages/th.json";

const translations = { en, th };

export default function TestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const params = useParams();
  const lang = params.lang as Locale;
  const dict = translations[lang];

  const goToHome = () => {
    router.push(`/${lang}`);
  };

  return (
    <div id="test-layout" className={styles.layoutContainer}>
      <button className={styles.homeBtn} onClick={() => goToHome()}>
        {dict.Home.homeBtn}
      </button>
      {children}
    </div>
  );
}
