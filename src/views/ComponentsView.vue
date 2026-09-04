<script setup>
import { reactive, ref } from "vue";

import SpecRow from "@/components/library/SpecRow.vue";
import SpecSection from "@/components/library/SpecSection.vue";

import BmmAddModButton from "@/components/bmm/BmmAddModButton.vue";
import BmmBanner from "@/components/bmm/BmmBanner.vue";
import BmmButton from "@/components/bmm/BmmButton.vue";
import BmmCard from "@/components/bmm/BmmCard.vue";
import BmmCheckbox from "@/components/bmm/BmmCheckbox.vue";
import BmmDialog from "@/components/bmm/BmmDialog.vue";
import BmmHelpMarker from "@/components/bmm/BmmHelpMarker.vue";
import BmmIcon from "@/components/bmm/BmmIcon.vue";
import BmmImportRow from "@/components/bmm/BmmImportRow.vue";
import BmmListRow from "@/components/bmm/BmmListRow.vue";
import BmmLogList from "@/components/bmm/BmmLogList.vue";
import BmmMenu from "@/components/bmm/BmmMenu.vue";
import BmmModRow from "@/components/bmm/BmmModRow.vue";
import BmmProgressBar from "@/components/bmm/BmmProgressBar.vue";
import BmmRadio from "@/components/bmm/BmmRadio.vue";
import BmmSelect from "@/components/bmm/BmmSelect.vue";
import BmmSpinner from "@/components/bmm/BmmSpinner.vue";
import BmmStatusBar from "@/components/bmm/BmmStatusBar.vue";
import BmmTabs from "@/components/bmm/BmmTabs.vue";
import BmmTextBox from "@/components/bmm/BmmTextBox.vue";
import BmmToggle from "@/components/bmm/BmmToggle.vue";
import BmmTooltip from "@/components/bmm/BmmTooltip.vue";
import { BMM_ICON_NAMES } from "@/components/bmm/icons";

/*
  The component library. Every control of the BMM set, in every state that the WPF app
  gives it, on the surface it is meant to sit on.

  This page exists to be tightened by hand. A specimen that reads wrong here reads wrong
  in the window too, and both come from the same tokens in src/style.css.
*/

const SECTIONS = [
  { id: "tokens", label: "Tokens" },
  { id: "icons", label: "Icons" },
  { id: "buttons", label: "Buttons" },
  { id: "inputs", label: "Inputs" },
  { id: "menus", label: "Menus & tabs" },
  { id: "surfaces", label: "Surfaces" },
  { id: "rows", label: "Rows" },
  { id: "feedback", label: "Feedback" },
  { id: "lists", label: "Lists" },
  { id: "dialogs", label: "Dialogs" },
];

/*
  One name per role, never per value. The four groups below are the four groups of
  Theme/Colors.xaml, in its order.
*/
const COLOR_GROUPS = [
  {
    name: "Surfaces",
    swatches: [
      ["SurfaceBase", "surface-base", "#16181D"],
      ["SurfaceRaised", "surface-raised", "#1E2127"],
      ["SurfaceOverlay", "surface-overlay", "#262A32"],
      ["SurfaceHover", "surface-hover", "#2E333D"],
      ["SurfacePressed", "surface-pressed", "#383E4A"],
    ],
  },
  {
    name: "Edges and text",
    swatches: [
      ["BorderDefault", "border-default", "#333944"],
      ["BorderStrong", "border-strong", "#4A5261"],
      ["TextPrimary", "text-primary", "#E6E9EF"],
      ["TextSecondary", "text-secondary", "#A0A8B6"],
      ["TextDisabled", "text-disabled", "#6B7280"],
    ],
  },
  {
    name: "Accent",
    swatches: [
      ["AccentDefault", "accent", "#4C8DFF"],
      ["AccentHover", "accent-hover", "#669EFF"],
      ["AccentPressed", "accent-pressed", "#3A78E0"],
      ["OnAccent", "on-accent", "#0B0D11"],
    ],
  },
  {
    name: "Success, danger, warning",
    swatches: [
      ["SuccessDefault", "success", "#3FB950"],
      ["SuccessSubtle", "success-subtle", "#1B2C1F"],
      ["DangerDefault", "danger", "#E5534B"],
      ["DangerSubtle", "danger-subtle", "#2C1D1D"],
      ["WarningDefault", "warning", "#D29922"],
    ],
  },
];

