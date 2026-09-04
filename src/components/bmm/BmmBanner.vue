<script setup>
import BmmIcon from "./BmmIcon.vue";
import BmmButton from "./BmmButton.vue";

/*
  The two messages of the action area of MainWindow.xaml.

  The block form is the banner of a run that failed. It sits beside the modal error
  dialog and not instead of it, so the failure stays on screen after the user closes
  that dialog. Dismiss clears it, and so does the next run.

  The inline form is the warning of a profile that the game directory does not hold yet.
  It appears when the user adds a mod, switches one on or off, moves one, or answers a
  question, and it goes away on the next deploy.

  Both trim their message. A long line must never push the action buttons off the right
  edge of a narrow window.
*/
defineProps({
  text: { type: String, required: true },
  tone: { type: String, default: "danger", validator: (v) => ["danger", "warning"].includes(v) },
  /** No fill and no edge. The pending-changes warning of the action row. */
  inline: { type: Boolean, default: false },
  dismissible: { type: Boolean, default: false },
});

defineEmits(["dismiss"]);
</script>

<template>
  <div
    v-if="inline"
    class="flex min-w-0 items-center gap-1.5"
    :class="tone === 'danger' ? 'text-danger' : 'text-warning'"
  >
    <BmmIcon name="warning" :size="14" />
    <span class="truncate text-body" :title="text">{{ text }}</span>
  </div>

  <div
    v-else
    class="flex items-center gap-2 rounded-bmm border px-2.5 py-2"
    :class="
      tone === 'danger'
        ? 'border-danger bg-danger-subtle text-danger'
        : 'border-warning bg-surface-raised text-warning'
    "
  >
    <BmmIcon name="warning" :size="14" />
    <span class="min-w-0 flex-1 truncate text-body" :title="text">{{ text }}</span>
    <BmmButton v-if="dismissible" kind="default" @click="$emit('dismiss')">Dismiss</BmmButton>
  </div>
</template>
