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
    button: dict.FormTable.button,
    table: dict.Table,
    validation: dict.Validation,
  };
  return <PageClient translation={translation} />;
}
