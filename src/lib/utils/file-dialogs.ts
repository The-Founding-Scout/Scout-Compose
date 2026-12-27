import { open } from "@tauri-apps/plugin-dialog";

export async function openFileDialog() {
  return await open({
    multiple: false,
    directory: false,
  });
}

export async function openFolderDialog() {
  return await open({
    multiple: false,
    directory: true,
  });
}