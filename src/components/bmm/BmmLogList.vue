<script setup>
import { ref } from "vue";

/*
  The log and the conflict list. A themed list box of monospace lines.

  A monospace family aligns a column of paths, and both lists hold paths. A conflict
  line reads in WarningDefault; a log line reads in TextPrimary.

  Every line wraps. The WPF list has to disable its horizontal scroll bar to get that,
  because any other value gives the item an endless width to measure in. Here it comes
  from `break-all` and a container that never scrolls sideways.

  Selection is real, so the "Copy" of the row menu has something to copy. A press
  selects one line, Ctrl adds one, and Shift adds the range from the last press.
*/
const props = defineProps({
  lines: { type: Array, required: true },
  tone: { type: String, default: "log", validator: (v) => ["log", "conflict"].includes(v) },
});

const selected = ref(new Set());
const anchor = ref(null);

function onPress(index, event) {
  const next = new Set(props.tone === "log" && event.ctrlKey ? selected.value : []);
  if (event.shiftKey && anchor.value !== null) {
    const [from, to] = [anchor.value, index].sort((a, b) => a - b);
    for (let i = from; i <= to; i += 1) next.add(i);
  } else {
    if (next.has(index)) next.delete(index);
    else next.add(index);
    anchor.value = index;
  }
  selected.value = next;
}
</script>

<template>
  <div class="bmm-scroll h-full overflow-y-auto">
    <button
      v-for="(line, index) in lines"
      :key="index"
      type="button"
      :class="[
        'block w-full cursor-default px-1.5 py-1 text-left font-mono text-hint break-all whitespace-pre-wrap',
        tone === 'conflict' ? 'text-warning' : 'text-text-primary',
        selected.has(index) ? 'bg-surface-pressed' : 'hover:bg-surface-hover',
      ]"
      @click="onPress(index, $event)"
    >
      {{ line }}
    </button>
  </div>
</template>
