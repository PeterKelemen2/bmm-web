import { computed, inject, onBeforeUnmount, provide, reactive } from "vue";

import {
  CONFLICTS,
  GAMES,
  LOADERS,
  LOG,
  MODS,
  PATHS,
  PROFILES,
  SETTINGS_FILES,
  VARIANTS,
} from "./mockData";

/*
  The state of the mockup.

  It mirrors what MainViewModel exposes and nothing more: the profile, the mod list, the
  imports that still run, the selection, the busy flag of a long operation, the pending
  warning, and the log. No file is read, nothing is deployed, and every operation is a
  timer.

  Two rules from the real view model are worth keeping here, because they are what makes
  the window feel like it does:

  - Any change that the game directory does not hold yet raises the pending warning. It
    goes away on the next deploy and nowhere else.
  - A long operation grays every button out and shows Cancel. The real one damaged a
    vanilla baseline when a user ended the process instead of cancelling.
*/

const KEY = Symbol("bmm-mock-app");

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function stamp() {
  return new Date().toLocaleTimeString("en-GB", { hour12: false });
}

/*
  Every .ini row remembers the value the mod ships, so Reset has somewhere to go back
  to, and Reset shows only on a row that moved away from it.
*/
function withShippedValues(files) {
  const copy = clone(files);
  Object.values(copy).forEach((entry) =>
    entry.files.forEach((file) =>
      file.sections.forEach((section) =>
        section.rows.forEach((row) => {
          row.shipped = row.value;
          row.changed = false;
          row.freeText = false;
        }),
      ),
    ),
  );
  return copy;
}

const IMPORT_STEPS = [
  { line: "Reading the archive…", percent: 8 },
  { line: "Unpacking 34 of 96 entries…", percent: 26 },
  { line: "Unpacking 71 of 96 entries…", percent: 52 },
  { line: "Hashing the files…", percent: 74 },
  { line: "Writing into the mod store…", percent: 92 },
  { line: "Done.", percent: 100 },
];

/* The lines a real run writes, in the voice the real log uses. */
const DEPLOY_STEPS = [
  "The vanilla copy matches the record of it.",
  "The copy holds 3417 files. It linked 3417 and it copied 0.",
  "The link engine deploys 4 mods.",
  "The container engine deploys 2 mods.",
  "The container engine applied 3 variants, rewrote 2 containers, and wrote 1460 files.",
  "The verify checked 3417 files and found no problem.",
];

const REVERT_STEPS = [
  "The vanilla copy matches the record of it.",
  "The copy holds 3417 files. It linked 3417 and it copied 0.",
  "The game directory holds the vanilla state again.",
];

