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
        <UserSnippetsSection />
      </div>
      <div className={styles.snippet__info__container}>
        <SnippetInputsSection />
      </div>
    </>
  );
}
