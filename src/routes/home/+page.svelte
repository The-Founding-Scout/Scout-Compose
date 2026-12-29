<script lang="ts">
  import { appState } from "$lib/state/app-state.svelte";

  let activeTab = $derived(
    appState.openTabs.find((tab) => tab.id === appState.activeTab)
  );
</script>

<h1>{activeTab?.name ?? "No file selected"}</h1>

<pre>{activeTab?.content ?? "No content loaded"}</pre>