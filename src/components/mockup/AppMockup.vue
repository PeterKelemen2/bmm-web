<script setup>
import { computed, onBeforeUnmount, ref } from "vue";

import BmmBanner from "@/components/bmm/BmmBanner.vue";
import BmmButton from "@/components/bmm/BmmButton.vue";
import BmmIcon from "@/components/bmm/BmmIcon.vue";
import BmmMenu from "@/components/bmm/BmmMenu.vue";
import BmmSelect from "@/components/bmm/BmmSelect.vue";
import BmmStatusBar from "@/components/bmm/BmmStatusBar.vue";
import { usePopup } from "@/components/bmm/usePopup";

import DetailTabs from "./DetailTabs.vue";
import ModListPanel from "./ModListPanel.vue";
import SettingsDialog from "./SettingsDialog.vue";
import { createMockApp } from "./useMockApp";

import cColors from "@/assets/BMM/GameImages/c_colors.png";
import mwColors from "@/assets/BMM/GameImages/mw_colors.png";
import psColors from "@/assets/BMM/GameImages/ps_colors.png";
import u2Colors from "@/assets/BMM/GameImages/u2_colors.png";
import uColors from "@/assets/BMM/GameImages/u_colors.png";
import ucColors from "@/assets/BMM/GameImages/uc_colors.png";

/*
  The main window, as a page can have it. It is MainWindow.xaml with a browser under it:
  the same five rows, the same two cards across a splitter, the same action row, the same
  status line.

  Everything here is a timer over sample data. No file is read and nothing is deployed.
*/
const app = createMockApp();
const {
  state,
  selectedMod,
  statusLeft,
  statusRight,
  deploy,
  revert,
  cancelWork,
  note,
  markPending,
} = app;

const {
  rootEl: profileMenuEl,
  open: profileMenuOpen,
  toggle: toggleProfileMenu,
  close: closeProfileMenu,
} = usePopup();

/*
  One tiny per-game color strip, 16 by 4 pixels. The browser smooths it as it scales, so
  the upscale itself is the blur — the same trick the WPF app plays with a high-quality
  resampler instead of a blur effect it would pay for on every frame.
*/
const HERO = {
  "Need for Speed Underground": uColors,
  "Need for Speed Underground 2": u2Colors,
  "Need for Speed Most Wanted": mwColors,
  "Need for Speed Carbon": cColors,
  "Need for Speed ProStreet": psColors,
  "Need for Speed Undercover": ucColors,
};

const heroImage = computed(() => HERO[state.game]);

const PROFILE_ITEMS = [
  { label: "New profile", action: "new" },
  { label: "Rename this profile", action: "rename" },
  { separator: true },
  { label: "Delete this profile", action: "delete" },
];

function onProfileMenu(item) {
  closeProfileMenu();
  if (item.action === "new") {
    const name = `Profile ${state.profiles.length + 1}`;
    state.profiles.push(name);
    state.profile = name;
    markPending(`Profile "${name}" created. It holds no mod yet.`);
    return;
  }
  if (item.action === "delete") {
    if (state.profiles.length === 1) {
      note("The last profile stays. A game always has one.");
      return;
    }
    const gone = state.profile;
    state.profiles = state.profiles.filter((p) => p !== gone);
    state.profile = state.profiles[0];
    markPending(`Profile "${gone}" deleted. "${state.profile}" is current.`);
    return;
  }
  note("Rename: the text prompt of the real window opens here.");
}

function onGameChange(game) {
  state.game = game;
  note(`Game set to ${game}. The mod store keeps one profile set per game.`);
}

/*
  The splitter, as the GridSplitter of MainWindow.xaml runs it.

  The real window gives the mod list 3 parts and the tab card 2, and it holds each one
  above a minimum: 360 pixels for the list and 240 for the tabs. A drag moves the line
  between them and never past either floor.

  The share lives in a CSS variable and not in a class, because the two panes stack under
  the large breakpoint and a width set here must not reach that layout. The rule that
  reads the variable sits inside the same media query as the row.
*/
const HANDLE = 6;
const MIN_LIST = 360;
const MIN_TABS = 240;
/* 3 parts of 5, which is the 3* against 2* that the real window opens at. */
const DEFAULT_SHARE = 0.6;

const splitEl = ref(null);
const listShare = ref(DEFAULT_SHARE);
const resizing = ref(false);

/*
  One share, held inside both floors.

  <b>The share counts the usable width and never the whole row.</b> The handle takes 6
  pixels of the row before either pane gets any, which is why the rule below multiplies
  by (100% - 6px). A share taken against the whole row misses both floors by the width of
  the handle.
*/
function holdShare(fraction) {
  const rect = splitEl.value?.getBoundingClientRect();
  if (!rect) return null;

  const usable = rect.width - HANDLE;

  // A row too narrow for both floors cannot answer. The media query below has already
  // stacked the panes by then.
  if (usable < MIN_LIST + MIN_TABS) return null;

  const held = Math.min(Math.max(fraction * usable, MIN_LIST), usable - MIN_TABS);

  return held / usable;
}

