<script setup>
/*
  The bar of an import row, from Theme/Parts.xaml. Four pixels tall, an accent fill on a
  SurfacePressed track, both on RadiusSmall corners.

  The track clips, so the round corner of the indicator stays inside it.
*/
defineProps({
  value: { type: Number, default: 0 },
});
</script>

<template>
  <div class="h-1 w-full overflow-hidden rounded-bmm-sm bg-surface-pressed">
    <div
      class="h-full rounded-bmm-sm bg-accent transition-[width] duration-200 ease-linear"
      :style="{ width: `${Math.min(100, Math.max(0, value))}%` }"
    />
  </div>
</template>
