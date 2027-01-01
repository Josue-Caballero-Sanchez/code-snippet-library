"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./files-container.module.css";
import { EllipsisVertical, Pencil, Trash } from "lucide-react";

type FilesContainerProps = {
  name: string;
  id: string;
  setName(text: string, id: string): void;
  handleDelete(): void;
  onClick(fileId: string): void;
  selected: boolean;
  disabled?: boolean;
};

export default function FilesContainer({
  name,
  id,
  setName,
  handleDelete,
  onClick,
  selected,
  disabled,
}: FilesContainerProps) {
  const [menuPosition, setMenuPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const input = inputRef.current;
    if (isEditing && input) {
      input.focus();
      input.scrollLeft = input.scrollWidth;
    }
  }, [isEditing]);

  useEffect(() => {
    if (!menuPosition) return;

    const close = () => setMenuPosition(null);
    const handlePointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) close();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", close);
    window.addEventListener("scroll", close, true);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", close);
      window.removeEventListener("scroll", close, true);
    };
  }, [menuPosition]);

  return (
    <div
      className={`${styles.file__main__container} ${selected ? styles.selected : ""}`}
      onClick={() => {
        if (isEditing) return;
        onClick(id);
      }}
    >
      <input
        ref={inputRef}
        className={`${styles.file__container} ${isEditing ? styles.editing : ""}`}
        type="text"
        value={name}
        readOnly={!isEditing}
        onChange={(event) => setName(event.target.value, id)}
        size={Math.max(name.length - 3, 1)}
        onMouseDown={(event) => {
          if (!isEditing) {
            event.preventDefault();
            (document.activeElement as HTMLElement | null)?.blur();
          }
        }}
        onBlur={() => setIsEditing(false)}
        onKeyDown={(event) => {
          if (event.key === "Enter") event.currentTarget.blur();
        }}
      />

      <div ref={menuRef} onClick={(event) => event.stopPropagation()}>
        {!disabled && (
          <button
            type="button"
            className={styles.menu__button}
            aria-label={`Options for ${name}`}
            aria-expanded={menuPosition !== null}
            onClick={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              setMenuPosition((open) =>
                open ? null : { top: rect.bottom + 4, left: rect.left },
              );
            }}
          >
            <EllipsisVertical size={16} />
          </button>
        )}

        {menuPosition && (
          <div className={styles.menu} style={menuPosition}>
            <button
              type="button"
              onClick={() => {
                setMenuPosition(null);
                setIsEditing(true);
              }}
            >
              <Pencil size={14} /> Edit
            </button>
            <button
              type="button"
              className={styles.delete__option}
              onClick={() => {
                setMenuPosition(null);
                handleDelete();
              }}
            >
              <Trash size={14} /> Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
