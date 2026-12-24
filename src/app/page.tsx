import styles from "./page.module.css";
import SnippetsLeftSidebar from "../components/snippets-left-sidebar/snippets-left-sidebar";
import UserSnippetsSection from "../components/user-snippets-section/user-snippets-section";
import SnippetInputsSection from "../components/snippet-inputs-section/snippet-inputs-section";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.left__sidebar__container}>
          <SnippetsLeftSidebar />
        </div>
        <div className={styles.snippets__container}>
          <UserSnippetsSection />
        </div>
        <div className={styles.snippet__info__container}>
          <SnippetInputsSection />
        </div>
      </main>
    </div>
  );
}
