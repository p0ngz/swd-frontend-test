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

