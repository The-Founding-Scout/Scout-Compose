
export type EditorTab = {
  id: string;
  path: string;
  name: string;
  content: string;
};

export type RecentItemData = {
  name: string;
  path: string;
  type: "file" | "folder";
};

export type Workspace = {
  name: string;
  path: string;
};