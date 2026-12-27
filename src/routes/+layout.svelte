<script lang="ts">
  import { onMount } from 'svelte';
  import '../app.css';
  import { logger } from '$lib/utils/logger';

  let { children } = $props();

  onMount(() => {
    logger.info("Frontend initialized");
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    function updateTheme() {
      const isDark = mediaQuery.matches;

      document.documentElement.classList.toggle('dark', isDark);
    }

    updateTheme();
    mediaQuery.addEventListener('change', updateTheme);

    return () => {
      mediaQuery.removeEventListener('change', updateTheme);
    };
  });
</script>

{@render children()}