<script setup>
import BmmProgressBar from "./BmmProgressBar.vue";

/*
  The row of an import that still runs, from the ImportRowTemplate of Theme/Parts.xaml.
  It carries the accent edge, so it reads as the one row of the list that is not a mod
  yet.

  The row holds no handle, no toggle, and no menu. An import is not a mod until the store
  holds it, and none of those three actions has anything to act on.

  A step that counts no file draws no bar. A bar at zero reads as a dead import.
*/
defineProps({
  item: { type: Object, required: true },
});
</script>

<template>
  <div
    class="mb-1.5 flex min-h-13 flex-col justify-center rounded-bmm border border-accent bg-surface-raised px-2 py-1.5"
  >
    <div class="text-body font-semibold text-text-primary">{{ item.name }}</div>
    <div class="truncate text-hint text-text-secondary">{{ item.line }}</div>
    <BmmProgressBar v-if="item.percent !== null" :value="item.percent" class="mt-1.5" />
  </div>
</template>
