<script setup>
import { computed } from "vue";
import BmmIcon from "./BmmIcon.vue";

/*
  The button of Theme/Controls.xaml. Seven kinds, one template.

  The kind names match the `ui:Kind.Value` attached property of the WPF app one for one,
  so a screen ported from XAML keeps its own vocabulary.

  Disabled is a whole class set and never a `disabled:` variant appended to the enabled
  one. Tailwind emits `hover:` before `disabled:`, so an appended disabled fill would
  lose to a hover fill on a pointer that rests over a grayed-out button.
*/
const props = defineProps({
  kind: {
    type: String,
    default: "default",
    validator: (v) =>
      [
        "default",
        "primary",
        "success",
        "danger",
        "successOutline",
        "dangerOutline",
        "quiet",
      ].includes(v),
  },
  /** A square button that holds one glyph and no label. */
  icon: { type: Boolean, default: false },
  /** An icon button beside a line of hint text. 20 pixels, not 28. */
  small: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  /** Renders the spinner of a long operation to the left of the label. */
  busy: { type: Boolean, default: false },
  title: { type: String, default: undefined },
});

const KINDS = {
  default:
    "bg-surface-raised border-border-default text-text-primary hover:bg-surface-hover active:bg-surface-pressed",
  primary:
    "bg-accent border-accent text-on-accent hover:bg-accent-hover hover:border-accent-hover active:bg-accent-pressed active:border-accent-pressed",
  success:
    "bg-success border-success text-on-accent hover:bg-success-hover hover:border-success-hover active:bg-success-pressed active:border-success-pressed",
  danger:
    "bg-danger border-danger text-on-accent hover:bg-danger-hover hover:border-danger-hover active:bg-danger-pressed active:border-danger-pressed",
  // The two outlined modes. A colored edge and colored text over no fill.
  successOutline:
    "bg-transparent border-success text-success hover:bg-success-subtle hover:border-success-hover hover:text-success-hover active:border-success-pressed active:text-success-pressed",
  dangerOutline:
    "bg-transparent border-danger text-danger hover:bg-danger-subtle hover:border-danger-hover hover:text-danger-hover active:border-danger-pressed active:text-danger-pressed",
  // A Quiet button carries no fill until the pointer enters it.
  quiet:
    "bg-transparent border-transparent text-text-primary hover:bg-surface-hover active:bg-surface-pressed",
};

const DISABLED = "bg-surface-raised border-border-default text-text-disabled cursor-default";

const classes = computed(() => [
  "inline-flex items-center justify-center gap-1.5 border rounded-bmm text-body",
  "transition-colors duration-100 outline-none select-none",
  props.icon
    ? props.small
      ? "size-5 min-w-0 p-0"
      : "size-7 min-w-0 p-0"
    : "min-h-7 min-w-20 px-2.5 py-1",
  props.disabled ? DISABLED : `cursor-pointer focus-visible:border-accent ${KINDS[props.kind]}`,
]);
</script>

<template>
  <button
    type="button"
    :class="classes"
    :disabled="disabled"
    :title="title"
    :aria-label="icon ? title : undefined"
  >
    <!--
      The spinner appears only while the operation runs, so an idle button carries no
      spinner and no gap. The button grows by the width of the spinner when its
      operation starts, and that growth is the point — a reserved gap sits in the button
      at all times and says nothing.

      The arc takes the accent and never the foreground of the button. A button grays
      out while its operation runs, and the spinner is the one part of it that still has
      to catch the eye.
    -->
    <span v-if="busy" class="bmm-spin text-accent inline-flex">
      <BmmIcon name="spinner" :size="14" />
    </span>
    <slot />
  </button>
</template>
