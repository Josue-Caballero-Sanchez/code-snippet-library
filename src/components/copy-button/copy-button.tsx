"use client";

import styles from "./copy-button.module.css";
import { Copy, CheckCheck } from "lucide-react";
import { useState } from "react";

type CopyButtonProps = {
  padding?: string;
};

export default function CopyButton({ padding }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  function handleCopyButtonClick(
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ) {
    event.stopPropagation();

    if (copied) {
      return;
    }

    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  }

  return (
    <button
      onClick={(event) => handleCopyButtonClick(event)}
      className={`${styles.snippet__copy__button} ${copied ? styles.copied : ""}`}
      style={{ padding: padding }}
    >
      <span className={styles.labels}>
        <span className={styles.label} aria-hidden={copied}>
          <Copy size={16} />
          Copy
        </span>
        <span className={styles.label} aria-hidden={!copied}>
          <CheckCheck size={16} />
          Copied
        </span>
      </span>
    </button>
  );
}
