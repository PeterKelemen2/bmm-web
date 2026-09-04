<script setup>
/*
  The plus of the empty mod list, from the AddModButton style of Theme/Parts.xaml. A 76
  pixel square card with a drawn cross, big enough to read as the one thing to press in
  an empty panel.

  The whole face turns accent under the pointer and the cross flips to OnAccent, so the
  target is the card and not the glyph.
*/
defineProps({
  disabled: { type: Boolean, default: false },
  title: { type: String, default: "Add a mod from an archive or a folder." },
});
</script>

<template>
  <button
    type="button"
    :disabled="disabled"
    :title="title"
    :class="[
      'group inline-flex size-[76px] items-center justify-center rounded-bmm-card border transition-colors duration-100',
      disabled
        ? 'cursor-default border-border-default bg-surface-raised'
        : 'cursor-pointer border-border-strong bg-surface-overlay hover:border-accent hover:bg-accent active:border-accent-pressed active:bg-accent-pressed',
    ]"
  >
    <svg width="28" height="28" viewBox="-1 -1 30 30" class="overflow-visible">
      <path
        d="M 0,14 L 28,14 M 14,0 L 14,28"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        :class="
          disabled
            ? 'text-text-disabled'
            : 'text-text-secondary transition-colors duration-100 group-hover:text-on-accent'
        "
      />
    </svg>
  </button>
</template>
