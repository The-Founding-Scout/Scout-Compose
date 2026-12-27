<script lang="ts">
  import {
    CompassIcon,
    FileIcon,
    FilePlusIcon,
    FolderOpenIcon,
    WindIcon,
  } from "phosphor-svelte";

  import WelcomeAction from "$lib/components/welcome-action.svelte";
  import RecentItem from "$lib/components/recent-item.svelte";
  import type { RecentItemData } from "$lib/utils/types";

  import {
    createNewFile,
    openExistingFile,
    openExistingFolder,
  } from "$lib/state/app-state.svelte";

  import { logger } from "$lib/utils/logger";

  logger.debug("Opening file");
  logger.warn("Could not restore recent file");
  logger.error("Failed to save file");

  let recentItems: RecentItemData[] = [
    // {
    //   name: "Messaging-API",
    //   path: "~/Documents/Messaging-API",
    //   type: "folder",
    // },
    // {
    //   name: "README.md",
    //   path: "~/Documents/My-Notes",
    //   type: "file",
    // },
    // {
    //   name: "Notepad",
    //   path: "~/Documents/Notepad",
    //   type: "folder",
    // },
    // {
    //   name: "TSWP",
    //   path: "~/Documents/TSWP",
    //   type: "folder",
    // },
    // {
    //   name: "main.cpp",
    //   path: "~/Documents/http-server",
    //   type: "file",
    // },
  ];
</script>

<main
  class="select-none bg-background w-full h-screen flex items-center justify-center p-3"
>
  <div class="flex flex-col w-[70%] h-[80%] py-5">
    <header class="flex flex-col gap-3 mb-15">
      <div class="flex items-center w-auto gap-2.5">
        <CompassIcon size={48} weight="regular" class="text-accent mb-0.5" />
        <h1 class="text-foreground text-5xl font-serif">TSWP</h1>
      </div>

      <p class="font-serif italic">
        The Scouts' Workplace, designed and written by <a
          href="https://github.com/the-founding-scout"
          target="_blank"
          class="font-bold underline"
        >
          The Founding Scout
        </a>.
      </p>
    </header>

    <div class="flex p-2.5">
      <section class="w-[50%] flex flex-col gap-1">
        <p class="text-foreground text-xl mb-2 font-bold">Get Started</p>
        <WelcomeAction
          label="New File"
          icon={FilePlusIcon}
          onclick={createNewFile}
        />

        <WelcomeAction
          label="Open File"
          icon={FileIcon}
          onclick={openExistingFile}
        />

        <WelcomeAction
          label="Open Folder"
          icon={FolderOpenIcon}
          onclick={openExistingFolder}
        />
      </section>

      <section class="w-[50%] flex flex-col">
        <p class="text-foreground text-xl mb-2 font-bold">Recent</p>
        {#if recentItems.length > 0}
          {#each recentItems as item (item.path)}
            <RecentItem {...item} onclick={() => {}} onremove={() => {}} />
          {/each}
        {:else}
          <div class="flex flex-col items-center py-12">
            <WindIcon size={48} class="text-accent" />
            <div class="flex flex-col items-center justify-center py-3">
              <p>No recent files or folders</p>
              <p class="text-sm text-muted-foreground">
                Files and folders you open will appear here.
              </p>
            </div>
          </div>
        {/if}
      </section>
    </div>
  </div>
</main>
