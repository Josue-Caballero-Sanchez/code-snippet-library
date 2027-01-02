"use client";

import styles from "./snippet-inputs-section.module.css";
import TextInput from "../text-input/text-input";
import CopyButton from "../copy-button/copy-button";
import Button from "../button/button";
import { Star, Trash, Plus, Type, RotateCcw } from "lucide-react";
import FilesContainer from "../files-container/files-container";
import CodeEditor from "../code-editor/code-editor";
import SearchableDropdown from "../searchable-dropdown/searchable-dropdown";
import { OnMount } from "@monaco-editor/react";
import { useState } from "react";
import {
  FolderType,
  SnippetType,
} from "../client-dashboard-components/client-dashboard-components";
import { dexieDb } from "@/lib/db";
import { toast } from "sonner";

type SnippetInputsSectionProps = {
  selectedSnippet: string | null;
  setSelectedSnippet(item: string | null): void;
  selectedSnippetInfo: SnippetType | null;
  updateSelectedSnippet(updates: Partial<SnippetType>): void;
  folders: FolderType[];
  tags: FolderType[];
  statusText: string;
  selectedFile: string;
  setSelectedFile(fileId: string): void;
  selectedSnippetLeftSidebarButton: string;
  setUserSnippets: React.Dispatch<React.SetStateAction<SnippetType[] | null>>;
  selectedFileName: string;
};

export type FileItem = {
  id: string;
  name: string;
};

const NO_FOLDER_TEXT = "No folder";
const NO_TAGS_TEXT = "No tags";
const DEFAULT_CODE_EDITOR_LANGUAGE = "plaintext";

