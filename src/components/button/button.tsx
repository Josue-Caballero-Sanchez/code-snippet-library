import styles from "./button.module.css";

type ButtonProps = {
  text: string;
  icon: React.ReactNode;
  onClick?: () => void;
  noOutline?: boolean;
  lightText?: boolean;
  minWidth?: string;
};

export default function Button({
  text,
  icon,
  onClick,
  noOutline,
  lightText,
  minWidth,
}: ButtonProps) {
  return (
    <button
      className={styles.button}
      style={{
        border: noOutline ? "none" : undefined,
        color: lightText ? "var(--secondary-text-color)" : undefined,
        minWidth: minWidth ? minWidth : undefined,
      }}
      onClick={onClick}
    >
      {icon} {text}
    </button>
  );
}
