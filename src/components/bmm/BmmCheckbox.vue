<script setup>
import { computed } from "vue";
import BmmIcon from "./BmmIcon.vue";

/*
  The check box of Theme/Controls.xaml. A 16 pixel box with a drawn check mark, never a
  glyph font.
*/
const props = defineProps({
  modelValue: { type: Boolean, default: false },
  label: { type: String, default: "" },
  disabled: { type: Boolean, default: false },
  /** The variant list draws its name in SemiBold. */
  strong: { type: Boolean, default: false },
  title: { type: String, default: undefined },
});

const emit = defineEmits(["update:modelValue"]);

/*
  A disabled box keeps its accent fill and takes the plain edge. That is the trigger
  order of the XAML: IsEnabled False sets the border alone, so a locked box still reads
  as checked. Only the label dims.
*/
const boxClasses = computed(() => {
  if (props.disabled) {
    return props.modelValue
      ? "bg-accent border-border-default"
      : "bg-surface-raised border-border-default";
  }
  return props.modelValue
    ? "bg-accent border-accent"
    : "bg-surface-raised border-border-default group-hover:border-border-strong";
});
</script>

<template>
  <label
    :title="title"
    :class="[
      'group inline-flex items-center gap-1.5 text-body select-none',
      disabled ? 'cursor-default text-text-disabled' : 'cursor-pointer text-text-primary',
    ]"
  >
    <input
      type="checkbox"
      class="sr-only peer"
      :checked="modelValue"
      :disabled="disabled"
      @change="emit('update:modelValue', $event.target.checked)"
    />
    <span
      :class="[
        'inline-flex size-4 shrink-0 items-center justify-center rounded-bmm-sm border transition-colors duration-100',
        'peer-focus-visible:border-accent',
        boxClasses,
      ]"
    >
      <BmmIcon v-if="modelValue" name="check" :size="12" :stroke-width="2" class="text-on-accent" />
    </span>
    <span v-if="label || $slots.default" :class="strong ? 'font-semibold' : ''">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>
