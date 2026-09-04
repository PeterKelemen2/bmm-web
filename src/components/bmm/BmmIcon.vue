<script setup>
import { computed } from "vue";
import { BMM_ICONS } from "./icons";

const props = defineProps({
  /** A key of BMM_ICONS. */
  name: { type: String, required: true },
  /** Rendered edge length in pixels. The geometry is authored for 16. */
  size: { type: [Number, String], default: 16 },
  strokeWidth: { type: [Number, String], default: 1.5 },
});

const icon = computed(() => BMM_ICONS[props.name]);
</script>

<template>
  <svg
    v-if="icon"
    :width="size"
    :height="size"
    viewBox="0 0 16 16"
    aria-hidden="true"
    focusable="false"
    class="shrink-0 overflow-visible"
  >
    <!--
      The stroke reads currentColor, the same way IconGlyph in Theme/Parts.xaml binds
      the stroke of a Path to the Foreground of the button that holds it. One binding
      gives every icon its disabled color and both outlined colors for free.
    -->
    <g :transform="`translate(${icon.t[0]} ${icon.t[1]})`">
      <path
        :d="icon.d"
        :fill="icon.fill ? 'currentColor' : 'none'"
        :stroke="icon.fill ? 'none' : 'currentColor'"
        :stroke-width="strokeWidth"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>
  </svg>
</template>
