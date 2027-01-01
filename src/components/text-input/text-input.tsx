import styles from "./text-input.module.css";
import { useEffect, useRef, useState } from "react";

type TextInputProps = {
  placeholder?: string;
  fontSize?: string;
  fontWeight?: string;
  border?: string;
  padding?: string;
  focus?: boolean;
  onClickOutside?: () => void;
  onPressEnter?: (param1?: any) => void;
  controlledValue?: string;
  setControlledValue?: (value: string) => void;
  disabled?: boolean;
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
  controlledValue,
  setControlledValue,
  disabled,
}: TextInputProps) {
  const [internalValue, setInternalValue] = useState<string>("");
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
      className={`${styles.input} ${disabled ? styles.disabled : ""}`}
      placeholder={placeholder}
      size={10}
      disabled={disabled}
      style={{
        fontSize: fontSize,
        fontWeight: fontWeight,
        border: border,
        padding: padding,
      }}
      autoFocus={focus}
      onKeyDown={(event) => {
        if (event.key === "Enter") onPressEnter?.(event.currentTarget.value);
      }}
      value={controlledValue !== undefined ? controlledValue : internalValue}
      onChange={(event) =>
        controlledValue !== undefined
          ? setControlledValue?.(event.target.value)
          : setInternalValue(event.target.value)
      }
    />
  );
}
