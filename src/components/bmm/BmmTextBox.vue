<script setup>
/*
  The text box of Theme/Controls.xaml. A rounded border, a focus border, and a dimmer
  fill for the read-only variant.
*/
const props = defineProps({
  modelValue: { type: [String, Number], default: "" },
  placeholder: { type: String, default: undefined },
  disabled: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false },
  /** A read-only multi-line box. The message dialog uses one for a library error. */
  multiline: { type: Boolean, default: false },
  rows: { type: Number, default: 4 },
  align: { type: String, default: "left" },
});

const emit = defineEmits(["update:modelValue"]);

const base = [
  "w-full rounded-bmm border text-body outline-none transition-colors duration-100",
  "px-1.5 py-1 caret-text-primary selection:bg-accent selection:text-on-accent",
  "placeholder:text-text-disabled",
];
</script>

<template>
  <textarea
    v-if="multiline"
    :class="[
      ...base,
      'bmm-scroll resize-none leading-relaxed',
      readonly ? 'bg-surface-overlay' : 'bg-surface-raised',
      disabled
        ? 'border-border-default text-text-disabled'
        : 'border-border-default text-text-primary focus:border-border-strong',
    ]"
    :rows="rows"
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :readonly="readonly"
    @input="emit('update:modelValue', $event.target.value)"
  />
  <input
    v-else
    type="text"
    :class="[
      ...base,
      'h-7',
      align === 'center' ? 'text-center' : align === 'right' ? 'text-right' : 'text-left',
      readonly ? 'bg-surface-overlay' : 'bg-surface-raised',
      disabled
        ? 'border-border-default text-text-disabled'
        : 'border-border-default text-text-primary focus:border-border-strong',
    ]"
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :readonly="readonly"
    @input="emit('update:modelValue', $event.target.value)"
  />
</template>
