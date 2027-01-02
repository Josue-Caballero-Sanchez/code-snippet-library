import styles from "./user-snippets-section.module.css";
import SearchBox from "./search-box";
import NewButton from "./new-button";
import SnippetContainer from "./snippet-container";
import {
  FolderType,
  SnippetType,
} from "../client-dashboard-components/client-dashboard-components";
import { dexieDb } from "@/lib/db";
import { PanelLeft } from "lucide-react";
import { toast } from "sonner";

type UserSnippetSectionProps = {
  userSnippets: SnippetType[] | null;
  setUserSnippets: React.Dispatch<React.SetStateAction<SnippetType[] | null>>;
  selectedSnippet: string | null;
  setSelectedSnippet(snippetId: string | null): void;
  selectedSnippetSidebarButton: string;
  setSelectedFile(fileId: string): void;
  selectedFile: string;
  folders: FolderType[];
  tags: FolderType[];
  selectedFileName: string;
};

export default function UserSnippetsSection({
  userSnippets,
  setUserSnippets,
  selectedSnippet,
  setSelectedSnippet,
  selectedSnippetSidebarButton,
  setSelectedFile,
  selectedFile,
  folders,
  tags,
  selectedFileName,
}: UserSnippetSectionProps) {
  async function handleNewButtonClick() {
    if (selectedSnippetSidebarButton !== "trash") {
      const snippetID = crypto.randomUUID();
      const newSnippet = {
        id: snippetID,
        title: "",
        description: "",
        date: new Date(),
        favorite: selectedSnippetSidebarButton === "favorites" ? true : false,
        folder: folders.find((item) => item.id === selectedSnippetSidebarButton)
          ? (folders.find((item) => item.id === selectedSnippetSidebarButton)
              ?.id ?? "No folder")
          : "No folder",
        tags: tags.find((item) => item.id === selectedSnippetSidebarButton)
          ? [
              tags.find((item) => item.id === selectedSnippetSidebarButton)
                ?.id ?? "No tags",
            ]
          : ["No tags"],
        files: [
          {
            id: crypto.randomUUID(),
            name: "File 1",
            codingLanguage: "plaintext",
            code: "",
          },
        ],
        isTrash: false,
      };

      try {
        await dexieDb.snippets.add(newSnippet);
        console.log("Success!");
      } catch (error) {
        console.log("error!");
      }

      setUserSnippets((oldSnippets) => [...(oldSnippets ?? []), newSnippet]);

      setSelectedSnippet(snippetID);
      setSelectedFile(newSnippet.files[0].id);
    } else {
      if ((userSnippets?.length ?? 0) <= 0) {
        toast("No snippets to delete");
        return;
      }
      try {
        await dexieDb.snippets.filter((item) => item.isTrash === true).delete();
        toast(
          `Permanently deleted ${userSnippets?.length ?? 0} snippet${(userSnippets?.length ?? 0) > 1 ? "s" : ""}`,
        );
        setUserSnippets((prev) =>
          prev ? prev?.filter((item) => item.isTrash !== true) : null,
        );
        setSelectedSnippet(null);
        console.log("Success!");
      } catch (error) {
        console.log("error!");
      }
    }
  }

  return (
    <div className={styles.main__container}>
      <div className={styles.top__container}>
        <PanelLeft className={styles.panel__left__icon} />
        <SearchBox />
        <NewButton
          text={
            selectedSnippetSidebarButton === "trash" ? "Empty Trash" : "New"
          }
          showIcon={selectedSnippetSidebarButton === "trash" ? false : true}
          isTrashButton={
            selectedSnippetSidebarButton === "trash" ? true : false
          }
          onClick={handleNewButtonClick}
        />
      </div>
      <div className={styles.snippets__container}>
        {!userSnippets || userSnippets.length <= 0 ? (
          selectedSnippetSidebarButton !== "trash" ? (
            <p className={styles.no__snippets__message}>
              No snippets yet. Press New to add one.
            </p>
          ) : (
            <p className={styles.no__snippets__message}>Trash is empty.</p>
          )
        ) : (
          userSnippets.map((snippet) => (
            <SnippetContainer
              key={snippet.id}
              name={!snippet.title ? "Untitled Snippet" : snippet.title}
              description={
                !snippet.description ? "No description" : snippet.description
              }
              date={snippet.date.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
              isFavorite={snippet.favorite}
              selected={snippet.id === selectedSnippet}
              onClick={() => {
                if (selectedSnippet === snippet.id) {
                  return;
                }

                setSelectedSnippet(snippet.id);
                setSelectedFile(snippet.files[0].id);
              }}
              textToCopy={
                selectedSnippet === null
                  ? snippet.files[0].code
                  : (userSnippets
                      .find((item) => item.id === selectedSnippet)
                      ?.files.find((item) => item.id === selectedFile)?.code ??
                    "")
              }
              selectedFileName={
                selectedFileName === ""
                  ? snippet.files[0].name
                  : selectedFileName
              }
            />
          ))
        )}
      </div>
    </div>
  );
}
