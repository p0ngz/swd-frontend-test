"use client";
import { Test3Translation } from "@/types/test3Props.types";

interface PageTest3ClientProps {
  translation: Test3Translation;
}

const PageClient: React.FC<PageTest3ClientProps> = ({ translation }) => {
  return (
    <div>
      <h1>{translation.title}</h1>
      {/* Your form and table components will go here */}
    </div>
  );
};

export default PageClient;