export function createMockApp() {
  const timers = new Set();

  function later(fn, delay) {
    const id = setTimeout(() => {
      timers.delete(id);
      fn();
    }, delay);
    timers.add(id);
    return id;
  }

  function clearTimers() {
    timers.forEach(clearTimeout);
    timers.clear();
  }

  onBeforeUnmount(clearTimers);

  const state = reactive({
    games: GAMES,
    profiles: [...PROFILES],
    game: "Need for Speed Most Wanted",
    profile: "Default",

    mods: clone(MODS),
    imports: [],
    selectedId: "display",

    variants: clone(VARIANTS),
    settings: withShippedValues(SETTINGS_FILES),
    loaders: clone(LOADERS),
    conflicts: [...CONFLICTS],
    conflictsCheckedAt: "The check has not run yet.",
    log: [...LOG],

    tab: "options",
    pending: false,
    busy: null,
    deployError: null,
    settingsOpen: false,
    deployedFiles: 17,
    appearance: "full",
    fullVerify: false,
    binaryRouteIsCli: false,
    paths: PATHS,
  });

  const selectedMod = computed(() => state.mods.find((m) => m.id === state.selectedId) ?? null);
  const enabledCount = computed(() => state.mods.filter((m) => m.enabled).length);
  const canActOnMod = computed(() => !state.busy && selectedMod.value !== null);
  const loaderNeedsAnswer = computed(() =>
    state.loaders.some((l) => l.candidates.length > 1 && !l.supplier),
  );

  const statusLeft = computed(() => {
    if (state.busy === "deploy") return `Deploy the profile "${state.profile}".`;
    if (state.busy === "revert") return "Revert to vanilla.";
    const running = state.imports[0];
    if (running) return `${running.name} · ${running.line}`;
    return `${state.mods.length} mods, ${enabledCount.value} enabled.`;
  });

  /*
    StateSummary joins the game line and the deployed line, and it says nothing about a
    change that waits. The warning above the status bar owns that.
  */
  const statusRight = computed(() => {
    const deployed = state.deployedFiles
      ? `Profile "${state.profile}" deployed, ${state.deployedFiles} files from mods.`
      : "Vanilla.";
    return `${state.game} is ready. ${deployed}`;
  });

  function note(line) {
    state.log = [...state.log, line];
  }

  /* Every change that the game directory does not hold yet raises this. */
  function markPending(reason) {
    state.pending = true;
    if (reason) note(reason);
  }

  function selectMod(id) {
    state.selectedId = id;
  }

  function toggleMod(id) {
    const mod = state.mods.find((m) => m.id === id);
    if (!mod || state.busy) return;
    mod.enabled = !mod.enabled;
    state.selectedId = id;
    markPending(`${mod.name} switched ${mod.enabled ? "on" : "off"}.`);
  }

  function moveSelected(delta) {
    const from = state.mods.findIndex((m) => m.id === state.selectedId);
    const to = from + delta;
    if (from < 0 || to < 0 || to >= state.mods.length) return;
    const [mod] = state.mods.splice(from, 1);
    state.mods.splice(to, 0, mod);
    markPending(`${mod.name} moved to place ${to + 1}.`);
  }

  /* The drag of the mod list. The row travels inside the list to the slot the drop lands on. */
  function moveMod(from, to) {
    if (from === to || to < 0 || to >= state.mods.length) return;
    const [mod] = state.mods.splice(from, 1);
    state.mods.splice(to, 0, mod);
  }

  function removeSelected() {
    const index = state.mods.findIndex((m) => m.id === state.selectedId);
    if (index < 0 || state.busy) return;
    const [mod] = state.mods.splice(index, 1);
    state.selectedId = state.mods[Math.min(index, state.mods.length - 1)]?.id ?? null;
    markPending(`${mod.name} removed from the store.`);
  }

  let importSeed = 0;

  function startImport(source) {
    if (state.busy) return;
    importSeed += 1;
    const id = `import-${importSeed}`;
    const name = source === "folder" ? "LiveryLab-Pack1" : "TrafficTuner-v2";
    state.imports.push({ id, name, line: "Queued.", percent: 0 });
    note(`Import ${name}.`);

    IMPORT_STEPS.forEach((step, index) => {
      later(
        () => {
          const item = state.imports.find((i) => i.id === id);
          if (!item) return;
          item.line = step.line;
          item.percent = step.percent;
        },
        320 * (index + 1),
      );
    });

    later(
      () => {
        state.imports = state.imports.filter((i) => i.id !== id);
        state.mods.push({
          id,
          name,
          kind: source === "folder" ? "Binary" : "ASI",
          game: "MostWanted",
          files: source === "folder" ? 62 : 3,
          size: source === "folder" ? "48 MB" : "1 MB",
          enabled: true,
        });
        state.selectedId = id;
        markPending(
          `The import added "${name}" for MostWanted. The kind is ${
            source === "folder" ? "Binary" : "ASI"
          }, and it holds ${source === "folder" ? 62 : 3} files.`,
        );
      },
      320 * (IMPORT_STEPS.length + 1),
    );
  }

  function run(kind, steps, done) {
    if (state.busy) return;
    state.busy = kind;
    state.deployError = null;
    steps.forEach((line, index) => later(() => note(line), 550 * (index + 1)));
    later(
      () => {
        state.busy = null;
        done();
      },
      550 * (steps.length + 1),
    );
  }

  function deploy() {
    run("deploy", DEPLOY_STEPS, () => {
      state.pending = false;
      state.deployedFiles = state.mods
        .filter((m) => m.enabled)
        .reduce((sum, m) => sum + Math.min(m.files, 6), 0);
      state.conflictsCheckedAt = `The check ran at ${stamp()}.`;
      note(
        `The deploy put ${state.deployedFiles} files in place: ${state.deployedFiles} by HardLink.`,
      );
      note("Ready.");
    });
  }

  function revert() {
    run("revert", REVERT_STEPS, () => {
      state.pending = true;
      state.deployedFiles = 0;
      note("Ready.");
    });
  }

  /*
    Cancel shows only while an operation runs. A user with no Cancel button ends the
    process instead, and an ended deploy is what damaged a vanilla baseline before.
  */
  function cancelWork() {
    if (!state.busy) return;
    clearTimers();
    note("CANCELED. The game directory did not change.");
    state.busy = null;
  }

  /*
    The real button opens a choice window that lists every candidate and an "ask me again"
    row. One press here steps to the next candidate, which is the same answer with no
    dialog in the way.
  */
  function chooseLoader(proxy) {
    const loader = state.loaders.find((l) => l.proxy === proxy);
    if (!loader) return;

    if (loader.candidates.length === 1) {
      note(`${proxy}: one mod supplies this file, so there is nothing to choose.`);
      return;
    }

    const at = loader.candidates.findIndex((c) => c.mod === loader.supplier);
    const next = loader.candidates[(at + 1) % loader.candidates.length];

    loader.supplier = next.mod;
    markPending(`${proxy}: the profile now names "${next.mod}". Deploy to place that file.`);
  }

  /*
    The real button runs RefreshMods, which lists the mod store again and then runs the
    conflict check and the loader scan. The conflict check alone never saw a mod folder
    that the user added or deleted outside the window.
  */
  function refreshConflicts() {
    state.conflictsCheckedAt = `The check ran at ${stamp()}.`;
    note(`${state.mods.length} mods, ${enabledCount.value} enabled.`);
  }

  function dismissError() {
    state.deployError = null;
  }

  const api = {
    state,
    selectedMod,
    enabledCount,
    canActOnMod,
    loaderNeedsAnswer,
    statusLeft,
    statusRight,
    note,
    markPending,
    selectMod,
    toggleMod,
    moveSelected,
    moveMod,
    removeSelected,
    startImport,
    deploy,
    revert,
    cancelWork,
    chooseLoader,
    refreshConflicts,
    dismissError,
  };

  provide(KEY, api);
  return api;
}

export function useMockApp() {
  const api = inject(KEY);
  if (!api) throw new Error("useMockApp() needs a parent that called createMockApp().");
  return api;
}
