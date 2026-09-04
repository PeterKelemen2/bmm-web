<script setup>
import BmmIcon from "./BmmIcon.vue";

/*
  The tab strip and the card that holds it, from Theme/Controls.xaml.

  The strip sits inside the card, above the body, so a tab draws no edge of its own. The
  selected tab draws an accent block with OnAccent text. An unselected tab shows
  TextSecondary and no fill, and takes a SurfaceHover block under the pointer.

  The block takes the default radius and never a full one. A full radius turns a short
  header such as "Mod" or "Log" into an oval, because a rounded box clamps its radius to
  half of its shorter side.

  A tab is `{ id, label, count, dot }`. Two headers of the main window carry state:
  Conflicts shows a count, and Loader shows a dot while a loader contest has no answer.
  A count of zero draws no suffix — a profile with three conflicts and a profile with
  none drew the same header before.
*/
defineProps({
  tabs: { type: Array, required: true },
  modelValue: { type: String, required: true },
  translucent: { type: Boolean, default: false },
});

const emit = defineEmits(["update:modelValue"]);
</script>

<template>
  <div
    :class="[
      'flex min-h-0 flex-col rounded-bmm-card border border-border-default',
      translucent ? 'bg-surface-translucent' : 'bg-surface-raised',
    ]"
  >
    <!--
      A wrapping row and never a fixed strip. The panel wraps its headers to a second
      row when the splitter makes it narrow.
    -->
    <div class="flex flex-wrap gap-1 px-1 pt-1.5 pb-0.5" role="tablist">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        role="tab"
        :aria-selected="tab.id === modelValue"
        :class="[
          'flex cursor-pointer items-center gap-1 rounded-bmm px-2.5 py-1 text-body transition-colors duration-100',
          tab.id === modelValue
            ? 'bg-accent text-on-accent'
            : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary',
        ]"
        @click="emit('update:modelValue', tab.id)"
      >
        <span>{{ tab.label }}</span>
        <span v-if="tab.count">({{ tab.count }})</span>
        <BmmIcon v-if="tab.dot" name="dot" :size="10" class="text-warning" />
      </button>
    </div>

    <div class="min-h-0 flex-1">
      <slot />
    </div>
  </div>
</template>