const KINDS = [
  "default",
  "primary",
  "success",
  "danger",
  "successOutline",
  "dangerOutline",
  "quiet",
];

const demo = reactive({
  toggleOn: true,
  toggleOff: false,
  checkOn: true,
  checkOff: false,
  radio: "corner",
  text: "D:/Games/NFS Most Wanted",
  number: "1.00",
  empty: "",
  select: "Need for Speed Most Wanted",
  tab: "options",
  busy: false,
  progress: 62,
  banner: true,
  dialog: "confirm",
});

const menuOpen = ref(true);

const MENU_ITEMS = [
  { label: "Set the game of this mod" },
  { separator: true },
  {
    label: "Deploy this mod with",
    children: [
      { label: "The choice of the profile", checked: true },
      { label: "The container engine" },
      { label: "Binary 2.8.3" },
    ],
  },
  { separator: true },
  { label: "Remove from the store" },
];

const TABS = [
  { id: "mod", label: "Mod" },
  { id: "options", label: "Mod options" },
  { id: "loader", label: "Loader", dot: true },
  { id: "conflicts", label: "Conflicts", count: 6 },
  { id: "log", label: "Log" },
];

const ROW = {
  id: "demo",
  name: "NFSMostWanted.WidescreenFix",
  kind: "Asi",
  game: "MostWanted",
  files: 4,
  size: "11 MB",
  enabled: true,
  order: 1,
};

const CONTAINER_ROW = {
  ...ROW,
  id: "demo2",
  name: "NFSMWUHUD11302024a",
  kind: "Binary",
  files: 1205,
  size: "1066 MB",
  route: "Container engine",
};

const IMPORT = {
  name: "NFSMW-TrafficDensity-v2",
  line: "Unpacking 71 of 96 entries…",
  percent: 52,
};

function toggleBusy() {
  demo.busy = !demo.busy;
}
</script>