/* The share that one pointer position asks for. */
function shareAt(clientX) {
  const rect = splitEl.value?.getBoundingClientRect();
  if (!rect) return null;

  const usable = rect.width - HANDLE;
  if (usable <= 0) return null;

  return holdShare((clientX - rect.left - HANDLE / 2) / usable);
}

function onSplitterMove(event) {
  const share = shareAt(event.clientX);
  if (share !== null) listShare.value = share;
}

function endResize() {
  resizing.value = false;
  document.documentElement.classList.remove("bmm-resizing");
  window.removeEventListener("pointermove", onSplitterMove);
  window.removeEventListener("pointerup", endResize);
  window.removeEventListener("pointercancel", endResize);
}

function onSplitterDown(event) {
  // The press must not start a text selection, and it must not reach the cards.
  event.preventDefault();

  resizing.value = true;
  document.documentElement.classList.add("bmm-resizing");

  window.addEventListener("pointermove", onSplitterMove);
  window.addEventListener("pointerup", endResize);
  window.addEventListener("pointercancel", endResize);
}

/* The WPF splitter answers the arrow keys while it holds the focus. This one does too. */
function onSplitterKey(event) {
  const step = event.key === "ArrowLeft" ? -0.02 : event.key === "ArrowRight" ? 0.02 : 0;
  if (!step) return;

  event.preventDefault();

  const share = holdShare(listShare.value + step);
  if (share !== null) listShare.value = share;
}

onBeforeUnmount(endResize);
</script>

