<script setup>
import { ref } from "vue";

/*
  The tooltip of Theme/Controls.xaml. SurfaceOverlay on a plain edge, hint-sized text,
  no shadow.

  It opens on hover and on keyboard focus. A tooltip that only answers a pointer hides
  the name of every icon button from a keyboard, and an icon button has no other name.
*/
defineProps({
  text: { type: String, required: true },
  placement: { type: String, default: "top" },
  /** The paths tooltip of the status bar wraps at 420 pixels. */
  widthClass: { type: String, default: "max-w-[280px]" },
});

const shown = ref(false);

const POSITION = {
  top: "bottom-[calc(100%+4px)] left-1/2 -translate-x-1/2",
  bottom: "top-[calc(100%+4px)] left-1/2 -translate-x-1/2",
  left: "right-[calc(100%+4px)] top-1/2 -translate-y-1/2",
  right: "left-[calc(100%+4px)] top-1/2 -translate-y-1/2",
};
</script>

<template>
  <span
    class="relative inline-flex"
    @mouseenter="shown = true"
    @mouseleave="shown = false"
    @focusin="shown = true"
    @focusout="shown = false"
  >
    <slot />
    <span
      v-if="shown"
      role="tooltip"
      :class="[
        'pointer-events-none absolute z-50 rounded-bmm border border-border-default bg-surface-overlay px-1.5 py-1',
        'text-hint leading-snug text-text-primary whitespace-pre-line',
        widthClass,
        POSITION[placement],
      ]"
      >{{ text }}</span
    >
  </span>
</template>
