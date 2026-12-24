import styles from "./snippet-inputs-section.module.css";
import TextInput from "../text-input/text-input";
import CopyButton from "../copy-button/copy-button";
import Button from "../button/button";
import { Star, Trash } from "lucide-react";

export default function SnippetInputsSection() {
  return (
    <div>
      <div className={styles.top__container}>
        <div className={styles.title__container}>
          <TextInput placeholder="Untitled Snippet" />
          <div className={styles.title__buttons__container}>
            <Button text="Favorite" icon={<Star size={16} color="#FBBF24" />} />
            <Button
              text="Move to Trash"
              icon={<Trash size={16} color="#F87171" />}
            />
            <CopyButton />
          </div>
        </div>
      </div>
    </div>
  );
}
