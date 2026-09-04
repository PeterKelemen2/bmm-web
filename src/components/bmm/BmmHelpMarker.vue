<script setup>
import BmmTooltip from "./BmmTooltip.vue";

/*
  The ? marker of the mod-options panel, from Theme/Parts.xaml. A round quiet glyph with
  a hover fill, never a glyph font.

  The marker shows the comment of the .ini line and nothing else. A comment is not a
  schema, so the text passes through unchanged, and a key with no comment shows no
  marker at all — which is why this renders nothing for empty text.
*/
defineProps({
  text: { type: String, default: "" },
});
</script>

<template>
  <BmmTooltip v-if="text" :text="text">
    <span
      class="inline-flex size-[18px] cursor-help items-center justify-center rounded-full bg-transparent text-body font-semibold text-text-secondary transition-colors duration-100 hover:bg-surface-hover"
      >?</span
    >
  </BmmTooltip>
</template>
