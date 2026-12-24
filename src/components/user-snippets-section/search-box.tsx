"use client";

import { Search } from "lucide-react";
import styles from "./user-snippets-section.module.css";

export default function SearchBox() {
  return (
    <label className={styles.search__container}>
      <Search size={16} className={styles.search__icon} aria-hidden="true" />
      <input type="text" placeholder="Search Snippets" />
    </label>
  );
}
