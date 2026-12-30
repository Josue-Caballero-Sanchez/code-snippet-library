import { Dexie, type EntityTable } from "dexie"
import { SnippetType, FolderType } from "@/components/client-dashboard-components/client-dashboard-components"


export const dexieDb = new Dexie("snippetLibrary") as Dexie & {
  snippets: EntityTable<SnippetType, "id">;
  folders: EntityTable<FolderType, "id">;
  tags: EntityTable<FolderType, "id">;
};

dexieDb.version(1).stores({
  snippets: "id, date, folder, *tags",
  folders: "id",
  tags: "id",
});