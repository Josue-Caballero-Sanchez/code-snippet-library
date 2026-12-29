"use client";

import styles from "./client-dashboard-components.module.css";
import SnippetsLeftSidebar from "../snippets-left-sidebar/snippets-left-sidebar";
import UserSnippetsSection from "../user-snippets-section/user-snippets-section";
import SnippetInputsSection from "../snippet-inputs-section/snippet-inputs-section";
import { FileItem } from "../snippet-inputs-section/snippet-inputs-section";
import { useState } from "react";

type ClientDashboardComponentsProps = {
  logo: React.ReactNode;
};

export type FolderType = {
  id: string;
  name: string;
};

export type SnippetType = {
  id: string;
  title: string;
  description: string;
  date: Date;
  favorite: boolean;
  folder: string;
  tags: string[];
  files: FileItem[];
};

const DEFAULT_SNIPPET_LEFT_SIDEBAR_OPTION: string = "allSnippets";

export default function ClientDashboardComponents({
  logo,
}: ClientDashboardComponentsProps) {
  const [
    selectedSnippetLeftSidebarButton,
    setSelectedSnippetLeftSidebarButton,
  ] = useState<string>(DEFAULT_SNIPPET_LEFT_SIDEBAR_OPTION);
  const [folders, setFolders] = useState<FolderType[]>([]);
  const [tags, setTags] = useState<FolderType[]>([]);
  const [userSnippets, setUserSnippets] = useState<SnippetType[] | null>([]);
  const [selectedSnippet, setSelectedSnippet] = useState<string | null>(null);

  const selectedSnippetInfo = userSnippets?.find(
    (item) => item.id === selectedSnippet,
  );

  function updateSelectedSnippet(updates: Partial<SnippetType>): void {
    setUserSnippets((prev) =>
      prev
        ? prev?.map((item) =>
            item.id === selectedSnippet ? { ...item, ...updates } : item,
          )
        : null,
    );
  }

  return (
    <>
      <div className={styles.left__sidebar__container}>
        <SnippetsLeftSidebar
          logo={logo}
          selectedMainButton={selectedSnippetLeftSidebarButton}
          setSelectedMainButton={setSelectedSnippetLeftSidebarButton}
          folders={folders}
          setFolders={setFolders}
          tags={tags}
          setTags={setTags}
        />
      </div>
      <div className={styles.snippets__container}>
        <UserSnippetsSection
          userSnippets={userSnippets}
          setUserSnippets={setUserSnippets}
          selectedSnippet={selectedSnippet}
          setSelectedSnippet={setSelectedSnippet}
        />
      </div>
      <div className={styles.snippet__info__container}>
        <SnippetInputsSection
          setSelectedSnippet={setSelectedSnippet}
          selectedSnippetInfo={selectedSnippetInfo ?? null}
          updateSelectedSnippet={updateSelectedSnippet}
          selectedSnippet={selectedSnippet}
          folders={folders.map((folder) => folder.name)}
          setUserSnippets={setUserSnippets}
          tags={tags.map((tag) => tag.name)}
        />
      </div>
    </>
  );
}
