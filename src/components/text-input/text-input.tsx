import styles from "./text-input.module.css";

type TextInputProps = {
  placeholder?: string;
};

export default function TextInput({ placeholder }: TextInputProps) {
  return (
    <input type="text" className={styles.input} placeholder={placeholder} />
  );
}
