<script setup>
import BmmTooltip from "./BmmTooltip.vue";

/*
  The bottom line of the window, from the StatusBar style of Theme/Controls.xaml. One
  top rule, hint-sized text, TextSecondary.

  The left item says what the application is doing. The right item says what the game
  directory holds, and the version follows it. Both sit in one row on purpose: the state
  has to keep the right edge, and the version reads beside it.

  The tooltip carries the four paths that step 12 took off the main window.
*/
defineProps({
  status: { type: String, default: "" },
  state: { type: String, default: "" },
  version: { type: String, default: "" },
  /** The game, binary, mod store, and workspace paths of the tooltip. */
  paths: { type: Array, default: () => [] },
});
</script>

<template>
  <div
    class="flex items-center gap-3 border-t border-border-default px-1.5 py-1 text-hint text-text-secondary"
  >
    <span class="min-w-0 flex-1 truncate">{{ status }}</span>
    <BmmTooltip v-if="paths.length" :text="paths.join('\n')" width-class="max-w-[420px]">
      <span class="truncate">{{ state }}</span>
    </BmmTooltip>
    <span v-else class="truncate">{{ state }}</span>
    <span v-if="version" class="shrink-0">{{ version }}</span>
  </div>
</template>
