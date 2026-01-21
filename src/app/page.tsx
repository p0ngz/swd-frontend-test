import Image from "next/image";
import styles from "./page.module.css";
import Card from "../components/card/Card";
const cardData = [
  {
    title: "แบบทดสอบตอนที่ 1",
    description: "การจัดการหน้าเว็บ",
    url: "/test/test1",
  },
  {
    title: "แบบทดสอบตอนที่ 2",
    description: "การเชื่อมต่อ API",
    url: "/test/test2",
  },
  {
    title: "แบบทดสอบตอนที่ 3",
    description: "การจัดการหน้าฟอร์ม",
    url: "/test/test3",
  },
];
export default function Home() {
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
