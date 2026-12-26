"use client";
import styles from "./dropdown-button.module.css";
import { ChevronDown } from "lucide-react";
import { useState, useEffect, useRef } from "react";

type DropdownButtonProps = {
  dropdownOptions: string[];
  selectedDropdownOption: string;
  setSelectedDropDownOption(option: string): void;
  inquiryError: boolean;
};

export default function DropdownButton({
  dropdownOptions,
  selectedDropdownOption,
  setSelectedDropDownOption,
  inquiryError,
}: DropdownButtonProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  function handleDropdownButtonClick() {
    setIsDropdownOpen(!isDropdownOpen);
  }

  function handleDropdownOptionClick(itemName: string) {
    setSelectedDropDownOption(itemName);
    setIsDropdownOpen(false);
  }

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    }

    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);

  return (
    <div className={styles.dropdown__wrapper} ref={dropdownRef}>
      <button
        onClick={handleDropdownButtonClick}
        className={`${inquiryError ? styles.input__error__button : styles.dropdown__button}`}
        type="button"
      >
        <p>{selectedDropdownOption}</p>
        <ChevronDown
          size={18}
          className={`${styles.dropdown__icon} ${isDropdownOpen ? styles.active : ""}`}
        />
      </button>

      <div
        className={`${styles.popup__container} ${isDropdownOpen ? styles.popup__open : ""}`}
      >
        {dropdownOptions.map((option, index) => (
          <p key={index} onClick={() => handleDropdownOptionClick(option)}>
            {option}
          </p>
        ))}
      </div>
    </div>
  );
}
