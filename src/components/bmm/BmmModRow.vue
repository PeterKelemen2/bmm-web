<script setup>
import { computed } from "vue";
import BmmIcon from "./BmmIcon.vue";
import BmmToggle from "./BmmToggle.vue";

/*
  The row of the mod list, from the ModRowTemplate of Theme/Parts.xaml. A SurfaceRaised
  fill, default corners, a plain edge. The selected row swaps that edge for the accent.

  A minimum height holds every row at one size, so the row being dragged reads as a
  slot: it recesses to the window fill and shows a dashed accent outline in place of its
  own edge.

  The row sets no opacity for that state. The WPF app bans opacity as a color tool,
  because the software rasterizer of Wine composites it on every repaint and a drag
  repaints often. The colors here follow that rule so the two look the same.

  `ghost` is the third look: the floating copy that follows the pointer during a drag.
  It carries the resting fill and a BorderStrong edge, and the wrapper that positions it
  owns the alpha — see DragGhost.cs, where the same copy is one bitmap and one outline.
*/
const props = defineProps({
  mod: { type: Object, required: true },
  selected: { type: Boolean, default: false },
  /** True on the row that stayed behind as the landing slot. */
  dragging: { type: Boolean, default: false },
  /** True on the floating copy. It answers no pointer and shows no hover. */
  ghost: { type: Boolean, default: false },
});

/*
  One press event and not one per action. The parent selects the row, decides whether
  the press may arm a drag, and holds the grab point — the same split as
  ModList_PreviewMouseLeftButtonDown, which records a candidate and lets the drag
  threshold decide.
*/
const emit = defineEmits(["press", "toggle", "menu"]);

/*
  The second line of the row. Kind, game, file count, size, and — only for a mod that
  overrides the choice of the profile — its own route.
*/
const summary = computed(() => {
  const parts = [props.mod.kind, props.mod.game, `${props.mod.files} files`, props.mod.size];
  if (props.mod.route) parts.push(props.mod.route);
  return parts.join(" · ");
});

const edge = computed(() => {
  if (props.ghost) return "border-border-strong bg-surface-raised";
  if (props.dragging) return "border-border-default bg-surface-base";
  if (props.selected) return "border-accent bg-surface-raised";
  return "border-border-default bg-surface-raised";
});
</script>

<template>
  <div
    :class="[
      'relative mb-1.5 flex min-h-13 items-center rounded-bmm border px-2 py-1.5 transition-colors duration-100',
      edge,
      ghost ? 'pointer-events-none' : '',
    ]"
    @pointerdown="emit('press', $event)"
    @contextmenu.prevent="emit('menu', $event)"
  >
    <!--
      The dashed outline of the ghost slot. A border cannot draw a dash and keep the
      fill, so this is a separate ring over the content, and it exists only while the row
      is the slot that the drop lands in.
    -->
    <div
      v-if="dragging"
      class="pointer-events-none absolute -inset-px rounded-bmm border border-dashed border-accent"
    />

    <!--
      The hit area of the handle. The icon is 10 by 8 pixels and the target is 26 wide
      and the full height of the row, because a pointer over three 1.5 pixel lines
      changed the cursor on every gap between them.

      The cursor sits here and not on the row. A press anywhere on the row still starts
      a drag; the cursor was the part that misled.
    -->
    <div
      :class="[
        'group -my-1.5 flex w-[26px] shrink-0 self-stretch items-center justify-center',
        ghost ? '' : 'cursor-grab',
      ]"
    >
      <BmmIcon
        name="grip"
        :size="14"
        class="text-text-secondary transition-colors duration-100 group-hover:text-text-primary"
      />
    </div>

    <BmmToggle
      :model-value="mod.enabled"
      class="mr-2"
      :title="mod.enabled ? 'Switch this mod off.' : 'Switch this mod on.'"
      @update:model-value="emit('toggle')"
    />

    <span class="mr-2 min-w-[18px] text-hint text-text-secondary">{{ mod.order }}</span>

    <div class="min-w-0 flex-1">
      <div
        :class="['text-body font-semibold', dragging ? 'text-text-secondary' : 'text-text-primary']"
      >
        {{ mod.name }}
      </div>
      <div class="text-hint text-text-secondary">{{ summary }}</div>
    </div>
  </div>
</template>