<template>
  <div
    class="relative isolate w-full max-w-[1040px] overflow-hidden rounded-bmm-card border border-border-default bg-surface-base p-3 shadow-2xl shadow-black/40"
  >
    <!--
      The two hero looks. The full wash covers the window at one weight and with no fade.
      The corner accent keeps the top-left corner alone and its width sets its size, so
      the height follows the shape of the source.

      Neither one answers a pointer. Both sit under the game bar, and a click there
      belongs to the picker.

      Both come before the content and both are positioned, and the content that follows
      is positioned too, so paint order alone stacks them. No z-index takes part: a
      negative one would put the image behind the fill of this very element, which is
      where the background of the window lives.

      Both also carry hero-wash, which gives the image a layer of its own. Without it the
      wash shares a layer with the window over it, and every repaint inside that window —
      a row hovered, a row dragged, a line added to the log — asks the GPU to blur the
      whole hero again. It never changes, so it is worth a texture to keep.
    -->
    <img
      v-if="state.appearance === 'full'"
      :src="heroImage"
      alt=""
      aria-hidden="true"
      class="hero-wash pointer-events-none absolute inset-0 h-full w-full opacity-60 blur-2xl"
    />
    <img
      v-else-if="state.appearance === 'corner'"
      :src="heroImage"
      alt=""
      aria-hidden="true"
      class="hero-wash pointer-events-none absolute top-0 left-0 w-[480px] max-w-full [mask-image:radial-gradient(120%_120%_at_0%_0%,#000_0%,transparent_75%)]"
    />

    <div class="relative">
      <!-- The bar. One row holds the game, the profile, and the way into the settings. -->
      <div class="mb-2 flex flex-wrap items-center gap-2">
        <BmmSelect
          :model-value="state.game"
          :options="state.games"
          width-class="w-[220px]"
          @update:model-value="onGameChange"
        />
        <BmmSelect v-model="state.profile" :options="state.profiles" width-class="w-[200px]" />
        <div ref="profileMenuEl" class="relative">
          <BmmButton icon kind="quiet" title="Profile actions" @click="toggleProfileMenu()">
            <BmmIcon name="more" />
          </BmmButton>
          <div v-if="profileMenuOpen" class="absolute top-[calc(100%+2px)] left-0 z-40">
            <BmmMenu :items="PROFILE_ITEMS" @select="onProfileMenu" />
          </div>
        </div>

        <div class="flex-1" />

        <BmmButton icon kind="quiet" title="Settings" @click="state.settingsOpen = true">
          <BmmIcon name="settings" />
        </BmmButton>
      </div>

      <!--
      The splitter keeps its place across a restart in the real window. Here the two
      cards take a 3 to 2 share of the row, and they stack under the large breakpoint
      because a phone has no splitter to drag.

      The height of the row follows the viewport, between 300 and 460 pixels. The whole
      window has to fit on the first screen of the home page, and a laptop at 768 pixels
      tall has a few hundred to spare after the pitch above it. The upper bound is the
      height the real window opens at, so a tall screen gains nothing from more.
    -->
      <!--
        <b>The gap between the two cards is the splitter and nothing else.</b> The real
        window gives neither card a margin, so the 6 pixels of the GridSplitter are the
        whole distance. A flex gap here put 6 more on each side of the handle and drew
        three times the real distance, so the row carries no gap at the large breakpoint.
        The stacked layout below that breakpoint keeps one, because it has no handle.
      -->
      <div
        ref="splitEl"
        class="split flex flex-col gap-1.5 lg:h-[clamp(300px,51vh,530px)] lg:flex-row lg:gap-0"
        :style="{ '--list-share': listShare }"
      >
        <ModListPanel class="list-pane h-[300px] min-w-0 lg:h-auto" />
        <!--
          A hit area with no line. The two cards already separate the panels, so a line
          between them would add a third edge. The cursor is the only signal that the gap
          takes a drag, which is the rule the GridSplitter style records.
        -->
        <div
          class="hidden w-1.5 shrink-0 cursor-col-resize lg:block"
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize the mod list"
          :aria-valuenow="Math.round(listShare * 100)"
          tabindex="0"
          @pointerdown="onSplitterDown"
          @keydown="onSplitterKey"
        />
        <DetailTabs class="tab-pane h-[340px] min-w-0 lg:h-auto" />
      </div>

      <!--
      The banner of a run that failed. It sits beside the modal error dialog and not
      instead of it, so the failure stays on screen after the user closes that dialog.
    -->
      <BmmBanner
        v-if="state.deployError"
        :text="state.deployError"
        dismissible
        class="mt-2"
        @dismiss="app.dismissError()"
      />

      <div class="mt-2 flex flex-wrap items-center gap-1.5">
        <!--
        The warning of a profile that the game directory does not hold yet. It appears
        when the user adds a mod, switches one on or off, moves one, or answers a
        question, and it goes away on the next deploy.
      -->
        <BmmBanner
          v-if="state.pending"
          inline
          tone="warning"
          text="Changes not deployed yet."
          class="min-w-0 flex-1"
        />
        <div v-else class="flex-1" />

        <!--
        Cancel shows only while an operation runs. A user with no Cancel button ends the
        process instead, and an ended deploy is what damaged a vanilla baseline before.
      -->
        <!--
          One floor for all three. The real row carried 90, 100, and 120, and the label of
          Revert takes it past 100 on its own.
        -->
        <BmmButton
          v-if="state.busy"
          kind="dangerOutline"
          class="min-w-25!"
          title="Stop the operation that runs now. It stops at its next safe point."
          @click="cancelWork"
          >Cancel</BmmButton
        >
        <BmmButton
          kind="successOutline"
          class="min-w-25!"
          title="Deploy the profile into the game. Ctrl+Enter does the same."
          :busy="state.busy === 'deploy'"
          :disabled="!!state.busy"
          @click="deploy"
          >Deploy</BmmButton
        >
        <BmmButton
          kind="dangerOutline"
          class="min-w-25!"
          title="Put the vanilla state back into the game directory. This removes every mod."
          :busy="state.busy === 'revert'"
          :disabled="!!state.busy"
          @click="revert"
          >Revert to vanilla</BmmButton
        >
      </div>

      <BmmStatusBar
        class="mt-2"
        :status="statusLeft"
        :state="statusRight"
        :paths="state.paths"
        version="Version 0.1.0"
      />

      <SettingsDialog v-if="state.settingsOpen" />

      <!--
      The selection drives both mod tabs, so a visitor who presses a row sees the right
      card follow. This line names that link for a screen reader.
    -->
      <p class="sr-only" aria-live="polite">
        {{ selectedMod ? `${selectedMod.name} selected.` : "No mod selected." }}
      </p>
    </div>
  </div>
</template>

<style scoped>
/*
  The share of the row that each pane takes. Both rules sit inside the media query of the
  row, so the stacked layout under it keeps its own full-width panes.

  <b>The basis counts the usable width and never the whole row.</b> The handle takes its
  6 pixels first, so the share multiplies what is left. The fallback is the 3 to 2 split
  that the real window opens at.
*/
@media (min-width: 64rem) {
  .split > .list-pane {
    flex: 0 0 calc((100% - 6px) * var(--list-share, 0.6));
  }

  .split > .tab-pane {
    flex: 1 1 0%;
  }
}

/*
  The hero wash, on a layer of its own, which is what will-change buys here: a promoted
  layer keeps the blurred result until the image or the size of the window changes.

  It is the hint and not a translateZ, which is the older way to ask. The browser folds
  a zero translation on the z axis back into a plain 2D matrix, and a 2D matrix is not a
  reason to promote anything.
*/
.hero-wash {
  will-change: transform;
}
</style>
