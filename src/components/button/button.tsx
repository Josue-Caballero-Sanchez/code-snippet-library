import styles from "./button.module.css";

type ButtonProps = {
  text: string;
  icon: React.ReactNode;
};

export default function Button({ text, icon }: ButtonProps) {
  return (
    <button className={styles.button}>
      {icon} {text}
    </button>
  );
}
