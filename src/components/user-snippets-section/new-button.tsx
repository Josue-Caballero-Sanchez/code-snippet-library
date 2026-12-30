import { Plus } from "lucide-react";
import styles from "./user-snippets-section.module.css";

type NewButtonProps = {
  onClick(): void;
  text: string;
  showIcon: boolean;
  isTrashButton: boolean;
};

export default function NewButton({
  onClick,
  text,
  showIcon,
  isTrashButton,
}: NewButtonProps) {
  return (
    <button
      className={isTrashButton ? styles.trash__button : ""}
      onClick={onClick}
    >
      {showIcon && <Plus size={16} />} {text}
    </button>
  );
}