<template>
  <div class="min-h-full bg-surface-base">
    <div class="mx-auto flex w-full max-w-6xl gap-8 px-4 py-10 md:px-8">
      <!-- The section list. It sticks, because this page is long and read out of order. -->
      <nav class="sticky top-10 hidden h-fit w-40 shrink-0 lg:block">
        <p class="mono-kicker mb-2 text-[0.625rem] text-text-disabled">Sections</p>
        <ul class="flex flex-col gap-1">
          <li v-for="section in SECTIONS" :key="section.id">
            <a
              :href="`#${section.id}`"
              class="block rounded-bmm px-2 py-1 text-body text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary"
              >{{ section.label }}</a
            >
          </li>
        </ul>
      </nav>

      <main class="flex min-w-0 flex-1 flex-col gap-14">
        <header>
          <p class="mono-kicker text-[0.625rem] text-accent">Component library</p>
          <h1 class="mt-2 text-3xl font-semibold text-text-primary">The BMM control set</h1>
          <p class="mt-3 max-w-[70ch] text-body leading-relaxed text-text-secondary">
            Every control here is a port of one style in
            <code class="font-mono text-text-primary">src/BlackboxModManager.App/Theme</code>. The
            tokens they read live in <code class="font-mono text-text-primary">src/style.css</code>,
            one name per role and never per value, so a change there moves the window and this page
            together.
          </p>
          <p class="mt-2 max-w-[70ch] text-body leading-relaxed text-text-secondary">
            Hover and press the specimens. Every state the XAML declares is reachable, and the
            disabled state is a whole class set of its own rather than a variant appended to the
            enabled one.
          </p>
        </header>

        <!-- ── Tokens ─────────────────────────────────────────────────── -->
        <SpecSection
          id="tokens"
          title="Tokens"
          source="Theme/Colors.xaml · Theme/Metrics.xaml"
          note="One name per role, never per value. Every color of the window is a key of one file, so a light theme needs one new file and no other change."
        >
          <SpecRow v-for="group in COLOR_GROUPS" :key="group.name" :label="group.name">
            <div
              v-for="[name, token, hex] in group.swatches"
              :key="token"
              class="flex w-[132px] flex-col gap-1.5"
            >
              <div
                class="h-12 rounded-bmm border border-border-default"
                :style="{ background: `var(--color-${token})` }"
              />
              <div>
                <p class="text-hint text-text-primary">{{ name }}</p>
                <p class="font-mono text-hint text-text-disabled">{{ hex }}</p>
              </div>
            </div>
          </SpecRow>

          <SpecRow label="Radii — 4, 6, 10">
            <div
              v-for="[label, cls] in [
                ['RadiusSmall', 'rounded-bmm-sm'],
                ['RadiusDefault', 'rounded-bmm'],
                ['RadiusCard', 'rounded-bmm-card'],
              ]"
              :key="label"
              class="flex flex-col items-center gap-1.5"
            >
              <div :class="['size-16 border border-border-strong bg-surface-raised', cls]" />
              <p class="text-hint text-text-secondary">{{ label }}</p>
            </div>
          </SpecRow>

          <SpecRow label="Type scale — 11, 13, 15" stack>
            <p class="text-hint text-text-secondary">
              FontSizeSmall 11 — a hint, a log line, the status bar.
            </p>
            <p class="text-body text-text-primary">
              FontSizeBody 13 — every label, every button, every row.
            </p>
            <p class="text-heading font-semibold text-text-primary">
              FontSizeHeading 15 — a card header and an empty state.
            </p>
            <p class="font-mono text-hint text-text-primary">
              JetBrains Mono 11 — the log and the conflict list. A monospace family aligns a column
              of paths, and both lists hold paths.
            </p>
          </SpecRow>
        </SpecSection>

        <!-- ── Icons ──────────────────────────────────────────────────── -->
        <SpecSection
          id="icons"
          title="Icons"
          source="Theme/Icons.xaml"
          note="Every glyph is path geometry and never an icon font. The WPF app cannot use one at all: a font family the machine does not hold kills the process with no dialog, and Wine holds no icon font. The stroke reads the color of its host, so an icon inside an outlined button colors itself."
        >
          <SpecRow label="The set">
            <div
              v-for="name in BMM_ICON_NAMES"
              :key="name"
              class="flex w-[104px] flex-col items-center gap-2 rounded-bmm border border-border-default bg-surface-raised py-3"
            >
              <BmmIcon :name="name" :size="20" class="text-text-primary" />
              <code class="font-mono text-hint text-text-secondary">{{ name }}</code>
            </div>
          </SpecRow>

          <SpecRow label="The stroke follows the host">
            <span class="inline-flex items-center gap-2 text-text-secondary"
              ><BmmIcon name="trash" /> secondary</span
            >
            <span class="inline-flex items-center gap-2 text-danger"
              ><BmmIcon name="trash" /> danger</span
            >
            <span class="inline-flex items-center gap-2 text-success"
              ><BmmIcon name="check" /> success</span
            >
            <span class="inline-flex items-center gap-2 text-text-disabled"
              ><BmmIcon name="trash" /> disabled</span
            >
          </SpecRow>
        </SpecSection>

        <!-- ── Buttons ────────────────────────────────────────────────── -->
        <SpecSection
          id="buttons"
          title="Buttons"
          source="Theme/Controls.xaml · Theme/Parts.xaml"
          note="Seven kinds and one template. The two outlined kinds carry a colored edge over no fill, so neither action shouts across the window — they are the Deploy and Revert of the action row. Quiet carries no fill until the pointer enters it."
        >
          <SpecRow label="Kinds">
            <BmmButton v-for="kind in KINDS" :key="kind" :kind="kind">{{ kind }}</BmmButton>
          </SpecRow>

          <SpecRow label="Disabled — one fill over every kind">
            <BmmButton v-for="kind in KINDS" :key="kind" :kind="kind" disabled>{{
              kind
            }}</BmmButton>
          </SpecRow>

          <SpecRow label="The action row, at rest and at work">
            <BmmButton kind="dangerOutline" v-if="demo.busy">Cancel</BmmButton>
            <BmmButton
              kind="successOutline"
              class="min-w-25!"
              :busy="demo.busy"
              :disabled="demo.busy"
              >Deploy</BmmButton
            >
            <BmmButton kind="dangerOutline" class="min-w-30!" :disabled="demo.busy"
              >Revert to vanilla</BmmButton
            >
            <BmmButton kind="quiet" @click="toggleBusy">{{
              demo.busy ? "Stop the demo" : "Start the demo"
            }}</BmmButton>
          </SpecRow>

          <SpecRow label="Icon buttons — 28 and 20 pixels">
            <BmmButton icon title="Add a mod from an archive or a folder."
              ><BmmIcon name="plus"
            /></BmmButton>
            <BmmButton icon title="Move up"><BmmIcon name="chevron-up" /></BmmButton>
            <BmmButton icon title="Move down"><BmmIcon name="chevron-down" /></BmmButton>
            <BmmButton icon kind="dangerOutline" title="Remove the mod and delete its files."
              ><BmmIcon name="trash"
            /></BmmButton>
            <BmmButton icon kind="quiet" title="Settings"><BmmIcon name="settings" /></BmmButton>
            <BmmButton icon kind="quiet" disabled title="Move up"
              ><BmmIcon name="chevron-up"
            /></BmmButton>
            <BmmButton icon small kind="quiet" title="Copy this message."
              ><BmmIcon name="clipboard" :size="12"
            /></BmmButton>
          </SpecRow>

          <SpecRow label="The empty mod list">
            <BmmAddModButton />
            <BmmAddModButton disabled />
          </SpecRow>
        </SpecSection>

        <!-- ── Inputs ─────────────────────────────────────────────────── -->
        <SpecSection
          id="inputs"
          title="Inputs"
          source="Theme/Controls.xaml"
          note="The pill, the box, the dot, and the text field. The pill's knob moves with a transform and never a margin. A disabled pill and a disabled box still read as on or as off — one rule over both states would make a locked control look off whatever it holds."
        >
          <SpecRow label="Toggle pill">
            <BmmToggle v-model="demo.toggleOn" />
            <BmmToggle v-model="demo.toggleOff" />
            <BmmToggle :model-value="true" disabled />
            <BmmToggle :model-value="false" disabled />
          </SpecRow>

          <SpecRow label="Check box and radio button">
            <BmmCheckbox v-model="demo.checkOn" label="On" />
            <BmmCheckbox v-model="demo.checkOff" label="Text" />
            <BmmCheckbox :model-value="true" label="NFSMWRV-1024x-Advanced" strong disabled />
            <span class="w-4" />
            <BmmRadio v-model="demo.radio" name="lib-appearance" value="off" label="Off" />
            <BmmRadio v-model="demo.radio" name="lib-appearance" value="corner" label="Corner" />
            <BmmRadio v-model="demo.radio" name="lib-appearance" value="full" label="Full" />
            <BmmRadio
              model-value="none"
              name="lib-appearance-disabled"
              value="locked"
              label="Locked"
              disabled
            />
          </SpecRow>

          <SpecRow label="Text box" stack>
            <div class="flex flex-wrap items-center gap-3">
              <div class="w-[220px]"><BmmTextBox v-model="demo.text" /></div>
              <div class="w-[130px]"><BmmTextBox v-model="demo.number" /></div>
              <div class="w-[160px]">
                <BmmTextBox v-model="demo.empty" placeholder="Follows the game" />
              </div>
              <div class="w-[220px]"><BmmTextBox :model-value="demo.text" readonly /></div>
              <div class="w-[160px]"><BmmTextBox :model-value="demo.number" disabled /></div>
            </div>
            <BmmTextBox
              :model-value="`Deploy failed.\nD:/BMM/workspace/staging/FrontEnd/FrontB.bun\nThe process cannot access the file because another process has locked it.`"
              multiline
              readonly
              :rows="4"
            />
          </SpecRow>

          <SpecRow label="Combo box">
            <BmmSelect
              v-model="demo.select"
              :options="[
                'Need for Speed Underground',
                'Need for Speed Underground 2',
                'Need for Speed Most Wanted',
                'Need for Speed Carbon',
                'Need for Speed ProStreet',
                'Need for Speed Undercover',
              ]"
              width-class="w-[220px]"
            />
            <BmmSelect
              :model-value="'1024x'"
              :options="['1024x', '2048x', 'Keep the vanilla files']"
              width-class="w-[160px]"
            />
            <BmmSelect
              :model-value="'Default'"
              :options="['Default']"
              width-class="w-[140px]"
              disabled
            />
          </SpecRow>
        </SpecSection>

        <!-- ── Menus and tabs ─────────────────────────────────────────── -->
        <SpecSection
          id="menus"
          title="Menus and tabs"
          source="Theme/Controls.xaml"
          note="A menu keeps a mark column on every item, so a menu that offers a choice between three routes holds its labels on one left edge whether a mark shows or not. A tab pill takes the default radius and never a full one, or a short header such as Mod turns into an oval."
        >
          <SpecRow label="Context menu — a leaf, a separator, and a submenu header" stack>
            <div class="flex items-start gap-4">
              <BmmButton kind="quiet" @click="menuOpen = !menuOpen">{{
                menuOpen ? "Hide" : "Show"
              }}</BmmButton>
              <BmmMenu v-if="menuOpen" :items="MENU_ITEMS" />
            </div>
          </SpecRow>

          <SpecRow label="Tab strip — a count and a dot carry state" surface="none">
            <BmmTabs v-model="demo.tab" :tabs="TABS" class="w-full">
              <div class="p-4 text-body text-text-secondary">
                The body of the <strong class="text-text-primary">{{ demo.tab }}</strong> tab. Two
                headers of the main window carry state: Conflicts shows a count, and Loader shows a
                dot while a loader contest has no answer. The dot keeps its warning color in every
                state, because it is a warning.
              </div>
            </BmmTabs>
          </SpecRow>
        </SpecSection>

        <!-- ── Surfaces ───────────────────────────────────────────────── -->
        <SpecSection
          id="surfaces"
          title="Surfaces"
          source="Theme/Controls.xaml"
          note="The card is a GroupBox: one style for every panel of the window. A card with no header hides the header row, so the mod-list card starts at the same line as the tab card beside it. The translucent fill is the one deliberate use of alpha as a color, so the per-game hero image shows through a card that redraws rarely."
        >
          <SpecRow label="Card" stack>
            <BmmCard header="Game install" padding="p-2.5">
              <div class="flex items-center gap-1.5">
                <BmmTextBox :model-value="demo.text" readonly class="flex-1" />
                <BmmButton class="min-w-0!">Detect</BmmButton>
                <BmmButton class="min-w-0!">Browse</BmmButton>
              </div>
            </BmmCard>
            <BmmCard padding="p-2.5">
              <p class="text-body text-text-secondary">
                A card with no header. The body starts at the top edge.
              </p>
            </BmmCard>
          </SpecRow>

          <SpecRow label="Translucent, over the per-game accent" surface="none">
            <div
              class="w-full rounded-bmm-card p-4"
              style="background: linear-gradient(120deg, #2a1b1b, #16181d 60%)"
            >
              <BmmCard translucent padding="p-2.5">
                <p class="text-body text-text-primary">
                  SurfaceRaisedTranslucent. The wash behind the window reads through the fill, and
                  the edge and the text stay crisp.
                </p>
              </BmmCard>
            </div>
          </SpecRow>

          <SpecRow label="Status bar" surface="none">
            <div
              class="w-full rounded-bmm-card border border-border-default bg-surface-base px-3 pt-8"
            >
              <BmmStatusBar
                status="6 mods, 6 enabled."
                state='Need for Speed Most Wanted is ready. Profile "Default" deployed, 17 files from mods.'
                version="Version 0.1.0"
                :paths="[
                  'D:/Games/NFS Most Wanted',
                  'D:/Tools/Binary 2.8.3',
                  'D:/BMM/store',
                  'D:/BMM/workspace',
                ]"
              />
            </div>
          </SpecRow>
        </SpecSection>

        <!-- ── Rows ───────────────────────────────────────────────────── -->
        <SpecSection
          id="rows"
          title="Rows"
          source="Theme/Parts.xaml"
          note="The mod row is the one control the whole window is built around. A minimum height holds every row at one size, so the row being dragged reads as a slot: it recesses to the window fill and shows a dashed accent outline. It sets no opacity for that — the WPF app bans opacity as a color tool, because a drag repaints often."
        >
          <SpecRow label="Mod row — resting, selected, off, and the two drag looks" stack>
            <BmmModRow :mod="ROW" />
            <BmmModRow :mod="{ ...ROW, order: 2 }" selected />
            <BmmModRow :mod="{ ...CONTAINER_ROW, order: 3, enabled: false }" />
            <!--
              The two halves of a drag. The row that stayed behind is the landing slot,
              and the floating copy is what the pointer carries. The copy takes its alpha
              from the wrapper that positions it, the same way DragGhost.cs draws one
              rectangle for the length of one drag.
            -->
            <BmmModRow :mod="{ ...ROW, order: 4 }" dragging />
            <div class="opacity-80">
              <BmmModRow :mod="{ ...ROW, order: 4 }" ghost />
            </div>
          </SpecRow>

          <SpecRow label="Import row — not a mod until the store holds it" stack>
            <BmmImportRow :item="IMPORT" />
            <BmmImportRow
              :item="{ name: 'NFSMW-CustomLiveries', line: 'Reading the archive…', percent: null }"
            />
          </SpecRow>

          <SpecRow label="List row — the variant, loader, and folder lists" stack>
            <BmmListRow>
              <BmmCheckbox :model-value="true" strong label="Advanced 1024x textures" />
              <p class="mt-1 ml-5 text-hint text-text-secondary">
                Road texture resolution, replace the roadside props.
              </p>
            </BmmListRow>
            <BmmListRow last>
              <p class="text-body font-bold text-text-primary">vorbisFile.dll</p>
              <p class="mt-0.5 text-body text-text-primary">NFSMostWanted.WidescreenFix</p>
              <p class="mt-0.5 text-hint text-text-secondary">
                ASI Loader 1.5 · 246 KB · the file the game directory holds now.
              </p>
            </BmmListRow>
          </SpecRow>

          <SpecRow label="An options row — key, marker, editor, and the way back">
            <span class="min-w-[90px] flex-1 text-body text-text-primary"
              >HudAspectRatioConstraint</span
            >
            <BmmHelpMarker text="Auto, or a ratio such as 16:9. Auto reads the window." />
            <div class="w-[130px]"><BmmTextBox :model-value="'Auto'" /></div>
            <BmmCheckbox :model-value="false" label="Text" title="Edit the raw value." />
            <BmmButton kind="quiet" class="min-w-0! px-1.5! py-0.5!">Reset</BmmButton>
          </SpecRow>
        </SpecSection>

        <!-- ── Feedback ───────────────────────────────────────────────── -->
        <SpecSection
          id="feedback"
          title="Feedback"
          source="MainWindow.xaml · Theme/Parts.xaml"
          note="A spinner marks which of the two long operations is at work, and an idle button carries no spinner and no gap — the growth is the point. The pending warning appears on any change the game directory does not hold and goes away on the next deploy. The failure banner sits beside the modal dialog, not instead of it, so the failure stays on screen."
        >
          <SpecRow label="Spinner and progress bar" stack>
            <div class="flex items-center gap-4">
              <BmmSpinner />
              <BmmSpinner :size="20" />
              <span class="text-body text-text-secondary"
                >The arc takes the accent, never the foreground of its host.</span
              >
            </div>
            <BmmProgressBar :value="demo.progress" />
            <input
              v-model.number="demo.progress"
              type="range"
              min="0"
              max="100"
              class="w-[220px] accent-[var(--color-accent)]"
            />
          </SpecRow>

          <SpecRow label="Banners" stack>
            <BmmBanner
              v-if="demo.banner"
              text="Deploy failed. D:/BMM/workspace/staging/FrontEnd/FrontB.bun is locked by another process."
              dismissible
              @dismiss="demo.banner = false"
            />
            <BmmButton v-else kind="quiet" @click="demo.banner = true">Bring it back</BmmButton>
            <BmmBanner
              inline
              tone="warning"
              text="This profile has changes that the game directory does not hold. Deploy to apply them."
            />
          </SpecRow>

          <SpecRow label="Help marker and tooltip">
            <BmmHelpMarker
              text="Hash every staged file after a deploy. Exact, but slow. Off compares name and length."
            />
            <BmmTooltip text="Move up">
              <BmmButton icon><BmmIcon name="chevron-up" /></BmmButton>
            </BmmTooltip>
            <BmmTooltip
              text="Read the mod store again, after an edit made outside this application."
              placement="right"
            >
              <BmmButton kind="quiet">Check again</BmmButton>
            </BmmTooltip>
          </SpecRow>
        </SpecSection>

        <!-- ── Lists ──────────────────────────────────────────────────── -->
        <SpecSection
          id="lists"
          title="Lists"
          source="Theme/Controls.xaml · Theme/Parts.xaml"
          note="The log and the conflict list. Both hold paths, so both take a monospace family. Every line wraps: the WPF list has to disable its horizontal scroll bar to get that, because any other value gives the line an endless width to measure in. Selection is real, so Copy has something to copy."
        >
          <SpecRow label="Log — press a line, Ctrl adds one, Shift adds a range" surface="none">
            <div
              class="h-40 w-full rounded-bmm-card border border-border-default bg-surface-raised p-1.5"
            >
              <BmmLogList
                :lines="[
                  '08:46:51  Deploy started. Staging into D:/BMM/workspace/staging.',
                  '08:46:51  Vanilla baseline verified. 3417 files, 2.1 GB.',
                  '08:47:14  NFSMostWanted.WidescreenFix — 4 files linked.',
                  '08:47:38  NFSMWRV-1024x-Advanced — 255 files through the container engine.',
                  '08:48:11  Staging swapped into place. 17 files from mods.',
                ]"
              />
            </div>
          </SpecRow>

          <SpecRow label="Conflicts — a later mod wins each one" surface="none">
            <div
              class="h-32 w-full rounded-bmm-card border border-border-default bg-surface-raised p-1.5"
            >
              <BmmLogList
                tone="conflict"
                :lines="[
                  'FrontEnd/FrontB.bun — NFSMWUHUD11302024a overrides NFSMWRV-1024x-Advanced',
                  'CARS/GTO/TEXTURE.BIN — NFSMWRV-1024x-Advanced overrides 4c35cb-NFS HD Content Support',
                  'GLOBAL/GlobalB.lzc — NFSMWUHUD11302024a overrides NFSMWRV-1024x-Advanced',
                ]"
              />
            </div>
          </SpecRow>
        </SpecSection>

        <!-- ── Dialogs ────────────────────────────────────────────────── -->
        <SpecSection
          id="dialogs"
          title="Dialogs"
          source="Views/ConfirmWindow.xaml · Views/MessageWindow.xaml"
          note="No dialog here answers itself on Enter. In the WPF app the No button holds the focus and is both the cancel and the default button, because a destructive question must not answer itself."
        >
          <SpecRow label="Confirm and message" stack>
            <BmmDialog>
              Remove NFSMWRV-1024x-Advanced from the store and delete its 255 files? The profile
              keeps its order, and a revert does not bring the mod back.
              <template #actions>
                <BmmButton class="min-w-25!">Yes</BmmButton>
                <BmmButton class="min-w-20!">No</BmmButton>
              </template>
            </BmmDialog>

            <BmmDialog heading="Deploy failed." tone="danger" width-class="w-[620px]">
              <BmmTextBox
                :model-value="`D:/BMM/workspace/staging/FrontEnd/FrontB.bun\nThe process cannot access the file because another process has locked it.\n\nThe game directory was not touched. The vanilla copy is intact.`"
                multiline
                readonly
                :rows="5"
              />
              <template #actions>
                <span class="flex-1 text-hint text-text-secondary"
                  >A read-only box, so the user can select and copy it.</span
                >
                <BmmButton class="min-w-25!">Copy error</BmmButton>
                <BmmButton class="min-w-20!">Close</BmmButton>
              </template>
            </BmmDialog>
          </SpecRow>
        </SpecSection>
      </main>
    </div>
  </div>
</template>
