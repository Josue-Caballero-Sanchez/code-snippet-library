import styles from "./text-input.module.css";

type TextInputProps = {
  placeholder?: string;
  fontSize?: string;
  fontWeight?: string;
};

export default function TextInput({
  placeholder,
  fontSize,
  fontWeight,
}: TextInputProps) {
  return (
    <input
      type="text"
      className={styles.input}
      placeholder={placeholder}
      style={{ fontSize: fontSize, fontWeight: fontWeight }}
    />
  );
}
