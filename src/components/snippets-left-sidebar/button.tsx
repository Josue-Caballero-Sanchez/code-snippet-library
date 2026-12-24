"use client";
import styles from "./snippets-left-sidebar.module.css";

type ButtonProps = {
  icon: React.ReactNode;
  text: string;
  secondaryTextColor?: boolean;
  selected?: boolean;
};

export default function Button({
  icon,
  text,
  secondaryTextColor,
  selected,
}: ButtonProps) {
  return (
    <button
      className={`${secondaryTextColor ? styles.secondary__text__color : ""} ${selected ? styles.selected : ""}`}
    >
      {icon} {text}
    </button>
  );
}
