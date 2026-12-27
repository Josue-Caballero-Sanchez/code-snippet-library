"use client";

import styles from "./user-snippets-section.module.css";
import CopyButton from "../copy-button/copy-button";

type SnippetContainerProps = {
  name: string;
  description: string;
  date: Date;
  onClick(): void;
  selected?: boolean;
};

export default function SnippetContainer({
  name,
  selected,
  description,
  onClick,
  date,
}: SnippetContainerProps) {
  return (
    <div
      className={`${styles.snippet__container} ${selected ? styles.selected : ""}`}
      onClick={onClick}
    >
      <div>
        <p>{name}</p>
        <p className={styles.snippet__description}>{description}</p>
      </div>
      <div>
        <CopyButton />
        <p className={styles.snippet__date}>{date.toDateString()}</p>
      </div>
    </div>
  );
}
