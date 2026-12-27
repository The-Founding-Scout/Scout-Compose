import { goto } from "$app/navigation";
import { openFileDialog, openFolderDialog } from "$lib/utils/file-dialogs";
import type { EditorTab, Workspace } from "$lib/utils/types";
import { save } from "@tauri-apps/plugin-dialog";
import { exists, readTextFile, writeTextFile } from "@tauri-apps/plugin-fs";

export const appState = $state({
  openTabs: [] as EditorTab[],
  activeTab: null as string | null,
  activeWorkspace: null as Workspace | null
});

export async function createNewFile() {
  const selected = await save({
    title: "Create New File",
    defaultPath: "untitled.txt",
  });

  if (!selected) return;

  // If already open, activate the existing tab.
  const existingTab = appState.openTabs.find(
    (tab) => tab.path === selected,
  );

  if (existingTab) {
    appState.activeTab = existingTab.id;
    goto("/home");
    return;
  }

  // Check whether the file already exists on disk.
  if (await exists(selected)) {
    const content = await readTextFile(selected);
    registerFile(selected, content);
  } else {
    await writeTextFile(selected, "");
    registerFile(selected, "");
  }

  goto("/home");
}

function registerFile(path: string, content: string) {
  const existingTab = appState.openTabs.find((tab) => tab.path === path);

  if (existingTab) {
    appState.activeTab = existingTab.id;
    return;
  }

  const tab: EditorTab = {
    id: crypto.randomUUID(),
    path,
    name: path.split(/[\\/]/).pop() ?? path,
    content,
  };

  appState.openTabs.push(tab);
  appState.activeTab = tab.id;
}

function registerWorkspace(path: string) {
  appState.activeWorkspace = {
    path,
    name: path.split(/[\\/]/).pop() ?? path,
  };
}

export async function openExistingFile() {
  const selected = await openFileDialog();
  if (!selected) return;

  const content = await readTextFile(selected);

  registerFile(selected, content);
  goto("/home");
}

export async function openExistingFolder() {
  const selected = await openFolderDialog();
  if (!selected) return;

  registerWorkspace(selected);
  goto("/home");
}