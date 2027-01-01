"use client";

import styles from "./copy-button.module.css";
import { Copy, CheckCheck } from "lucide-react";
import { useState } from "react";

type CopyButtonProps = {
  padding?: string;
  text: string;
};

export default function CopyButton({ padding, text }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopyButtonClick(
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ) {
    event.stopPropagation();

    try {
      await window.navigator.clipboard.writeText(text);
    } catch (error) {
      console.error(error);
    }

    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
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
