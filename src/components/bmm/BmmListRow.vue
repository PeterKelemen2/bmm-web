<script setup>
/*
  The list row of Theme/Parts.xaml. The variant list, the loader list, and the folder
  list all share it: one bottom rule, six pixels of padding under the content, six more
  of margin below.

  `last` drops the rule. The XAML draws it on every row, including the final one; a
  browser can ask for `:last-child` instead, so the caller passes the flag where a
  trailing rule would read as an unfinished list.
*/
defineProps({
  last: { type: Boolean, default: false },
});
</script>

<template>
  <div :class="['pb-1.5', last ? '' : 'mb-1.5 border-b border-border-default']">
    <slot />
  </div>
</template>
