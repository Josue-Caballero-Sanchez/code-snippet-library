"use client";
import styles from "./snippets-left-sidebar.module.css";
import { Trash } from "lucide-react";

type SnippetsSidebarButtonProps = {
  icon: React.ReactNode;
  text: string;
  secondaryTextColor?: boolean;
  selected?: boolean;
  handleClick(): void;
  deletable?: boolean;
  onIconClick?: () => void;
};

export default function SnippetsSidebarButton({
  icon,
  text,
  secondaryTextColor,
  selected,
  handleClick,
  deletable,
  onIconClick,
}: SnippetsSidebarButtonProps) {
  return (
    <button
      className={`${secondaryTextColor ? styles.secondary__text__color : ""} ${selected ? styles.selected : ""}`}
      onClick={handleClick}
    >
      <span className={styles.button__span}>
        {icon} {text}
      </span>
      {deletable && (
        <Trash
          onClick={(event) => {
            event.stopPropagation();
            onIconClick?.();
          }}
          className={styles.trash__icon}
          size={16}
        />
      )}
    </button>
  );
}
