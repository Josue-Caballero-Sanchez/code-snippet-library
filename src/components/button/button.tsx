import styles from "./button.module.css";

type ButtonProps = {
  text: string;
  icon: React.ReactNode;
  noOutline?: boolean;
  lightText?: boolean;
};

export default function Button({
  text,
  icon,
  noOutline,
  lightText,
}: ButtonProps) {
  return (
    <button
      className={styles.button}
      style={{
        border: noOutline ? "none" : undefined,
        color: lightText ? "var(--secondary-text-color)" : undefined,
      }}
    >
      {icon} {text}
    </button>
  );
}
