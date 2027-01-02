import React, { useState } from "react";
import styles from "./snippets-left-sidebar.module.css";
import { CodeXml, Star, Trash, Plus, Folder, Tag } from "lucide-react";
import SnippetsSidebarButton from "./snippets-sidebar-button";
import TextInput from "../text-input/text-input";
import type {
  FolderType,
  SnippetType,
} from "../client-dashboard-components/client-dashboard-components";
import { dexieDb } from "@/lib/db";

type SnippetsLeftSidebarProps = {
  logo: React.ReactNode;
  selectedMainButton: string;
  setSelectedMainButton: (option: string) => void;
  folders: FolderType[];
  setFolders: React.Dispatch<React.SetStateAction<FolderType[]>>;
  tags: FolderType[];
  setTags: React.Dispatch<React.SetStateAction<FolderType[]>>;
  userSnippets: SnippetType[] | null;
  setUserSnippets: React.Dispatch<React.SetStateAction<SnippetType[] | null>>;
};

export default function SnippetsLeftSidebar({
  logo,
  selectedMainButton,
  setSelectedMainButton,
  folders,
  setFolders,
  tags,
  setTags,
  userSnippets,
  setUserSnippets,
}: SnippetsLeftSidebarProps) {
  const [newFolderClicked, setNewFolderClicked] = useState(false);
  const [newTagClicked, setNewTagClicked] = useState(false);

  return (
    <div className={styles.main__container}>
      {logo}
      <div className={styles.section__container}>
        <SnippetsSidebarButton
          icon={<CodeXml size="16" />}
          text="All Snippets"
          selected={selectedMainButton === "allSnippets"}
          handleClick={() => setSelectedMainButton("allSnippets")}
        />
        <SnippetsSidebarButton
          icon={<Star size="16" color="#FBBF24" />}
          text="Favorites"
          selected={selectedMainButton === "favorites"}
          handleClick={() => setSelectedMainButton("favorites")}
        />
        <SnippetsSidebarButton
          icon={<Trash size="16" color="#F87171" />}
          text="Trash"
          selected={selectedMainButton === "trash"}
          handleClick={() => setSelectedMainButton("trash")}
        />
      </div>

      <div
        className={`${styles.section__container} ${styles.margin__top__200}`}
      >
        <p className={styles.label}>Folders</p>
        {folders.map((folder) => (
          <SnippetsSidebarButton
            key={folder.id}
            icon={<Folder size="16" />}
            text={folder.name}
            handleClick={() => setSelectedMainButton(folder.id)}
            selected={selectedMainButton === folder.id}
            onRename={async (name) => {
              try {
                await dexieDb.folders.update(folder.id, { name });
                setFolders((prev) =>
                  prev.map((item) =>
                    item.id === folder.id ? { ...item, name } : item,
                  ),
                );
              } catch (error) {
                console.error(error);
              }
            }}
            onDelete={async () => {
              try {
                await dexieDb.folders.delete(folder.id);
                setFolders((prev) =>
                  prev.filter((item) => item.id !== folder.id),
                );
                if (selectedMainButton === folder.id) {
                  setSelectedMainButton("allSnippets");
                }
                try {
                  userSnippets?.forEach((item) => {
                    if (item.folder === folder.id) {
                      dexieDb.snippets.update(item.id, { folder: "No folder" });

                      setUserSnippets((prev) =>
                        prev !== null
                          ? prev?.map((snippet) =>
                              snippet.id === item.id
                                ? { ...snippet, folder: "No folder" }
                                : snippet,
                            )
                          : null,
                      );
                    }
                  });
                } catch (error) {
                  console.error(error);
                }
              } catch (error) {
                console.error(error);
              }
            }}
          />
        ))}

        {newFolderClicked ? (
          <TextInput
            placeholder="Folder Name"
            fontSize="1.4rem"
            fontWeight="400"
            border={"1px solid rgba(255, 255, 255, 0.1)"}
            padding="1rem"
            focus={true}
            onClickOutside={() => setNewFolderClicked(false)}
            onPressEnter={async (value) => {
              const newFolder = { id: crypto.randomUUID(), name: value };

              try {
                await dexieDb.folders.add(newFolder);
                setFolders((oldFolders) => [...oldFolders, newFolder]);
              } catch (error) {
                console.error(error);
              }

              setNewFolderClicked(false);
            }}
          />
        ) : (
          <SnippetsSidebarButton
            icon={<Plus size="16" />}
            text="New Folder"
            secondaryTextColor={true}
            handleClick={() => setNewFolderClicked(!newFolderClicked)}
          />
        )}
      </div>

      <div
        className={`${styles.section__container} ${styles.margin__top__200}`}
      >
        <p className={styles.label}>Tags</p>
        {tags.map((tag) => (
          <SnippetsSidebarButton
            key={tag.id}
            icon={<Tag size={16} />}
            text={tag.name}
            handleClick={() => setSelectedMainButton(tag.id)}
            selected={selectedMainButton === tag.id}
            onRename={async (name) => {
              try {
                await dexieDb.tags.update(tag.id, { name });
                setTags((prev) =>
                  prev.map((item) =>
                    item.id === tag.id ? { ...item, name } : item,
                  ),
                );
              } catch (error) {
                console.error(error);
              }
            }}
            onDelete={async () => {
              try {
                await dexieDb.tags.delete(tag.id);
                setTags((prev) => prev.filter((item) => item.id !== tag.id));
                if (selectedMainButton === tag.id) {
                  setSelectedMainButton("allSnippets");
                }
                try {
                  userSnippets?.forEach((item) => {
                    if (item.tags.length <= 1 && item.tags.includes(tag.id)) {
                      dexieDb.snippets.update(item.id, { tags: ["No tags"] });

                      setUserSnippets((prev) =>
                        prev !== null
                          ? prev?.map((snippet) =>
                              snippet.id === item.id
                                ? { ...snippet, tags: ["No tags"] }
                                : snippet,
                            )
                          : null,
                      );
                    }
                  });
                } catch (error) {
                  console.error(error);
                }
              } catch (error) {
                console.error(error);
              }
            }}
          />
        ))}
        {newTagClicked ? (
          <TextInput
            placeholder="Tag Name"
            fontSize="1.4rem"
            fontWeight="400"
            border={"1px solid rgba(255, 255, 255, 0.1)"}
            padding="1rem"
            focus={true}
            onClickOutside={() => setNewTagClicked(false)}
            onPressEnter={async (value) => {
              const newTag = { id: crypto.randomUUID(), name: value };

              try {
                await dexieDb.tags.add(newTag);
                setTags((oldTags) => [...oldTags, newTag]);
              } catch (error) {
                console.error(error);
              }

              setNewTagClicked(false);
            }}
          />
        ) : (
          <SnippetsSidebarButton
            icon={<Plus size="16" />}
            text="New Tag"
            secondaryTextColor={true}
            handleClick={() => setNewTagClicked(!newTagClicked)}
          />
        )}
      </div>
    </div>
  );
}
