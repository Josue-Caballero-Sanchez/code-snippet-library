import React, { useState } from "react";
import styles from "./snippets-left-sidebar.module.css";
import { CodeXml, Star, Trash, Plus, Folder, Tag } from "lucide-react";
import SnippetsSidebarButton from "./snippets-sidebar-button";
import TextInput from "../text-input/text-input";
import type { FolderType } from "../client-dashboard-components/client-dashboard-components";

type SnippetsLeftSidebarProps = {
  logo: React.ReactNode;
  selectedMainButton: string;
  setSelectedMainButton: (option: string) => void;
  folders: FolderType[];
  setFolders: React.Dispatch<React.SetStateAction<FolderType[]>>;
  tags: FolderType[];
  setTags: React.Dispatch<React.SetStateAction<FolderType[]>>;
};

export default function SnippetsLeftSidebar({
  logo,
  selectedMainButton,
  setSelectedMainButton,
  folders,
  setFolders,
  tags,
  setTags,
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
            deletable={true}
            onIconClick={() => {
              setFolders((oldFolders) =>
                oldFolders.filter((thisFolder) => thisFolder.id !== folder.id),
              );

              setSelectedMainButton("allSnippets");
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
            onPressEnter={(value) => {
              setFolders((oldFolders) => [
                ...oldFolders,
                { id: crypto.randomUUID(), name: value },
              ]);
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
            deletable={true}
            onIconClick={() => {
              setTags((oldTags) =>
                oldTags.filter((thisTag) => thisTag.id != tag.id),
              );
              setSelectedMainButton("allSnippets");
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
            onPressEnter={(value) => {
              setTags((oldTags) => [
                ...oldTags,
                { id: crypto.randomUUID(), name: value },
              ]);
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
