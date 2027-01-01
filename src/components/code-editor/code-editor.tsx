"use client";

import styles from "./code-editor.module.css";
import Editor, { type OnMount } from "@monaco-editor/react";

type CodeEditorProps = {
  language: string;
  code: string;
  setCode: (code: string) => void;
  onMount: (
    editor: Parameters<OnMount>[0] | null,
    monaco: Parameters<OnMount>[1],
  ) => void;
  disabled?: boolean;
};

export default function CodeEditor({
  language,
  code,
  setCode,
  onMount,
  disabled,
}: CodeEditorProps) {
  return (
    <div className={styles.code__editor__container}>
      <Editor
        height="100%"
        className={styles.code__editor__container}
        theme="vs-dark"
        language={language}
        value={code}
        onChange={(value) => setCode(value ?? "")}
        onMount={onMount}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          automaticLayout: true,
          padding: { top: 16 },
          placeholder: "Paste or type your code",
          scrollBeyondLastLine: false,
          overviewRulerLanes: 0,
          readOnly: disabled,
          domReadOnly: disabled,
        }}
      />
    </div>
  );
}
