<script setup>
import { computed, onBeforeUnmount, ref } from "vue";

import BmmAddModButton from "@/components/bmm/BmmAddModButton.vue";
import BmmButton from "@/components/bmm/BmmButton.vue";
import BmmCard from "@/components/bmm/BmmCard.vue";
import BmmIcon from "@/components/bmm/BmmIcon.vue";
import BmmImportRow from "@/components/bmm/BmmImportRow.vue";
import BmmMenu from "@/components/bmm/BmmMenu.vue";
import BmmModRow from "@/components/bmm/BmmModRow.vue";
import { usePopup } from "@/components/bmm/usePopup";
import { useMockApp } from "./useMockApp";

/*
  The left card of the window. A four-glyph toolbar and a row list.

  The three buttons on the right act on the selected mod, and all three gray out while
  nothing is selected — the same rule as CanActOnMod in the real view model.

  The list is a row list and not a table, so a row can carry a drag handle and a drop
  can reorder it. The row being dragged travels inside the list to the slot the drop
  lands on and draws as the ghost of that slot.
*/
const {
  state,
  canActOnMod,
  selectMod,
  toggleMod,
  moveSelected,
  moveMod,
  removeSelected,
  startImport,
  markPending,
  note,
} = useMockApp();

const {
  rootEl: importMenuEl,
  open: importMenuOpen,
  toggle: toggleImportMenu,
  close: closeImportMenu,
} = usePopup();
const { rootEl: rowMenuEl, open: rowMenuOpen, close: closeRowMenu } = usePopup();
const rowMenuAt = ref({ x: 0, y: 0 });
const rowMenuMod = ref(null);

const rows = computed(() => state.mods.map((mod, index) => ({ ...mod, order: index + 1 })));

const IMPORT_ITEMS = [
  { label: "Archive…", action: "archive" },
  { label: "Folder…", action: "folder" },
];

/* The two mod actions that the toolbar does not hold. */
const rowMenuItems = computed(() => {
  const mod = rowMenuMod.value;
  return [
    { label: "Set the game of this mod", action: "game" },
    { separator: true },
    {
      label: "Deploy this mod with",
      children: [
        { label: "Profile default", action: "route:inherit", checked: !mod?.route },
        {
          label: "Container engine",
          action: "route:native",
          checked: mod?.route === "Container engine",
        },
        { label: "Binary 2.8.3", action: "route:binary", checked: mod?.route === "Binary 2.8.3" },
      ],
    },
    { separator: true },
    { label: "Remove from the store", action: "remove" },
  ];
});

function openRowMenu(mod, event) {
  selectMod(mod.id);
  rowMenuMod.value = mod;
  const host = event.target.closest("[data-mod-list]").getBoundingClientRect();
  rowMenuAt.value = { x: event.clientX - host.left, y: event.clientY - host.top };
  rowMenuOpen.value = true;
}

function onRowMenuSelect(item) {
  const mod = state.mods.find((m) => m.id === rowMenuMod.value?.id);
  closeRowMenu();
  if (!mod) return;
  if (item.action === "remove") {
    selectMod(mod.id);
    removeSelected();
    return;
  }
  if (item.action === "game") {
    note(`${mod.name} still names ${state.game}. The picker of the real window opens here.`);
    return;
  }
  const route = {
    "route:inherit": null,
    "route:native": "Container engine",
    "route:binary": "Binary 2.8.3",
  }[item.action];
  mod.route = route;
  markPending(
    route
      ? `The mod "${mod.name}" deploys through ${route}.`
      : `The mod "${mod.name}" follows the profile, which deploys through Container engine.`,
  );
}

/*
  The drag, as MainWindow.xaml.cs runs it.

  A press records a candidate and arms nothing. The drag starts only once the pointer has
  travelled past a threshold, so a press that means "select this row" or "hit this
  toggle" keeps its click. Arming on the first pixel is what made this feel clunky, and
  it is the bug the WPF comment warns about: "A drag that starts on the first pixel
  breaks every click."

  Once armed there are two visuals, not one:

  - The floating copy follows the pointer wherever it goes, at 80 percent, with a
    BorderStrong edge. That is DragGhost.cs. It keeps the point the user took hold of
    under the pointer, so the row does not jump when the drag starts.
  - The row itself stays in the list and travels to the slot the drop lands on, where it
    draws as the dashed ghost of that slot.

  A press on a control surface — a button or the toggle — never arms a drag, because the
  handler sees every press inside a row and a small movement would then steal the click.
*/
const DRAG_THRESHOLD = 4;

