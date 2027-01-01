import styles from "./button.module.css";

type ButtonProps = {
  text: string;
  icon: React.ReactNode;
  onClick?: () => void;
  noOutline?: boolean;
  lightText?: boolean;
  minWidth?: string;
  disabled?: boolean;
};

export default function Button({
  text,
  icon,
  onClick,
  noOutline,
  lightText,
  minWidth,
  disabled,
}: ButtonProps) {
  return (
    <button
      className={`${styles.button} ${noOutline ? styles.no__outline : ""} ${disabled ? styles.disabled : ""}`}
      style={{
        border: noOutline ? "none" : undefined,
        color: lightText ? "var(--secondary-text-color)" : undefined,
        minWidth: minWidth ? minWidth : undefined,
      }}
      onClick={() => (!disabled && onClick !== undefined ? onClick() : "")}
    >
      {icon} {text}
    </button>
  );
}
