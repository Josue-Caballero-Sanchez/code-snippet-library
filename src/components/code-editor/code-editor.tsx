"use client";

import styles from "./code-editor.module.css";
import { useState } from "react";
import Editor, { type OnMount } from "@monaco-editor/react";

const languages = [
  "plaintext",
  "typescript",
  "javascript",
  "html",
  "css",
  "json",
  "python",
  "csharp",
  "markdown",
];

export default function CodeEditor() {
  const [language, setLanguage] = useState("plaintext");
  const [code, setCode] = useState("");
  const [editor, setEditor] = useState<Parameters<OnMount>[0] | null>(null);

  return (
    <div className={styles.code__editor__container}>
      {/*
      <select value={language} onChange={(e) => setLanguage(e.target.value)}>
        {languages.map((lang) => (
          <option key={lang} value={lang}>
            {lang}
          </option>
        ))}
      </select>

      <button
        onClick={() => editor?.getAction("editor.action.formatDocument")?.run()}
      >
        Format
      </button>
      */}

      <Editor
        height="100%"
        className={styles.code__editor__container}
        theme="vs-dark"
        language={language}
        value={code}
        onChange={(value) => setCode(value ?? "")}
        onMount={(instance) => setEditor(instance)}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          automaticLayout: true,
          padding: { top: 16 },
          placeholder: "Paste or type your code",
          scrollBeyondLastLine: false,
          overviewRulerLanes: 0,
        }}
      />
    </div>
  );
}
