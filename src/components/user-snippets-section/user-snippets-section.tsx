import styles from "./user-snippets-section.module.css";
import SearchBox from "./search-box";
import NewButton from "./new-button";
import SnippetContainer from "./snippet-container";
import { SnippetType } from "../client-dashboard-components/client-dashboard-components";

type UserSnippetSectionProps = {
  userSnippets: SnippetType[] | null;
  setUserSnippets: React.Dispatch<React.SetStateAction<SnippetType[] | null>>;
  selectedSnippet: string | null;
  setSelectedSnippet(snippetId: string): void;
};

export default function UserSnippetsSection({
  userSnippets,
  setUserSnippets,
  selectedSnippet,
  setSelectedSnippet,
}: UserSnippetSectionProps) {
  return (
    <div className={styles.main__container}>
      <div className={styles.top__container}>
        <SearchBox />
        <NewButton
          onClick={() => {
            const snippetID = crypto.randomUUID();

            setUserSnippets((oldSnippets) => [
              ...(oldSnippets ?? []),
              {
                id: snippetID,
                title: "",
                description: "",
                date: new Date(),
                favorite: false,
                folder: "No folder",
                tags: ["No tags"],
                files: [{ id: crypto.randomUUID(), name: "File 1" }],
              },
            ]);

            setSelectedSnippet(snippetID);
          }}
        />
      </div>
      <div className={styles.snippets__container}>
        {!userSnippets || userSnippets.length <= 0 ? (
          <p className={styles.no__snippets__message}>
            No snippets yet. Press New to add one.
          </p>
        ) : (
          userSnippets.map((snippet) => (
            <SnippetContainer
              key={snippet.id}
              name={!snippet.title ? "Untitled Snippet" : snippet.title}
              description={
                !snippet.description ? "No description" : snippet.description
              }
              date={snippet.date}
              isFavorite={snippet.favorite}
              selected={snippet.id === selectedSnippet}
              onClick={() => setSelectedSnippet(snippet.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}
