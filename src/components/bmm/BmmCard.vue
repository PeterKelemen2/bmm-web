<script setup>
/*
  The card of Theme/Controls.xaml — one style replaces every GroupBox in the window.

  A card with no header hides the header row and shows the body alone. The mod-list card
  depends on that: without it the empty header still takes its margin, and the card then
  starts four pixels lower than the tab card beside it.

  `translucent` picks SurfaceRaisedTranslucent over SurfaceRaised. The mod-list card and
  the tab card use it so the per-game hero image shows through them.
*/
defineProps({
  header: { type: String, default: undefined },
  translucent: { type: Boolean, default: false },
  /** Body padding. The mod-list card uses 4, a settings section uses 6. */
  padding: { type: String, default: "p-1.5" },
});
</script>

<template>
  <div class="flex min-h-0 flex-col">
    <div
      v-if="header || $slots.header"
      class="mb-1 ml-0.5 text-heading font-semibold text-text-primary"
    >
      <slot name="header">{{ header }}</slot>
    </div>
    <div
      :class="[
        'min-h-0 flex-1 rounded-bmm-card border border-border-default',
        translucent ? 'bg-surface-translucent' : 'bg-surface-raised',
        padding,
      ]"
    >
      <slot />
    </div>
  </div>
</template>
