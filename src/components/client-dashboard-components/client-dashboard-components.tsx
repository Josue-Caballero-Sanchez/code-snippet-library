"use client";

import styles from "./client-dashboard-components.module.css";
import SnippetsLeftSidebar from "../snippets-left-sidebar/snippets-left-sidebar";
import UserSnippetsSection from "../user-snippets-section/user-snippets-section";
import SnippetInputsSection from "../snippet-inputs-section/snippet-inputs-section";
import { FileItem } from "../snippet-inputs-section/snippet-inputs-section";
import { useState, useEffect, useRef } from "react";
import { dexieDb } from "@/lib/db";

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
  code: string;
  language: string;
  isTrash: boolean;
};

const DEFAULT_SNIPPET_LEFT_SIDEBAR_OPTION: string = "allSnippets";
const DEFAULT_STATUS_TEXT = "Saved in this browser only";

export default function ClientDashboardComponents({
  logo,
}: ClientDashboardComponentsProps) {
  const [
    selectedSnippetLeftSidebarButton,
    setSelectedSnippetLeftSidebarButton,
  ] = useState<string>(DEFAULT_SNIPPET_LEFT_SIDEBAR_OPTION);
  const [folders, setFolders] = useState<FolderType[]>([]);
  const [tags, setTags] = useState<FolderType[]>([]);
  const [userSnippets, setUserSnippets] = useState<SnippetType[] | null>(null);
  const [selectedSnippet, setSelectedSnippet] = useState<string | null>(null);
  const [statusText, setStatusText] = useState<string>(DEFAULT_STATUS_TEXT);
  const statusTextTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const visibleSnippets =
    userSnippets?.filter((item) => {
      if (selectedSnippetLeftSidebarButton === "trash") return item.isTrash;
      if (item.isTrash) return false;

      if (selectedSnippetLeftSidebarButton === "favorites")
        return item.favorite;
      return true;
    }) ?? null;

  useEffect(() => {
    fetchSnippetsFromDexie();
  }, []);

  async function fetchSnippetsFromDexie() {
    try {
      const data = await dexieDb.snippets.toArray();
      setUserSnippets(data);
    } catch (error) {
      console.error(error);
    }
  }

  const selectedSnippetInfo = userSnippets?.find(
    (item) => item.id === selectedSnippet,
  );

  async function updateSelectedSnippet(updates: Partial<SnippetType>) {
    clearTimeout(statusTextTimer.current);
    setStatusText("Saving...");
    setUserSnippets((prev) =>
      prev
        ? prev?.map((item) =>
            item.id === selectedSnippet ? { ...item, ...updates } : item,
          )
        : null,
    );

    if (!selectedSnippet || !userSnippets) {
      return;
    }
    try {
      await dexieDb.snippets.update(selectedSnippet, updates);
      clearTimeout(statusTextTimer.current);
      statusTextTimer.current = setTimeout(() => {
        setStatusText("Saved in this browser only");
      }, 300);
    } catch (error) {
      clearTimeout(statusTextTimer.current);
      setStatusText("Failed to save to browser :(");
    }
  }

  function handleSnippetsLeftSidebarButtonClick(buttonName: string) {
    if (buttonName === selectedSnippetLeftSidebarButton) {
      return;
    }

    setSelectedSnippetLeftSidebarButton(buttonName);
    setSelectedSnippet(null);
  }

  return (
    <>
      <div className={styles.left__sidebar__container}>
        <SnippetsLeftSidebar
          logo={logo}
          selectedMainButton={selectedSnippetLeftSidebarButton}
          setSelectedMainButton={handleSnippetsLeftSidebarButtonClick}
          folders={folders}
          setFolders={setFolders}
          tags={tags}
          setTags={setTags}
        />
      </div>
      <div className={styles.snippets__container}>
        <UserSnippetsSection
          userSnippets={visibleSnippets}
          setUserSnippets={setUserSnippets}
          selectedSnippet={selectedSnippet}
          setSelectedSnippet={setSelectedSnippet}
          selectedSnippetSidebarButton={selectedSnippetLeftSidebarButton}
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
          statusText={statusText}
        />
      </div>
    </>
  );
}
