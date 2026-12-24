import styles from "./user-snippets-section.module.css";
import SearchBox from "./search-box";
import NewButton from "./new-button";
import SnippetContainer from "./snippet-container";

export default function UserSnippetsSection() {
  return (
    <div className={styles.main__container}>
      <div className={styles.top__container}>
        <SearchBox />
        <NewButton />
      </div>
      <div className={styles.snippets__container}>
        {/* No snippets message 
        <p className={styles.no__snippets__message}>
          No snippets yet. Press New to add one.
        </p>
        */}
        <SnippetContainer selected={true} />
        <SnippetContainer />
      </div>
    </div>
  );
}
