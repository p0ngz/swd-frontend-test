"use client";
import styles from "./Card.module.css";
import type { CardProps } from "@/types/cardProps.types";
import { useRouter } from "next/navigation";

const Card = ({ title, description, isHomePage = false, url, children }: CardProps) => {
  const cardClassName = `${styles.card} ${isHomePage ? styles.homepageCard : styles.standardCard} `;
  const router = useRouter();
  const goToPage = (url: string) => {
    router.push(url);
  };
  return (
    <div
      className={cardClassName}
      onClick={() => isHomePage && url && goToPage(url)}
    >
      {isHomePage && (
        <div className={styles.cardContainer}>
          <div className={styles.contentContainer}>
            <h6 className={styles.cardTitle}>{title}</h6>
            <p className={styles.cardDescription}>{description}</p>
          </div>
        </div>
      )}
      {children}
    </div>
  );
};
export default Card;