const listEl = ref(null);
const hostEl = ref(null);

/** The press that has not become a drag yet. */
let candidate = null;
/** Where the row sat in the list when the drag started, for the Escape cancel. */
let originalIndex = -1;

const dragFrom = ref(null);
const ghost = ref(null);

const draggedMod = computed(() =>
  dragFrom.value === null ? null : (rows.value[dragFrom.value] ?? null),
);

function onRowPress(index, event) {
  /* The right button opens the menu, and the menu handler selects the row itself. */
  if (event.button !== 0) return;

  selectMod(state.mods[index].id);

  if (state.busy) return;
  /* Touch scrolls the list. The two toolbar buttons move a row without a pointer. */
  if (event.pointerType === "touch") return;
  if (event.target.closest("button, input, label, a, select, textarea")) return;

  const row = event.target.closest("[data-mod-row]");
  if (!row) return;

  const box = row.getBoundingClientRect();

  candidate = {
    index,
    startX: event.clientX,
    startY: event.clientY,
    /* Where inside the row the user took hold of it. */
    grabX: event.clientX - box.left,
    grabY: event.clientY - box.top,
    width: box.width,
    height: box.height,
  };

  /*
    The press must not start a text selection. Without this, a drag of any length leaves
    the row name and the summary line highlighted behind the pointer.
  */
  event.preventDefault();

  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
  window.addEventListener("pointercancel", onCancel);
  window.addEventListener("keydown", onKeyDown);
}

function arm() {
  dragFrom.value = candidate.index;
  originalIndex = candidate.index;
  ghost.value = { x: 0, y: 0, width: candidate.width, height: candidate.height };

  /*
    One cursor for the whole drag, and no selection anywhere on the page. The class goes
    on the root element, because the pointer leaves this panel and the rule has to hold
    wherever it lands. ModList_GiveFeedback pins one cursor for the same reason.
  */
  document.documentElement.classList.add("bmm-dragging");
}

function onPointerMove(event) {
  if (!candidate) return;

  if (dragFrom.value === null) {
    if (
      Math.abs(event.clientX - candidate.startX) < DRAG_THRESHOLD &&
      Math.abs(event.clientY - candidate.startY) < DRAG_THRESHOLD
    )
      return;

    arm();
  }

  /* The floating copy follows the pointer whatever it sits over. */
  const host = hostEl.value.getBoundingClientRect();
  ghost.value = {
    ...ghost.value,
    x: event.clientX - host.left - candidate.grabX,
    y: event.clientY - host.top - candidate.grabY,
  };

  /*
    Only the landing slot waits for a hit on a row. A miss changes nothing: the pointer
    crosses the gap between two rows on the way to the next one, and a handler that
    cleared the slot there would make the row blink once per crossing.
  */
  const boxes = [...listEl.value.querySelectorAll("[data-mod-row]")];
  const over = boxes.findIndex((el) => {
    const box = el.getBoundingClientRect();
    return event.clientY >= box.top && event.clientY <= box.bottom;
  });
  if (over < 0) return;

  const from = dragFrom.value;
  const box = boxes[over].getBoundingClientRect();

  /*
    The pointer past the middle of a row means the far side of that row. A row that
    travels down passes over the target, so the index of the target is already the index
    that the dragged row takes.
  */
  const second = event.clientY >= box.top + box.height / 2;
  let to = over;
  if (from < to && !second) to -= 1;
  else if (from > to && second) to += 1;

  if (to === from) return;

  moveMod(from, to);
  dragFrom.value = to;
}

function onPointerUp() {
  const moved = dragFrom.value !== null && dragFrom.value !== originalIndex;
  const mod = moved ? state.mods[dragFrom.value] : null;

  release();

  if (mod) markPending(`${mod.name} moved to place ${state.mods.indexOf(mod) + 1}.`);
}

/* Escape cancels the drag, and the list goes back to the order it held on disk. */
function onKeyDown(event) {
  if (event.key !== "Escape" || dragFrom.value === null) return;
  moveMod(dragFrom.value, originalIndex);
  release();
}

function onCancel() {
  if (dragFrom.value !== null) moveMod(dragFrom.value, originalIndex);
  release();
}

function release() {
  candidate = null;
  originalIndex = -1;
  dragFrom.value = null;
  ghost.value = null;
  document.documentElement.classList.remove("bmm-dragging");
  window.removeEventListener("pointermove", onPointerMove);
  window.removeEventListener("pointerup", onPointerUp);
  window.removeEventListener("pointercancel", onCancel);
  window.removeEventListener("keydown", onKeyDown);
}

