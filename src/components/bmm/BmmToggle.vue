<script setup>
import { computed } from "vue";

/*
  The toggle pill of Theme/Controls.xaml. A 36 by 20 track with a 14 pixel knob.

  The knob moves with a transform and never with a margin, the same as the WPF version.
  A transform marks one small rectangle dirty and runs no layout pass.
*/
const props = defineProps({
  modelValue: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  title: { type: String, default: undefined },
});

const emit = defineEmits(["update:modelValue"]);

/*
  A disabled pill still has to read as on or as off, so the two states need two class
  sets. One rule over both would make a locked pill look off whatever it holds. There is
  no muted accent token, so the on state borrows BorderStrong.
*/
const trackClasses = computed(() => {
  if (props.disabled) {
    return props.modelValue
      ? "bg-border-strong border-border-strong cursor-default"
      : "bg-surface-raised border-border-default cursor-default";
  }
  return props.modelValue
    ? "bg-accent border-accent hover:bg-accent-hover hover:border-accent-hover active:bg-accent-pressed active:border-accent-pressed cursor-pointer"
    : "bg-surface-raised border-border-default hover:bg-surface-hover hover:border-border-strong active:bg-surface-pressed cursor-pointer";
});

const knobColor = computed(() => {
  if (props.disabled) return "bg-text-disabled";
  return props.modelValue ? "bg-on-accent" : "bg-text-secondary";
});
</script>

<template>
  <button
    type="button"
    role="switch"
    :aria-checked="modelValue"
    :disabled="disabled"
    :title="title"
    :class="[
      'relative h-5 w-9 shrink-0 rounded-[10px] border outline-none transition-colors duration-100',
      'focus-visible:border-border-strong',
      trackClasses,
    ]"
    @click="emit('update:modelValue', !modelValue)"
  >
    <span
      :class="[
        'absolute top-1/2 left-[3px] size-3.5 -translate-y-1/2 rounded-full transition-transform duration-[120ms]',
        knobColor,
        modelValue ? 'translate-x-3.5' : 'translate-x-0',
      ]"
    />
  </button>
</template>