export default function SnippetInputsSection({
  selectedSnippet,
  setSelectedSnippet,
  selectedSnippetInfo,
  updateSelectedSnippet,
  folders,
  tags,
  statusText,
  selectedFile,
  setSelectedFile,
  selectedSnippetLeftSidebarButton,
  setUserSnippets,
  selectedFileName,
}: SnippetInputsSectionProps) {
  const [supportedLanguages, setSupportedLanguages] = useState<string[]>([]);
  const [codeEditor, setCodeEditor] = useState<Parameters<OnMount>[0] | null>(
    null,
  );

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

  function handleDeleteFileClick(fileId: string): void {
    if (
      (selectedSnippetInfo?.files != undefined &&
        selectedSnippetInfo?.files.length <= 1) ||
      selectedSnippetInfo?.files === undefined ||
      !selectedSnippetInfo
    ) {
      return;
    }

    function isInteger(str: string): boolean {
      return /^[+-]?\d+$/.test(str);
    }

    const newFiles = selectedSnippetInfo?.files.filter(
      (file) => file.id !== fileId,
    );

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

    updateSelectedSnippet({
      files:
        selectedSnippetInfo &&
        selectedSnippetInfo.files.filter((item) => item.id !== fileId),
    });
  }

  return (
    <div className={styles.main__container}>
      {!selectedSnippet ? (
        selectedSnippetLeftSidebarButton === "trash" ? (
          <p className={styles.no__snippets__text}>
            Select a snippet, or press Empty Trash to delete all snippets in
            Trash.
          </p>
        ) : (
          <p className={styles.no__snippets__text}>
            Select a snippet, or press New to save one
            {selectedSnippetLeftSidebarButton !== "allSnippets" && " in "}
            {selectedSnippetLeftSidebarButton !== "allSnippets" &&
            selectedSnippetLeftSidebarButton === "favorites"
              ? selectedSnippetLeftSidebarButton.charAt(0).toUpperCase() +
                selectedSnippetLeftSidebarButton.slice(1)
              : folders.find(
                    (item) => item.id === selectedSnippetLeftSidebarButton,
                  )
                ? folders.find(
                    (item) => item.id === selectedSnippetLeftSidebarButton,
                  )?.name
                : tags.find(
                    (item) => item.id === selectedSnippetLeftSidebarButton,
                  )?.name}
            .
          </p>
        )
      ) : (
        <>
          <div className={styles.top__container}>
            <div className={styles.title__container}>
              <TextInput
                placeholder="Untitled Snippet"
                controlledValue={selectedSnippetInfo?.title}
                setControlledValue={(text) =>
                  updateSelectedSnippet({ title: text })
                }
                disabled={selectedSnippetLeftSidebarButton === "trash"}
              />
              <div className={styles.title__buttons__container}>
                <Button
                  onClick={() => {
                    if (selectedSnippetLeftSidebarButton !== "trash") {
                      updateSelectedSnippet({
                        favorite: !selectedSnippetInfo?.favorite,
                      });
                    } else {
                      updateSelectedSnippet({ isTrash: false });
                      setSelectedSnippet(null);
                    }
                  }}
                  text={
                    selectedSnippetLeftSidebarButton !== "trash"
                      ? selectedSnippetInfo?.favorite
                        ? "Favorited"
                        : "Favorite"
                      : "Restore"
                  }
                  icon={
                    selectedSnippetLeftSidebarButton !== "trash" ? (
                      <Star
                        size={16}
                        color="#FBBF24"
                        fill={
                          selectedSnippetInfo?.favorite ? "#FBBF24" : "none"
                        }
                      />
                    ) : (
                      <RotateCcw size={16} color="#FBBF24" />
                    )
                  }
                />
                <Button
                  text={
                    selectedSnippetLeftSidebarButton !== "trash"
                      ? "Move to Trash"
                      : "Delete Forever"
                  }
                  icon={<Trash size={16} color="#F87171" />}
                  onClick={async () => {
                    if (selectedSnippetLeftSidebarButton !== "trash") {
                      updateSelectedSnippet({ isTrash: true });
                      toast(
                        `Moved ${selectedSnippetInfo?.title === "" ? "Untitled Snippet" : selectedSnippetInfo?.title} to trash`,
                      );
                      setSelectedSnippet(null);
                    } else {
                      try {
                        await dexieDb.snippets.delete(selectedSnippet);
                        setUserSnippets((prev) =>
                          prev !== null
                            ? prev.filter((item) => item.id !== selectedSnippet)
                            : null,
                        );
                        toast(
                          `Permanently deleted ${selectedSnippetInfo?.title === "" ? "Untitled Snippet" : selectedSnippetInfo?.title}`,
                        );
                        setSelectedSnippet(null);
                      } catch (error) {
                        console.error(error);
                      }
                    }
                  }}
                />
                <CopyButton
                  text={
                    selectedSnippetInfo?.files.find(
                      (item) => item.id === selectedFile,
                    )?.code ?? ""
                  }
                  fileName={selectedFileName}
                />
              </div>
            </div>

            <div className={styles.description__container}>
              <div className={styles.horizontal__container}>
                <p>Description</p>
                <TextInput
                  fontSize="1.4rem"
                  fontWeight="400"
                  placeholder="Add a description"
                  controlledValue={selectedSnippetInfo?.description}
                  setControlledValue={(text) =>
                    updateSelectedSnippet({ description: text })
                  }
                  disabled={selectedSnippetLeftSidebarButton === "trash"}
                />
              </div>
              <div className={styles.folder__and__tags__container}>
                <div className={styles.horizontal__container}>
                  <p>Folder</p>
                  <SearchableDropdown
                    options={[
                      ...folders,
                      { id: NO_FOLDER_TEXT, name: NO_FOLDER_TEXT },
                    ]}
                    value={selectedSnippetInfo?.folder ?? NO_FOLDER_TEXT}
                    placeholder="Select folder"
                    secondaryTextOn={NO_FOLDER_TEXT}
                    onChange={(option) => {
                      updateSelectedSnippet({ folder: option });
                      if (
                        folders.find(
                          (item) =>
                            item.id === selectedSnippetLeftSidebarButton,
                        ) &&
                        option !== selectedSnippetLeftSidebarButton
                      ) {
                        setSelectedSnippet(null);
                      }
                    }}
                    padding="0.75rem"
                    disabled={selectedSnippetLeftSidebarButton === "trash"}
                  />
                </div>
                <div
                  className={`${styles.horizontal__container} ${styles.padding__top__0}`}
                >
                  <p>Tags</p>
                  <SearchableDropdown
                    multiple={true}
                    options={[
                      ...tags,
                      { id: NO_TAGS_TEXT, name: NO_TAGS_TEXT },
                    ]}
                    value={selectedSnippetInfo?.tags ?? [NO_TAGS_TEXT]}
                    secondaryTextOn={NO_TAGS_TEXT}
                    onChange={async (options) => {
                      if (
                        options[options.length - 1] === NO_TAGS_TEXT ||
                        options.length <= 0
                      ) {
                        updateSelectedSnippet({ tags: [NO_TAGS_TEXT] });
                        if (
                          tags.find(
                            (item) =>
                              item.id === selectedSnippetLeftSidebarButton,
                          )
                        ) {
                          setSelectedSnippet(null);
                        }
                        return;
                      }
                      updateSelectedSnippet({
                        tags: options.filter(
                          (option) => option !== NO_TAGS_TEXT,
                        ),
                      });

                      if (
                        tags.find(
                          (item) =>
                            item.id === selectedSnippetLeftSidebarButton,
                        ) &&
                        !options.includes(selectedSnippetLeftSidebarButton)
                      ) {
                        setSelectedSnippet(null);
                      }
                    }}
                    padding="0.75rem"
                    placeholder="Select tags"
                    disabled={selectedSnippetLeftSidebarButton === "trash"}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className={styles.bottom__container}>
            <div className={styles.files__header__container}>
              <div className={styles.files__container}>
                {selectedSnippetInfo?.files.map((file) => (
                  <FilesContainer
                    key={file.id}
                    name={file.name}
                    id={file.id}
                    setName={(text) =>
                      updateSelectedSnippet({
                        files: selectedSnippetInfo.files.map((item) =>
                          file.id === item.id ? { ...file, name: text } : item,
                        ),
                      })
                    }
                    handleDelete={() => handleDeleteFileClick(file.id)}
                    onClick={(fileId) => setSelectedFile(fileId)}
                    selected={selectedFile === file.id}
                    disabled={selectedSnippetLeftSidebarButton === "trash"}
                  />
                ))}
                {selectedSnippetLeftSidebarButton !== "trash" && (
                  <Button
                    icon={<Plus size={16} />}
                    onClick={() =>
                      updateSelectedSnippet({
                        files: [
                          ...(selectedSnippetInfo?.files ?? []),
                          {
                            id: crypto.randomUUID(),
                            name: `File ${selectedSnippetInfo?.files.length !== undefined ? selectedSnippetInfo.files.length + 1 : 1}`,
                            codingLanguage: DEFAULT_CODE_EDITOR_LANGUAGE,
                            code: "",
                          },
                        ],
                      })
                    }
                    text="Add File"
                    noOutline={true}
                    lightText={true}
                    minWidth="10rem"
                  />
                )}
              </div>
              <div className={styles.code__editor__buttons__container}>
                <Button
                  icon={<Type size={16} />}
                  text="Format"
                  lightText={true}
                  onClick={handleFormatButtonClick}
                  disabled={selectedSnippetLeftSidebarButton === "trash"}
                ></Button>
                <SearchableDropdown
                  options={supportedLanguages}
                  value={
                    selectedSnippetInfo?.files.find(
                      (item) => item.id === selectedFile,
                    )?.codingLanguage ?? DEFAULT_CODE_EDITOR_LANGUAGE
                  }
                  onChange={(language) =>
                    updateSelectedSnippet({
                      files: selectedSnippetInfo?.files.map((item) =>
                        item.id === selectedFile
                          ? { ...item, codingLanguage: language }
                          : item,
                      ),
                    })
                  }
                  placeholder="Select an option"
                  searchPlaceholder="Search"
                  disabled={selectedSnippetLeftSidebarButton === "trash"}
                />
              </div>
            </div>
            <CodeEditor
              language={
                selectedSnippetInfo?.files.find(
                  (item) => item.id === selectedFile,
                )?.codingLanguage ?? DEFAULT_CODE_EDITOR_LANGUAGE
              }
              code={
                selectedSnippetInfo?.files.find(
                  (item) => item.id === selectedFile,
                )?.code ?? ""
              }
              setCode={(text) => {
                if (selectedSnippetLeftSidebarButton === "trash") {
                  return;
                }

                updateSelectedSnippet({
                  files: selectedSnippetInfo?.files.map((item) =>
                    item.id === selectedFile ? { ...item, code: text } : item,
                  ),
                });
              }}
              onMount={handleCodeEditorMount}
              disabled={selectedSnippetLeftSidebarButton === "trash"}
            />
          </div>
          <p className={styles.status__text}>{statusText}</p>
        </>
      )}
    </div>
  );
}
