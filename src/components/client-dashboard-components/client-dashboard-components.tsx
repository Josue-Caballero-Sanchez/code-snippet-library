"use client";

import styles from "./client-dashboard-components.module.css";
import SnippetsLeftSidebar from "../snippets-left-sidebar/snippets-left-sidebar";
import UserSnippetsSection from "../user-snippets-section/user-snippets-section";
import SnippetInputsSection from "../snippet-inputs-section/snippet-inputs-section";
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
  const [snippetTitleText, setSnippetTitleText] = useState<string>("");
  const [snippetDescriptionText, setSnippetDescriptionText] =
    useState<string>("");

  function getSelectedSnippetInfo(
    snippetId: string | null,
  ): SnippetType | null {
    if (userSnippets) {
      const found = userSnippets.find((item) => item.id === snippetId);
      if (found) {
        return found;
      }
    }
    return null;
  }

  function handleTitleTextChange(text: string): void {
    setUserSnippets(
      (prev) =>
        prev?.map((item) =>
          item.id === selectedSnippet ? { ...item, title: text } : item,
        ) ?? null,
    );

    setSnippetTitleText(text);
  }

  function handleDescriptionTextChange(text: string): void {
    setUserSnippets(
      (prev) =>
        prev?.map((item) =>
          item.id === selectedSnippet ? { ...item, description: text } : item,
        ) ?? null,
    );

    setSnippetDescriptionText(text);
  }

  function handleSelectedSnippetChange(newSnippet: string) {
    setSelectedSnippet(newSnippet);

    setSnippetTitleText(getSelectedSnippetInfo(newSnippet)?.title ?? "");
    setSnippetDescriptionText(
      getSelectedSnippetInfo(newSnippet)?.description ?? "",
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
          setSelectedSnippet={handleSelectedSnippetChange}
        />
      </div>
      <div className={styles.snippet__info__container}>
        <SnippetInputsSection
          snippetTitleText={snippetTitleText}
          setSelectedSnippet={setSelectedSnippet}
          setSnippetTitleText={handleTitleTextChange}
          snippetDescriptionText={snippetDescriptionText}
          setSnippetDescriptionText={handleDescriptionTextChange}
          selectedSnippet={selectedSnippet}
          folders={folders.map((folder) => folder.name)}
          setUserSnippets={setUserSnippets}
          isSelectedSnippetFavorite={
            getSelectedSnippetInfo(selectedSnippet)?.favorite ?? false
          }
          selectedSnippetFolder={
            getSelectedSnippetInfo(selectedSnippet)?.folder ?? "No folder"
          }
        />
      </div>
    </>
  );
}
