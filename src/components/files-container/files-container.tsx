"use client";

import styles from "./files-container.module.css";
import { Trash } from "lucide-react";

type FilesContainerProps = {
  name: string;
  id: string;
  setName(text: string, id: string): void;
  handleDelete(): void;
};

export default function FilesContainer({
  name,
  id,
  setName,
  handleDelete,
}: FilesContainerProps) {
  return (
    <div className={styles.file__main__container}>
      <input
        className={styles.file__container}
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value, id)}
        size={Math.max(name.length - 3, 1)}
      ></input>
      <Trash className={styles.trash__icon} size={16} onClick={handleDelete} />
    </div>
  );
}
