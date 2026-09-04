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

const DEPLOY_STEPS = [
  "Deploy started. Staging into D:/BMM/workspace/staging.",
  "Vanilla baseline verified. 3417 files, 2.1 GB.",
  "Linking the enabled mods, top to bottom.",
  "Staging swapped into place.",
];

const REVERT_STEPS = [
  "Revert started. Reading the vanilla copy.",
  "Restoring 3417 files.",
  "The game directory is vanilla again.",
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
    selectedId: "widescreen",

    variants: clone(VARIANTS),
    settings: withShippedValues(SETTINGS_FILES),
    loaders: clone(LOADERS),
    conflicts: [...CONFLICTS],
    conflictsCheckedAt: "Checked after the last deploy.",
    log: [...LOG],

    tab: "options",
    pending: false,
    busy: null,
    deployError: null,
    settingsOpen: false,
    deployedFiles: 17,
    appearance: "full",
    fullVerify: false,
    paths: PATHS,
  });

  const selectedMod = computed(() => state.mods.find((m) => m.id === state.selectedId) ?? null);
  const enabledCount = computed(() => state.mods.filter((m) => m.enabled).length);
  const canActOnMod = computed(() => !state.busy && selectedMod.value !== null);
  const loaderNeedsAnswer = computed(() => state.loaders.some((l) => !l.settled));

  const statusLeft = computed(() => {
    if (state.busy === "deploy") return "Deploying…";
    if (state.busy === "revert") return "Reverting…";
    if (state.imports.length) return `Importing ${state.imports.length} mod…`;
    return `${state.mods.length} mods, ${enabledCount.value} enabled.`;
  });

  const statusRight = computed(() => {
    if (state.pending)
      return `${state.game} is ready. Profile "${state.profile}" has changes that the game directory does not hold.`;
    return `${state.game} is ready. Profile "${state.profile}" deployed, ${state.deployedFiles} files from mods.`;
  });

  function note(line) {
    state.log = [...state.log, `${stamp()}  ${line}`];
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
    const name = source === "folder" ? "NFSMW-CustomLiveries" : "NFSMW-TrafficDensity-v2";
    state.imports.push({ id, name, line: "Queued.", percent: 0 });
    note(`Import started from ${source === "folder" ? "a folder" : "an archive"}: ${name}.`);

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
          kind: source === "folder" ? "Binary" : "Asi",
          game: "MostWanted",
          files: source === "folder" ? 62 : 3,
          size: source === "folder" ? "48 MB" : "1 MB",
          enabled: true,
        });
        state.selectedId = id;
        markPending(`${name} added to the store.`);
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
      state.conflictsCheckedAt = `Checked at ${stamp()}. ${state.conflicts.length} conflicts.`;
      note(`Deploy finished. ${state.deployedFiles} files from mods.`);
    });
  }

  function revert() {
    run("revert", REVERT_STEPS, () => {
      state.pending = true;
      state.deployedFiles = 0;
      note("Revert finished. No mod is in place.");
    });
  }

  /*
    Cancel shows only while an operation runs. A user with no Cancel button ends the
    process instead, and an ended deploy is what damaged a vanilla baseline before.
  */
  function cancelWork() {
    if (!state.busy) return;
    clearTimers();
    note(`${state.busy === "deploy" ? "Deploy" : "Revert"} cancelled. Nothing was swapped.`);
    state.busy = null;
  }

  function chooseLoader(proxy, supplier) {
    state.loaders.forEach((loader) => {
      if (loader.proxy === proxy) loader.settled = loader.supplier === supplier;
    });
    markPending(`${proxy} answered: ${supplier} supplies it.`);
  }

  function refreshConflicts() {
    state.conflictsCheckedAt = `Checked at ${stamp()}. ${state.conflicts.length} conflicts.`;
    note("Mod store read again. The conflict list is current.");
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
