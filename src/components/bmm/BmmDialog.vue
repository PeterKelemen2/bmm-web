<script setup>
/*
  The dialogs of src/BlackboxModManager.App/Views — Confirm, Message, Choice, and
  TextPrompt. All four are a SurfaceBase panel of one fixed width with a 16 pixel
  margin, so one component draws the shell and the caller fills the body and the row of
  buttons.

  The Message dialog puts its heading in DangerDefault, because it only ever reports a
  failure. `tone` picks that.

  No dialog here answers itself on Enter. A destructive question must not: in the WPF
  app "No" holds the focus and is both the cancel and the default button.
*/
defineProps({
  heading: { type: String, default: undefined },
  tone: { type: String, default: "default", validator: (v) => ["default", "danger"].includes(v) },
  /** ConfirmWindow is 460 wide, MessageWindow 620. */
  widthClass: { type: String, default: "w-[460px]" },
});
</script>

<template>
  <div
    :class="[
      'max-w-full rounded-bmm-card border border-border-default bg-surface-base p-4 shadow-2xl shadow-black/50',
      widthClass,
    ]"
    role="dialog"
  >
    <div
      v-if="heading"
      :class="[
        'mb-2 text-body font-semibold',
        tone === 'danger' ? 'text-danger' : 'text-text-primary',
      ]"
    >
      {{ heading }}
    </div>
    <div class="text-body text-text-primary">
      <slot />
    </div>
    <div v-if="$slots.actions" class="mt-4 flex items-center justify-end gap-1.5">
      <slot name="actions" />
    </div>
  </div>
</template>