onBeforeUnmount(release);
</script>

<template>
  <BmmCard translucent padding="p-1" class="min-w-0">
    <div ref="hostEl" data-mod-list class="relative flex h-full min-h-0 flex-col">
      <!--
        The mod toolbar. Four glyphs and no label, so the tooltip of each button is the
        only name that it has.
      -->
      <div class="mb-1.5 flex items-center gap-1.5 px-0.5 pt-0.5">
        <div ref="importMenuEl" class="relative">
          <BmmButton
            icon
            title="Add a mod from an archive or a folder."
            :disabled="!!state.busy"
            @click="toggleImportMenu()"
          >
            <BmmIcon name="plus" />
          </BmmButton>
          <div v-if="importMenuOpen" class="absolute top-[calc(100%+2px)] left-0 z-40">
            <BmmMenu
              :items="IMPORT_ITEMS"
              @select="
                (item) => {
                  closeImportMenu();
                  startImport(item.action);
                }
              "
            />
          </div>
        </div>

        <div class="flex-1" />

        <BmmButton icon title="Move up" :disabled="!canActOnMod" @click="moveSelected(-1)">
          <BmmIcon name="chevron-up" />
        </BmmButton>
        <BmmButton icon title="Move down" :disabled="!canActOnMod" @click="moveSelected(1)">
          <BmmIcon name="chevron-down" />
        </BmmButton>
        <BmmButton
          icon
          kind="dangerOutline"
          title="Remove the mod and delete its files."
          class="ml-1.5"
          :disabled="!canActOnMod"
          @click="removeSelected"
        >
          <BmmIcon name="trash" />
        </BmmButton>
      </div>

      <!--
        The whole panel is the drop target of a file drag in the real window, which is
        why the list and the space below the last row share one scrolling box.
      -->
      <div ref="listEl" class="bmm-scroll min-h-0 flex-1 overflow-y-auto pr-0.5">
        <BmmModRow
          v-for="(mod, index) in rows"
          :key="mod.id"
          data-mod-row
          :mod="mod"
          :selected="mod.id === state.selectedId"
          :dragging="dragFrom === index"
          @press="onRowPress(index, $event)"
          @toggle="toggleMod(mod.id)"
          @menu="openRowMenu(mod, $event)"
        />

        <!--
          The imports that still run sit below the mods, which is where the finished mod
          lands. They stay out of the mod list on purpose: the list carries the drag, the
          drop, and the row menu, and each one acts on a mod that the store holds. An
          import has no mod yet.
        -->
        <BmmImportRow v-for="item in state.imports" :key="item.id" :item="item" />

        <!--
          The empty state. It names the panel on the one screen where the rows cannot,
          and the tile opens the same menu as the toolbar button. One menu, one pair of
          answers.
        -->
        <div
          v-if="!state.mods.length && !state.imports.length"
          class="flex h-full flex-col items-center justify-center"
        >
          <BmmAddModButton @click="startImport('archive')" />
          <p class="mt-3.5 text-heading font-semibold text-text-primary">Add a mod</p>
          <p class="mt-1 max-w-[260px] text-center text-hint text-text-secondary">
            Mods deploy top to bottom. A later one overrides an earlier one.
          </p>
        </div>
      </div>

      <div
        v-if="rowMenuOpen"
        ref="rowMenuEl"
        class="absolute z-40"
        :style="{ left: `${rowMenuAt.x}px`, top: `${rowMenuAt.y}px` }"
      >
        <BmmMenu :items="rowMenuItems" @select="onRowMenuSelect" />
      </div>

      <!--
        The floating copy. It sits here and not inside the scrolling list, for the reason
        DragGhost.cs records: a copy hosted in the list clips to the viewport of the list,
        and this one has to be readable while the pointer carries it past the edge.

        The alpha lives on the wrapper. That does not break the ban on opacity as a color
        tool — the ban covers a resting element, and this is one rectangle for the length
        of one drag, where the alpha is the point of it.
      -->
      <div
        v-if="ghost && draggedMod"
        class="pointer-events-none absolute z-50 opacity-80"
        :style="{
          left: `${ghost.x}px`,
          top: `${ghost.y}px`,
          width: `${ghost.width}px`,
          height: `${ghost.height}px`,
        }"
      >
        <BmmModRow :mod="draggedMod" ghost />
      </div>
    </div>
  </BmmCard>
</template>
