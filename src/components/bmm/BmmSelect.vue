<script setup>
import { computed } from "vue";
import { usePopup } from "./usePopup";

/*
  The combo box of Theme/Controls.xaml. The toggle, the arrow, the popup, and the item.

  The popup keeps a full opaque SurfaceOverlay fill under its rounded corners. A
  translucent one would show the row behind it through the corner.

  `options` takes plain strings or `{ value, label }` objects. The game picker of the
  main window names the game with an item template and never a display path, so the
  object form exists for it.
*/
const props = defineProps({
  modelValue: { type: [String, Number], default: undefined },
  options: { type: Array, default: () => [] },
  disabled: { type: Boolean, default: false },
  placeholder: { type: String, default: "" },
  /** Matches the ComboBox width of the game picker (220) and the profile picker (200). */
  widthClass: { type: String, default: "w-full" },
});

const emit = defineEmits(["update:modelValue"]);

const { rootEl, open, toggle, close } = usePopup();

const items = computed(() =>
  props.options.map((o) =>
    typeof o === "object" && o !== null ? o : { value: o, label: String(o) },
  ),
);

const selectedLabel = computed(
  () => items.value.find((i) => i.value === props.modelValue)?.label ?? props.placeholder,
);

function pick(item) {
  emit("update:modelValue", item.value);
  close();
}
</script>

<template>
  <div ref="rootEl" :class="['relative', widthClass]">
    <button
      type="button"
      :disabled="disabled"
      :aria-expanded="open"
      :class="[
        'flex h-7 w-full items-center rounded-bmm border pr-6 pl-2 text-left text-body',
        'outline-none transition-colors duration-100',
        disabled
          ? 'cursor-default border-border-default bg-surface-raised text-text-disabled'
          : [
              'cursor-pointer bg-surface-raised text-text-primary hover:bg-surface-hover',
              open ? 'border-border-strong' : 'border-border-default',
            ],
      ]"
      @click="toggle()"
    >
      <span class="truncate">{{ selectedLabel }}</span>
      <span
        class="pointer-events-none absolute inset-y-0 right-0 flex w-6 items-center justify-center"
      >
        <svg width="10" height="7" viewBox="-1 -1 10 7" class="overflow-visible">
          <path
            d="M 0,0 L 4,5 L 8,0"
            fill="none"
            :stroke="disabled ? 'var(--color-text-disabled)' : 'var(--color-text-secondary)'"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
    </button>

    <div
      v-if="open"
      class="bmm-scroll absolute top-[calc(100%+2px)] left-0 z-50 max-h-[300px] min-w-full overflow-y-auto rounded-bmm border border-border-default bg-surface-overlay p-0.5"
    >
      <button
        v-for="item in items"
        :key="String(item.value)"
        type="button"
        :class="[
          'block w-full cursor-pointer px-2 py-1 text-left text-body whitespace-nowrap',
          item.value === modelValue
            ? 'bg-surface-pressed text-text-primary'
            : 'text-text-primary hover:bg-surface-hover',
        ]"
        @click="pick(item)"
      >
        {{ item.label }}
      </button>
    </div>
  </div>
</template>
