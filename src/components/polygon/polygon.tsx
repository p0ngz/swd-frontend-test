import type { triangleProps } from "@/types/triangleProps.types";
import styles from "./polygon.module.css";
const Triangle = ({ rotateDeg }: triangleProps) => {
  return (
    <div
      id="triangle"
      className={styles.triangle}
      style={{ transform: `rotate(${rotateDeg}deg)` }}
    ></div>
  );
};

const Square = () => {
  return <div id="square" className={`polygon ${styles.square}`}></div>;
};
const Rectangle = () => {
  return <div id="rectangle" className={`polygon  ${styles.rectangle}`}></div>;
};

const Circle = () => {
  return <div id="circle" className={`polygon ${styles.circle}`}></div>;
};

const Ellipse = () => {
  return <div id="ellipse" className={`polygon ${styles.ellipse}`}></div>;
};

const Trapezoid = () => {
  return <div id="trapezoid" className={`polygon ${styles.trapezoid}`}></div>;
};

const Parallelogram = () => {
  return (
    <div id="parallelogram" className={`polygon ${styles.parallelogram}`}></div>
  );
};

export {
  Triangle,
  Square,
  Rectangle,
  Circle,
  Ellipse,
  Trapezoid,
  Parallelogram,
};
