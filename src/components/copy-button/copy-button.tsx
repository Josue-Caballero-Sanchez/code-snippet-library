"use client";

import styles from "./copy-button.module.css";
import { Copy, CheckCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type CopyButtonProps = {
  padding?: string;
  text: string;
  fileName: string;
};

export default function CopyButton({
  padding,
  text,
  fileName,
}: CopyButtonProps) {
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

    if (copied) {
      return;
    }

    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  }

  return (
    <button
      onClick={(event) => {
        handleCopyButtonClick(event);
        toast.success(`Copied ${fileName} file to clipboard`);
      }}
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
