"use client";

import styles from "./snippet-inputs-section.module.css";
import DropDownButton from "../dropdown-button/dropdown-button";
import TextInput from "../text-input/text-input";
import CopyButton from "../copy-button/copy-button";
import Button from "../button/button";
import { Star, Trash, Plus, Type } from "lucide-react";
import FilesContainer from "../files-container/files-container";
import CodeEditor from "../code-editor/code-editor";
import SearchableDropdown from "../searchable-dropdown/searchable-dropdown";
import { OnMount } from "@monaco-editor/react";
import { useState } from "react";

type FileItem = {
  id: string;
  name: string;
};

const DEFAULT_CODE_EDITOR_LANGUAGE = "plaintext";

export default function SnippetInputsSection() {
  const [supportedLanguages, setSupportedLanguages] = useState<string[]>([]);
  const [codeEditorLanguage, setCodeEditorLanguage] = useState(
    DEFAULT_CODE_EDITOR_LANGUAGE,
  );
  const [codeValue, setCodeValue] = useState("");
  const [codeEditor, setCodeEditor] = useState<Parameters<OnMount>[0] | null>(
    null,
  );
  const [files, setFiles] = useState<FileItem[]>([
    { id: "file1", name: "File 1" },
  ]);

  function handleCodeEditorMount(
    editor: Parameters<OnMount>[0] | null,
    monaco: Parameters<OnMount>[1],
  ): void {
    setCodeEditor(editor);

    const registered = monaco.languages.getLanguages();
    let languages = registered
      .filter((lang: any) => Boolean(lang.id) && !lang.id.includes("."))
      .sort((a: any, b: any) => {
        if (a.id === "plaintext") return -1;
        if (b.id === "plaintext") return 1;

        const labelA = a.aliases?.[0] ?? a.id;
        const labelB = b.aliases?.[0] ?? b.id;
        return labelA.localeCompare(labelB);
      });
    setSupportedLanguages(languages.map((lang: any) => lang.id));
  }

  function handleFormatButtonClick(): void {
    if (codeEditor) {
      codeEditor.getAction("editor.action.formatDocument")?.run();
    }
  }

  function handleCodeEditorLanguageChange(value: string): void {
    setCodeEditorLanguage(value);
  }

  function handleFileNameChange(text: string, fileId: string): void {
    setFiles((prevFiles) =>
      prevFiles.map((file) =>
        file.id === fileId ? { ...file, name: text } : file,
      ),
    );
  }

  function handleAddFileClick(): void {
    setFiles((prevFiles) => {
      const nextId = String(prevFiles.length + 1);
      return [
        ...prevFiles,
        { id: crypto.randomUUID(), name: `File ${nextId}` },
      ];
    });
  }

  function handleDeleteFileClick(fileId: string): void {
    if (files.length <= 1) {
      return;
    }

    function isInteger(str: string): boolean {
      return /^[+-]?\d+$/.test(str);
    }

    const newFiles = files.filter((file) => file.id !== fileId);

    for (let i = 0; i < newFiles.length; i++) {
      const splitFileName = newFiles[i].name.split(" ");

      if (
        splitFileName[0] === "File" &&
        isInteger(splitFileName[1]) &&
        splitFileName.length === 2 &&
        Number(splitFileName[1]) !== i + 1
      ) {
        newFiles[i].name = `File ${i + 1}`;
      }
    }

    setFiles(newFiles);
  }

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
            <div className={styles.horizontal__container}>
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
        <div className={styles.files__header__container}>
          <div className={styles.files__container}>
            {files.map((file) => (
              <FilesContainer
                key={file.id}
                name={file.name}
                id={file.id}
                setName={handleFileNameChange}
                handleDelete={() => handleDeleteFileClick(file.id)}
              />
            ))}
            <Button
              icon={<Plus size={16} />}
              onClick={handleAddFileClick}
              text="Add File"
              noOutline={true}
              lightText={true}
              minWidth="10rem"
            />
          </div>
          <div className={styles.code__editor__buttons__container}>
            <Button
              icon={<Type size={16} />}
              text="Format"
              lightText={true}
              onClick={handleFormatButtonClick}
            ></Button>
            <SearchableDropdown
              options={supportedLanguages}
              value={codeEditorLanguage}
              onChange={handleCodeEditorLanguageChange}
              placeholder="Select an option"
              searchPlaceholder="Search"
            />
          </div>
        </div>
        <CodeEditor
          language={codeEditorLanguage}
          code={codeValue}
          setCode={setCodeValue}
          onMount={handleCodeEditorMount}
        />
      </div>
    </div>
  );
}
