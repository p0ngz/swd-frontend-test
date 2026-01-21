"use client";
import { useState } from "react";
import styles from "./page.module.css";
import {
  Triangle,
  Square,
  Rectangle,
  Circle,
  Ellipse,
  Trapezoid,
  Parallelogram,
} from "@/components/polygon/polygon";
import { Test2Translation } from "@/types/test1Props.types";

interface PageTest1ClientProps {
  translations: Test2Translation;
}
export default function PageClient({ translations }: PageTest1ClientProps) {
  const initialShapes = [
    { id: 1, component: Square },
    { id: 2, component: Circle },
    { id: 3, component: Ellipse },
    { id: 4, component: Trapezoid },
    { id: 5, component: Rectangle },
    { id: 6, component: Parallelogram },
  ];

  const [shapes, setShapes] = useState(initialShapes);
  const [isGridUp, setIsGridUp] = useState(true);

  // Move shapes left (rotate array to left)
  const moveShapeLeft = () => {
    setShapes((prev) => {
      const newShapes = [...prev];
      const first = newShapes.shift();
      if (first) newShapes.push(first);
      return newShapes;
    });
  };

  // Move shapes right (rotate array to right)
  const moveShapeRight = () => {
    setShapes((prev) => {
      const newShapes = [...prev];
      const last = newShapes.pop();
      if (last) newShapes.unshift(last);
      return newShapes;
    });
  };

  // Toggle grid position
  const togglePosition = () => {
    setIsGridUp((prev) => !prev);
  };

  // Randomize shapes
  const randomizeShapes = () => {
    setShapes((prev) => {
      const shuffled = [...prev];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled;
    });
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>{translations.title}</h1>
      <div id="control-container" className={styles.controlContainer}>
        <div
          id="left-move-shape"
          className={styles.card}
          onClick={moveShapeLeft}
          style={{ cursor: "pointer" }}
        >
          <Triangle rotateDeg={-90} />
          <div className={styles.cardDescription}>{translations.moveShape}</div>
        </div>
        <div
          id="move-position"
          className={`${styles.card} ${styles.centerCard}`}
          onClick={togglePosition}
          style={{ cursor: "pointer" }}
        >
          <Triangle rotateDeg={0} />
          <Triangle rotateDeg={180} />
          <div className={styles.cardDescription}>
            {translations.movePosition}
          </div>
        </div>
        <div
          id="right-move-shape"
          className={styles.card}
          onClick={moveShapeRight}
          style={{ cursor: "pointer" }}
        >
          <Triangle rotateDeg={90} />
          <div className={styles.cardDescription}>{translations.moveShape}</div>
        </div>
      </div>
      <div
        id="result-container"
        className={`${styles.resultContainer} ${
          isGridUp ? styles.gridUp : styles.gridDown
        }`}
      >
        {shapes.map((shape) => {
          const ShapeComponent = shape.component;
          return (
            <div
              key={shape.id}
              className={styles.shapeCard}
              onClick={randomizeShapes}
            >
              <ShapeComponent />
            </div>
          );
        })}
      </div>
    </div>
  );
}
