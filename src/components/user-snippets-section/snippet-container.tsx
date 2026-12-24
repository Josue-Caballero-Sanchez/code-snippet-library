"use client";

import styles from "./user-snippets-section.module.css";
import CopyButton from "../copy-button/copy-button";

type SnippetContainerProps = {
  selected?: boolean;
};

export default function SnippetContainer({ selected }: SnippetContainerProps) {
  return (
    <div
      className={`${styles.snippet__container} ${selected ? styles.selected : ""}`}
    >
      <div>
        <p>Untitled Snippet</p>
        <p className={styles.snippet__description}>No description</p>
      </div>
      <div>
        <CopyButton />
        <p className={styles.snippet__date}>12/24/2026</p>
      </div>
    </div>
  );
}
