<script setup>
import { ref } from "vue";
import BmmIcon from "./BmmIcon.vue";

/*
  The menu of Theme/Controls.xaml. The import button, the profile button, and the mod
  row all open one.

  An item is `{ label, checked, disabled, children }` or `{ separator: true }`. An item
  that carries children opens a submenu to its right. WPF needs a second template for
  that role; the browser needs one hover state.

  The mark column stays 14 pixels wide on every item, so a menu that offers a choice
  between three routes keeps its labels on one left edge whether the mark shows or not.

  This component draws the panel and nothing else. The caller owns the open state, so a
  row menu at the pointer and a button menu under its button share one panel.
*/
defineProps({
  items: { type: Array, required: true },
});

const emit = defineEmits(["select"]);

const openChild = ref(null);
</script>

<template>
  <div
    class="min-w-[150px] rounded-bmm border border-border-default bg-surface-overlay p-[3px] text-body shadow-lg shadow-black/40"
    role="menu"
  >
    <template v-for="(item, index) in items" :key="index">
      <div v-if="item.separator" class="my-[3px] h-px bg-border-default" role="separator" />

      <div v-else class="relative" @mouseenter="openChild = item.children ? index : null">
        <button
          type="button"
          role="menuitem"
          :disabled="item.disabled"
          :class="[
            'flex w-full items-center gap-1.5 rounded-bmm-sm px-1.5 py-1 text-left',
            item.disabled
              ? 'cursor-default text-text-disabled'
              : 'cursor-pointer text-text-primary hover:bg-surface-hover',
          ]"
          @click="item.children ? (openChild = index) : emit('select', item)"
        >
          <span class="flex w-3.5 shrink-0 justify-center">
            <BmmIcon v-if="item.checked" name="check" :size="12" class="text-accent" />
          </span>
          <span class="flex-1 whitespace-nowrap">{{ item.label }}</span>
          <BmmIcon
            v-if="item.children"
            name="chevron-right"
            :size="12"
            class="text-text-secondary"
          />
        </button>

        <div
          v-if="item.children && openChild === index"
          class="absolute top-[-3px] left-full z-10 pl-0.5"
        >
          <BmmMenu :items="item.children" @select="emit('select', $event)" />
        </div>
      </div>
    </template>
  </div>
</template>
