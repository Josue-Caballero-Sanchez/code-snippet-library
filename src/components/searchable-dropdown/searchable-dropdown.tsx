"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Check, ChevronDown, Search } from "lucide-react";
import styles from "./searchable-dropdown.module.css";

export type DropdownOption = {
  id: string;
  name: string;
};

type SharedProps = {
  options: string[] | DropdownOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  padding?: string;
  secondaryTextOn?: string;
  disabled?: boolean;
};

// `multiple` decides the types of `value` and `onChange`.
// Values are ids for object options, or the strings themselves.
type SearchableDropdownProps = SharedProps &
  (
    | { multiple?: false; value: string; onChange(option: string): void }
    | { multiple: true; value: string[]; onChange(options: string[]): void }
  );

export default function SearchableDropdown(props: SearchableDropdownProps) {
  const {
    options,
    value,
    placeholder = "Select an option",
    searchPlaceholder = "Search",
    padding,
    secondaryTextOn,
    disabled,
  } = props;

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [pickedIndices, setPickedIndices] = useState<number[]>([]);

  const [opensUp, setOpensUp] = useState(false);

  const popupRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listId = useId();

  // Before the browser paints, position the menu so nothing cuts it off
  useLayoutEffect(() => {
    function position() {
      const wrapper = wrapperRef.current;
      const popup = popupRef.current;
      if (!wrapper || !popup) return;

      // The visible area: the window, narrowed by any parent that clips
      let left = 0;
      let top = 0;
      let right = document.documentElement.clientWidth;
      let bottom = window.innerHeight;

      for (let el = wrapper.parentElement; el; el = el.parentElement) {
        if (el === document.body || el === document.documentElement) break;
        const { overflowX, overflowY } = getComputedStyle(el);
        const box = el.getBoundingClientRect();
        if (overflowX !== "visible") {
          left = Math.max(left, box.left);
          right = Math.min(right, box.right);
        }
        if (overflowY !== "visible") {
          top = Math.max(top, box.top);
          bottom = Math.min(bottom, box.bottom);
        }
      }

      const gap = 8;
      const rect = wrapper.getBoundingClientRect();
      popup.style.maxWidth = `${right - left - gap * 2}px`;
      const width = popup.offsetWidth;
      const maxX = right - gap - width;

      // Line up with the button's left edge if it fits, otherwise its right edge
      const preferred = rect.left <= maxX ? rect.left : rect.right - width;
      const x = Math.max(left + gap, Math.min(preferred, maxX));
      popup.style.left = `${x - rect.left}px`;

      const spaceBelow = bottom - rect.bottom;
      setOpensUp(
        popup.offsetHeight + gap > spaceBelow && rect.top - top > spaceBelow,
      );
    }

    position();
    window.addEventListener("resize", position);
    return () => window.removeEventListener("resize", position);
  }, [isOpen, options, value, query]);

  // Focus the search box without letting the browser scroll the page to it
  useEffect(() => {
    if (isOpen) searchRef.current?.focus({ preventScroll: true });
  }, [isOpen]);

  // Turn both kinds of option into { id, name }
  const isStringOptions =
    options.length === 0 || typeof options[0] === "string";
  const items: DropdownOption[] = (options as (string | DropdownOption)[]).map(
    (option) =>
      typeof option === "string" ? { id: option, name: option } : option,
  );

  // Keep each option's original position so duplicate names stay separate
  const filtered = items
    .map((item, index) => ({ ...item, index }))
    .filter(({ name }) =>
      name.toLowerCase().includes(query.trim().toLowerCase()),
    );

  const selectedValues = Array.isArray(value) ? value : value ? [value] : [];

  // Match each selected value to a position, preferring the ones you picked
  const selected = new Set<number>();
  for (const id of selectedValues) {
    const index =
      pickedIndices.find((i) => items[i]?.id === id && !selected.has(i)) ??
      items.findIndex((item, i) => item.id === id && !selected.has(i));
    if (index !== -1) selected.add(index);
  }

  // Show names, never raw ids
  const selectedText = selectedValues
    .map(
      (id) =>
        items.find((item) => item.id === id)?.name ??
        (isStringOptions ? id : ""),
    )
    .filter(Boolean)
    .join(", ");

  const useSecondaryText =
    secondaryTextOn !== undefined && selectedValues.includes(secondaryTextOn);

  function open() {
    setQuery("");
    setActiveIndex(Array.from(selected)[0] ?? 0);
    setIsOpen(true);
  }

  function close() {
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  function select(id: string, index: number) {
    if (props.multiple) {
      // Toggle the option and leave the menu open
      const next = new Set(selected);
      if (next.has(index)) next.delete(index);
      else next.add(index);

      const indices = Array.from(next);
      setPickedIndices(indices);
      props.onChange(indices.map((i) => items[i].id));
    } else {
      setPickedIndices([index]);
      props.onChange(id);
      close();
    }
  }

  useEffect(() => {
    if (!isOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Keep the highlighted option in view when using the arrow keys
  useEffect(() => {
    if (!isOpen) return;
    listRef.current?.children[activeIndex]?.scrollIntoView({
      block: "nearest",
    });
  }, [activeIndex, isOpen]);

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((i) => Math.max(Math.min(i + 1, filtered.length - 1), 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      const active = filtered[activeIndex];
      if (active) select(active.id, active.index);
    } else if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "Tab") {
      setIsOpen(false);
    }
  }

  return (
    <div className={styles.wrapper} ref={wrapperRef}>
      <button
        ref={triggerRef}
        type="button"
        className={`${styles.trigger} ${disabled ? styles.disabled__trigger : ""}`}
        onClick={() => !disabled && (isOpen ? setIsOpen(false) : open())}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        style={{ padding: padding }}
      >
        <span
          className={`${styles.trigger__text} ${useSecondaryText ? styles.secondary__text : ""} ${disabled ? styles.disabled : ""}`}
        >
          {selectedText || placeholder}
        </span>
        <ChevronDown
          size={16}
          className={`${styles.chevron} ${isOpen ? styles.chevron__open : ""} ${disabled ? styles.disabled : ""}`}
        />
      </button>

      <div
        ref={popupRef}
        className={`${styles.popup} ${opensUp ? styles.open__up : styles.open__down} ${isOpen ? styles.popup__open : ""}`}
      >
        <div className={styles.search}>
          <Search size={16} />
          <input
            ref={searchRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={
              filtered[activeIndex] ? `${listId}-${activeIndex}` : undefined
            }
            aria-label={searchPlaceholder}
            placeholder={searchPlaceholder}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleKeyDown}
          />
        </div>

        <ul
          className={styles.list}
          id={listId}
          role="listbox"
          aria-multiselectable={props.multiple}
          ref={listRef}
        >
          {filtered.map(({ id, name, index: optionIndex }, index) => (
            <li
              key={optionIndex}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={selected.has(optionIndex)}
              className={`${styles.option} ${index === activeIndex ? styles.option__active : ""}`}
              // Keeps focus in the search box so the keyboard still works
              onMouseDown={(e) => e.preventDefault()}
              onMouseMove={() => setActiveIndex(index)}
              onClick={() => select(id, optionIndex)}
            >
              {name}
              {selected.has(optionIndex) && <Check size={16} />}
            </li>
          ))}
        </ul>

        {filtered.length === 0 && (
          <p className={styles.empty}>No matches for “{query}”</p>
        )}
      </div>
    </div>
  );
}
