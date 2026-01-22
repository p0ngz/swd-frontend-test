import { ReactNode } from "react";

export interface CardProps {
  title?: string;
  description?: string;
  isHomePage: boolean;
  url?: string;
  children?: ReactNode;
}
