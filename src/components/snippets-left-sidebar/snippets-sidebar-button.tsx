"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./snippets-left-sidebar.module.css";
import { Ellipsis, Pencil, Trash } from "lucide-react";

type SnippetsSidebarButtonProps = {
  icon: React.ReactNode;
  text: string;
  secondaryTextColor?: boolean;
  selected?: boolean;
  handleClick(): void;
  onRename?(name: string): void;
  onDelete?(): void;
};

export default function SnippetsSidebarButton({
  icon,
  text,
  secondaryTextColor,
  selected,
  handleClick,
  onRename,
  onDelete,
}: SnippetsSidebarButtonProps) {
  const [menu, setMenu] = useState<{ top: number; left: number } | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const cancelled = useRef(false);
  const hasMenu = Boolean(onRename && onDelete);

  useEffect(() => {
    if (!menu) return;

    const close = () => setMenu(null);
    const onPointerDown = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) close();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", close);
    window.addEventListener("scroll", close, true);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", close);
      window.removeEventListener("scroll", close, true);
    };
  }, [menu]);

  if (isEditing) {
    return (
      <input
        className={styles.rename__input}
        defaultValue={text}
        aria-label={`Rename ${text}`}
        autoFocus
        onKeyDown={(e) => {
          if (e.key === "Escape") cancelled.current = true;
          if (e.key === "Enter" || e.key === "Escape") e.currentTarget.blur();
        }}
        onBlur={(e) => {
          const name = e.currentTarget.value.trim();
          if (!cancelled.current && name && name !== text) onRename?.(name);
          cancelled.current = false;
          setIsEditing(false);
        }}
      />
    );
  }

  return (
    <div className={styles.row}>
      <button
        type="button"
        className={`${styles.row__main} ${hasMenu ? styles.has__menu : ""} ${secondaryTextColor ? styles.secondary__text__color : ""} ${selected ? styles.selected : ""} ${menu !== null ? styles.has__menu__open : ""}`}
        onClick={handleClick}
      >
        <span className={styles.button__span}>
          {icon} {text}
        </span>
      </button>

      {hasMenu && (
        <div ref={menuRef}>
          <button
            type="button"
            className={styles.menu__button}
            aria-label={`Options for ${text}`}
            aria-expanded={menu !== null}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              setMenu((open) =>
                open ? null : { top: rect.bottom + 4, left: rect.left },
              );
            }}
          >
            <Ellipsis size={16} />
          </button>

          {menu && (
            <div className={styles.menu} style={menu}>
              <button
                type="button"
                onClick={() => {
                  setMenu(null);
                  setIsEditing(true);
                }}
              >
                <Pencil size={14} /> Edit
              </button>
              <button
                type="button"
                className={styles.delete__option}
                onClick={() => {
                  setMenu(null);
                  onDelete?.();
                }}
              >
                <Trash size={14} /> Delete
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
