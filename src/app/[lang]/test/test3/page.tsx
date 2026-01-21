import { getDictionary, type Locale } from "@/i18n/dictionaries";
import PageClient from "./pageClient";

export default async function Test3Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  const translation = {
    title: dict.FormTable.title,
    formData: dict.FormTable.formData,
    table: dict.Table,
  };
  return <PageClient translation={translation} />;
}
