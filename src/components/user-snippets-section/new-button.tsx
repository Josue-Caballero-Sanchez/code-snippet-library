import styles from "./user-snippets-section.module.css";
import { Plus } from "lucide-react";

type NewButtonProps = {
  onClick(): void;
};

export default function NewButton({ onClick }: NewButtonProps) {
  return (
    <button onClick={onClick}>
      <Plus className={styles.new__button__icon} size={16} /> New
    </button>
  );
}
