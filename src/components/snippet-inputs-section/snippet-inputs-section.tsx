"use client";

import styles from "./snippet-inputs-section.module.css";
import DropDownButton from "../dropdown-button/dropdown-button";
import TextInput from "../text-input/text-input";
import CopyButton from "../copy-button/copy-button";
import Button from "../button/button";
import { Star, Trash, Plus } from "lucide-react";
import FilesContainer from "../files-container/files-container";
import CodeEditor from "../code-editor/code-editor";

export default function SnippetInputsSection() {
  return (
    <div className={styles.main__container}>
      <div className={styles.top__container}>
        <div className={styles.title__container}>
          <TextInput placeholder="Untitled Snippet" />
          <div className={styles.title__buttons__container}>
            <Button text="Favorite" icon={<Star size={16} color="#FBBF24" />} />
            <Button
              text="Move to Trash"
              icon={<Trash size={16} color="#F87171" />}
            />
            <CopyButton />
          </div>
        </div>

        <div className={styles.description__container}>
          <div className={styles.horizontal__container}>
            <p>Description</p>
            <TextInput
              fontSize="1.4rem"
              fontWeight="400"
              placeholder="Add a description"
            />
          </div>
          <div className={styles.folder__and__tags__container}>
            <div
              className={`${styles.horizontal__container} ${styles.padding__top__0}`}
            >
              <p>Folder</p>
              <DropDownButton
                dropdownOptions={["Folder 1", "Folder 2"]}
                selectedDropdownOption="Folder 1"
                setSelectedDropDownOption={() => {}}
                inquiryError={false}
              />
            </div>
            <div
              className={`${styles.horizontal__container} ${styles.padding__top__0}`}
            >
              <p>Tags</p>
              <TextInput
                fontSize="1.4rem"
                fontWeight="400"
                placeholder="+ Add tag"
              />
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottom__container}>
        <div className={styles.files__container}>
          <FilesContainer />
          <Button
            icon={<Plus size={16} />}
            text="Add File"
            noOutline={true}
            lightText={true}
          />
        </div>
        <CodeEditor />
      </div>
    </div>
  );
}
