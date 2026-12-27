import { goto } from "$app/navigation";
import { openFileDialog, openFolderDialog } from "$lib/utils/file-dialogs";
import type { EditorTab, Workspace } from "$lib/utils/types";
import { save } from "@tauri-apps/plugin-dialog";
import { exists, readTextFile, writeTextFile } from "@tauri-apps/plugin-fs";
import { logger } from "$lib/utils/logger";

export const appState = $state({
  openTabs: [] as EditorTab[],
  activeTab: null as string | null,
  activeWorkspace: null as Workspace | null,
});

export async function createNewFile() {
  try {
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
      await logger.debug("Activated an already open file");
      goto("/home");
      return;
    }

    // Check whether the file already exists on disk.
    if (await exists(selected)) {
      const content = await readTextFile(selected);
      registerFile(selected, content);
      await logger.info("Opened an existing file");
    } else {
      await writeTextFile(selected, "");
      registerFile(selected, "");
      await logger.info("Created a new file");
    }

    goto("/home");
  } catch (cause) {
    await logger.error("Failed to create or open file", cause);
    throw cause;
  }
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
  try {
    const selected = await openFileDialog();
    if (!selected) return;

    const content = await readTextFile(selected);

    registerFile(selected, content);
    await logger.info("Opened an existing file");

    goto("/home");
  } catch (cause) {
    await logger.error("Failed to open file", cause);
    throw cause;
  }
}

export async function openExistingFolder() {
  try {
    const selected = await openFolderDialog();
    if (!selected) return;

    registerWorkspace(selected);
    await logger.info("Opened a workspace");

    goto("/home");
  } catch (cause) {
    await logger.error("Failed to open workspace", cause);
    throw cause;
  }
}