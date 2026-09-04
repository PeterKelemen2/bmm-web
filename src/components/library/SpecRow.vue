<script setup>
/*
  One specimen. The label names the state, and the tray behind it carries the surface
  the control is meant to sit on — SurfaceBase for a control of the window, and nothing
  else, so a contrast problem shows here rather than on the page.
*/
defineProps({
  label: { type: String, default: "" },
  /** A card control needs SurfaceBase behind it; a row control needs SurfaceRaised. */
  surface: {
    type: String,
    default: "base",
    validator: (v) => ["base", "raised", "none"].includes(v),
  },
  /** Lay the specimens out in a column instead of a wrapping row. */
  stack: { type: Boolean, default: false },
});

const SURFACES = {
  base: "bg-surface-base border border-border-default",
  raised: "bg-surface-raised border border-border-default",
  none: "",
};
</script>

<template>
  <div>
    <p v-if="label" class="mono-kicker mb-1.5 text-[0.625rem] text-text-disabled">{{ label }}</p>
    <div
      :class="[
        'rounded-bmm-card p-4',
        SURFACES[surface],
        stack ? 'flex flex-col gap-3' : 'flex flex-wrap items-center gap-3',
      ]"
    >
      <slot />
    </div>
  </div>
</template>
