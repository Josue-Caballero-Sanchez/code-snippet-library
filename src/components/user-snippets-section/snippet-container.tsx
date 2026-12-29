"use client";

import styles from "./user-snippets-section.module.css";
import CopyButton from "../copy-button/copy-button";
import { Star } from "lucide-react";

type SnippetContainerProps = {
  name: string;
  description: string;
  date: Date;
  onClick(): void;
  selected?: boolean;
  isFavorite: boolean;
};

export default function SnippetContainer({
  name,
  selected,
  description,
  onClick,
  date,
  isFavorite,
}: SnippetContainerProps) {
  return (
    <div
      className={`${styles.snippet__container} ${selected ? styles.selected : ""}`}
      onClick={onClick}
    >
      <div>
        <p className={styles.snippet__title__container}>
          {isFavorite && <Star size={16} color="#FBBF24" fill="#FBBF24" />}{" "}
          {name}
        </p>
        <p className={styles.snippet__description}>{description}</p>
      </div>
      <div>
        <CopyButton />
        <p className={styles.snippet__date}>{date.toDateString()}</p>
      </div>
    </div>
  );
}
