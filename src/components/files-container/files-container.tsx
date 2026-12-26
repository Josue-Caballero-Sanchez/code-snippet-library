"use client";

import { useState } from "react";
import styles from "./files-container.module.css";

export default function FilesContainer() {
  const [text, setText] = useState("File 1");

  return (
    <input
      className={styles.file__container}
      type="text"
      value={text}
      onChange={(e) => setText(e.target.value)}
      size={Math.max(text.length - 5, 1)}
    ></input>
  );
}
