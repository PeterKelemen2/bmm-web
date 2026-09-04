<script setup>
import { computed } from "vue";

/*
  The radio button of Theme/Controls.xaml. The check box with a round box and a drawn
  dot. An ellipse of a fixed size centers itself, so this one needs no geometry.
*/
const props = defineProps({
  modelValue: { type: [String, Number, Boolean], default: undefined },
  value: { type: [String, Number, Boolean], required: true },
  name: { type: String, required: true },
  label: { type: String, default: "" },
  disabled: { type: Boolean, default: false },
});

const emit = defineEmits(["update:modelValue"]);

const checked = computed(() => props.modelValue === props.value);

const boxClasses = computed(() => {
  if (props.disabled) {
    return checked.value
      ? "bg-accent border-border-default"
      : "bg-surface-raised border-border-default";
  }
  return checked.value
    ? "bg-accent border-accent"
    : "bg-surface-raised border-border-default group-hover:border-border-strong";
});
</script>

<template>
  <label
    :class="[
      'group inline-flex items-center gap-1.5 text-body select-none',
      disabled ? 'cursor-default text-text-disabled' : 'cursor-pointer text-text-primary',
    ]"
  >
    <input
      type="radio"
      class="sr-only peer"
      :name="name"
      :checked="checked"
      :disabled="disabled"
      @change="emit('update:modelValue', value)"
    />
    <span
      :class="[
        'inline-flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors duration-100',
        'peer-focus-visible:border-accent',
        boxClasses,
      ]"
    >
      <span v-if="checked" class="size-2 rounded-full bg-on-accent" />
    </span>
    <span v-if="label || $slots.default"
      ><slot>{{ label }}</slot></span
    >
  </label>
</template>
