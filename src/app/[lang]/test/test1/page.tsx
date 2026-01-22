import { getDictionary, type Locale } from "@/i18n/dictionaries";
import PageClient from "./pageClient";

export default async function Test1Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  const translations = {
    title: dict.Layout.title,
    moveShape: dict.Layout.moveShape,
    movePosition: dict.Layout.movePosition,
  };

  return <PageClient translations={translations} />;
}
