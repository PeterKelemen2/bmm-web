<script setup>
import BmmIcon from "./BmmIcon.vue";

/*
  The spinner of Theme/Parts.xaml. Three quarters of a circle, which is the gap that
  makes a rotation readable.

  The arc takes the accent and never the foreground of its host, so it still catches the
  eye on a button that grayed out for the length of its own operation.
*/
defineProps({
  size: { type: Number, default: 14 },
});
</script>

<template>
  <span class="bmm-spin inline-flex text-accent">
    <BmmIcon name="spinner" :size="size" />
  </span>
</template>
