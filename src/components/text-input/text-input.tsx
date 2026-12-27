import styles from "./text-input.module.css";
import { useEffect, useRef } from "react";

type TextInputProps = {
  placeholder?: string;
  fontSize?: string;
  fontWeight?: string;
  border?: string;
  padding?: string;
  focus?: boolean;
  onClickOutside?: () => void;
  onPressEnter?: (param1?: any) => void;
};

export default function TextInput({
  placeholder,
  fontSize,
  fontWeight,
  border,
  padding,
  focus,
  onClickOutside,
  onPressEnter,
}: TextInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!onClickOutside) return;

    function handlePointerDown(event: PointerEvent) {
      if (!inputRef.current?.contains(event.target as Node)) {
        onClickOutside?.();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown, true);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown, true);
    };
  }, [onClickOutside]);

  return (
    <input
      ref={inputRef}
      type="text"
      className={styles.input}
      placeholder={placeholder}
      size={10}
      style={{
        fontSize: fontSize,
        fontWeight: fontWeight,
        border: border,
        padding: padding,
      }}
      autoFocus={focus}
      onKeyDown={(e) => {
        if (e.key === "Enter") onPressEnter?.(e.currentTarget.value);
      }}
    />
  );
}
