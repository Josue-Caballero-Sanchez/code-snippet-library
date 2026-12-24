import styles from "./snippets-left-sidebar.module.css";
import { CodeXml, Star, Trash, Plus } from "lucide-react";
import Button from "./button";

export default function SnippetsLeftSidebar() {
  return (
    <div className={styles.main__container}>
      <h1>Snippy</h1>
      <div className={styles.section__container}>
        <Button
          icon={<CodeXml size="16" />}
          text="All Snippets"
          selected={true}
        />
        <Button icon={<Star size="16" color="#FBBF24" />} text="Favorites" />
        <Button icon={<Trash size="16" color="#F87171" />} text="Trash" />
      </div>

      <div
        className={`${styles.section__container} ${styles.margin__top__200}`}
      >
        <p className={styles.label}>Folders</p>
        <Button
          icon={<Plus size="16" />}
          text="New Folder"
          secondaryTextColor={true}
        />
      </div>

      <div
        className={`${styles.section__container} ${styles.margin__top__200}`}
      >
        <p className={styles.label}>Tags</p>
        <Button
          icon={<Plus size="16" />}
          text="New Tag"
          secondaryTextColor={true}
        />
      </div>
    </div>
  );
}
