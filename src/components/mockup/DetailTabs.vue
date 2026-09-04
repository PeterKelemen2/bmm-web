<script setup>
import { computed } from "vue";

import BmmButton from "@/components/bmm/BmmButton.vue";
import BmmCheckbox from "@/components/bmm/BmmCheckbox.vue";
import BmmHelpMarker from "@/components/bmm/BmmHelpMarker.vue";
import BmmIcon from "@/components/bmm/BmmIcon.vue";
import BmmListRow from "@/components/bmm/BmmListRow.vue";
import BmmLogList from "@/components/bmm/BmmLogList.vue";
import BmmSelect from "@/components/bmm/BmmSelect.vue";
import BmmTabs from "@/components/bmm/BmmTabs.vue";
import BmmTextBox from "@/components/bmm/BmmTextBox.vue";
import { useMockApp } from "./useMockApp";

/*
  The right card of the window. Five tabs of two kinds.

  Mod and Mod options follow the selected mod. Loader, Conflicts, and Log describe the
  whole profile. The order groups the two kinds, and Log goes last because it belongs to
  no mod and to no profile.
*/
const { state, selectedMod, loaderNeedsAnswer, chooseLoader, refreshConflicts, markPending, note } =
  useMockApp();

const tabs = computed(() => [
  { id: "mod", label: "Mod" },
  { id: "options", label: "Mod options" },
  { id: "loader", label: "Loader", dot: loaderNeedsAnswer.value },
  { id: "conflicts", label: "Conflicts", count: state.conflicts.length },
  { id: "log", label: "Log" },
]);

const variants = computed(() => state.variants[state.selectedId] ?? []);

const detailsHeader = computed(() => {
  if (!selectedMod.value) return "No mod is selected.";
  if (!variants.value.length)
    return `"${selectedMod.value.name}" is an ${selectedMod.value.kind} mod. It ships one part and asks nothing.`;
  return `"${selectedMod.value.name}" ships ${variants.value.length} variants.`;
});

const settingsFile = computed(() => state.settings[state.selectedId] ?? null);

const settingsHeader = computed(() => {
  if (!selectedMod.value) return "No mod is selected.";
  return settingsFile.value?.header ?? `"${selectedMod.value.name}" ships no .ini files.`;
});

const loaderHeader = computed(() =>
  loaderNeedsAnswer.value
    ? "Two mods ship a file at the same loader path. Choose which one the game directory keeps."
    : "Every loader path has an answer.",
);

/*
  Every editor of a .ini row is a guess made from the value alone, so each row keeps the
  way back: Text hands the raw value over.
*/
function setFreeText(row, on) {
  row.freeText = on;
  if (on && row.type === "flag") row.value = row.value ? "1" : "0";
  if (!on && typeof row.value === "string" && (row.value === "1" || row.value === "0"))
    row.value = row.value === "1";
}

function editorOf(row) {
  if (row.freeText) return "text";
  return row.type;
}

/* Reset shows only while the row sits away from the value the mod ships. */
function changeRow(file, row, value) {
  row.value = value;
  row.changed = value !== row.shipped;
  markPending(`${file.name}: ${row.key} set to ${String(value)}.`);
}

function resetRow(file, row) {
  row.value = row.shipped;
  row.changed = false;
  note(`${file.name}: ${row.key} back to the value the mod ships.`);
}
</script>

<template>
  <BmmTabs v-model="state.tab" :tabs="tabs" translucent class="min-w-0">
    <!-- The variants of a Binary mod, and the questions that its script asks. -->
    <div v-if="state.tab === 'mod'" class="flex h-full min-h-0 flex-col p-1.5">
      <p class="mb-2 text-hint text-text-secondary">{{ detailsHeader }}</p>
      <div class="bmm-scroll min-h-0 flex-1 overflow-y-auto pr-0.5">
        <BmmListRow
          v-for="(variant, index) in variants"
          :key="variant.name"
          :last="index === variants.length - 1"
        >
          <!-- A mod folder holds several variants and the user picks any number of them. -->
          <BmmCheckbox
            v-model="variant.enabled"
            strong
            :label="variant.name"
            :disabled="!!variant.problem"
            @update:model-value="markPending(`${variant.name} switched.`)"
          />

          <!--
            The problem of a variant, and a button that copies it. A parse failure names
            a script file, a line, and a message from the library, and nobody retypes
            that into a bug report.
          -->
          <div v-if="variant.problem" class="mt-0.5 ml-5 flex items-start gap-1.5">
            <p class="flex-1 text-hint text-text-secondary">{{ variant.problem }}</p>
            <BmmButton
              icon
              small
              kind="quiet"
              title="Copy this message."
              @click="note('The variant problem was copied to the clipboard.')"
            >
              <BmmIcon name="clipboard" :size="12" />
            </BmmButton>
          </div>

          <div v-for="question in variant.questions" :key="question.id" class="mt-1 ml-5 mb-1.5">
            <!-- The description of the script is the caption. -->
            <p class="mb-0.5 text-body text-text-primary">{{ question.description }}</p>
            <BmmSelect
              v-if="question.type === 'combobox'"
              v-model="question.value"
              :options="question.options"
              width-class="w-[200px]"
              @update:model-value="markPending(`${question.description} answered.`)"
            />
            <BmmCheckbox
              v-else
              v-model="question.value"
              label="On"
              @update:model-value="markPending(`${question.description} answered.`)"
            />
          </div>
        </BmmListRow>

        <p v-if="!variants.length" class="text-hint text-text-secondary">
          An Asi mod drops its files beside the game binary. Nothing to choose.
        </p>
      </div>
    </div>

    <!-- The options of the selected mod. One group per section, one row per key. -->
    <div v-else-if="state.tab === 'options'" class="flex h-full min-h-0 flex-col p-1.5">
      <p class="mb-2 text-hint text-text-secondary">{{ settingsHeader }}</p>
      <div class="bmm-scroll min-h-0 flex-1 overflow-y-auto pr-0.5">
        <div v-for="file in settingsFile?.files ?? []" :key="file.name" class="mb-2.5">
          <p class="text-body font-bold text-text-primary">{{ file.name }}</p>
          <!--
            An unmatched .ini gets its own heading and no owner. Not every .ini beside a
            plugin is the settings of that plugin.
          -->
          <p class="mb-1 text-hint text-text-secondary">{{ file.owner }}</p>
          <p
            v-for="warning in file.warnings ?? []"
            :key="warning"
            class="mb-1 text-hint text-text-secondary"
          >
            {{ warning }}
          </p>

          <div v-for="section in file.sections" :key="section.name" class="mb-1.5">
            <p class="mb-1 ml-0.5 text-heading font-semibold text-text-primary">
              {{ section.name }}
            </p>
            <div class="rounded-bmm-card border border-border-default bg-surface-raised p-1.5">
              <div
                v-for="row in section.rows"
                :key="row.key"
                class="mb-1 flex items-center gap-1.5"
              >
                <span class="min-w-[90px] flex-1 text-body break-words text-text-primary">{{
                  row.key
                }}</span>

                <!--
                  The marker shows the comment of the line and nothing else. A comment is
                  not a schema, so the text passes through unchanged.
                -->
                <BmmHelpMarker :text="row.comment" />
                <span v-if="!row.comment" class="size-[18px]" />

                <div class="w-[130px] shrink-0">
                  <BmmCheckbox
                    v-if="editorOf(row) === 'flag'"
                    :model-value="row.value"
                    label="On"
                    @update:model-value="changeRow(file, row, $event)"
                  />
                  <BmmTextBox
                    v-else
                    :model-value="row.value"
                    @update:model-value="changeRow(file, row, $event)"
                  />
                </div>

                <div class="flex shrink-0 items-center gap-1.5">
                  <BmmCheckbox
                    :model-value="!!row.freeText"
                    label="Text"
                    title="Edit the raw value."
                    @update:model-value="setFreeText(row, $event)"
                  />
                  <BmmButton
                    v-if="row.changed"
                    kind="quiet"
                    class="min-w-0! px-1.5! py-0.5!"
                    title="Back to the value the mod ships."
                    @click="resetRow(file, row)"
                    >Reset</BmmButton
                  >
                </div>
              </div>
            </div>
          </div>
        </div>

        <p v-if="!settingsFile" class="text-hint text-text-secondary">
          A mod with no .ini beside its plugin has nothing to show here.
        </p>
      </div>
    </div>

    <!--
      The ASI loader. The game directory holds one file at each loader path, and several
      mods ship one each. The application never chooses for the user.
    -->
    <div v-else-if="state.tab === 'loader'" class="flex h-full min-h-0 flex-col p-1.5">
      <p class="mb-2 text-hint text-text-secondary">{{ loaderHeader }}</p>
      <div class="bmm-scroll min-h-0 flex-1 overflow-y-auto pr-0.5">
        <BmmListRow
          v-for="(loader, index) in state.loaders"
          :key="`${loader.proxy}-${loader.supplier}`"
          :last="index === state.loaders.length - 1"
        >
          <div class="flex items-start gap-2">
            <div class="min-w-0 flex-1">
              <p class="text-body font-bold text-text-primary">{{ loader.proxy }}</p>
              <p class="mt-0.5 text-body text-text-primary">{{ loader.supplier }}</p>
              <p class="mt-0.5 text-hint text-text-secondary">{{ loader.detail }}</p>
            </div>
            <BmmButton
              :kind="loader.settled ? 'primary' : 'default'"
              :disabled="loader.settled"
              @click="chooseLoader(loader.proxy, loader.supplier)"
              >{{ loader.settled ? "Chosen" : "Choose" }}</BmmButton
            >
          </div>
        </BmmListRow>
      </div>
    </div>

    <div v-else-if="state.tab === 'conflicts'" class="flex h-full min-h-0 flex-col p-1.5">
      <!--
        The header line and the recovery button. The check already runs after every
        change that can produce a conflict, so this button is not the action of the
        panel. It reads the mod store from disk again, which is the way back for a user
        who edited a mod folder outside the application.
      -->
      <div class="mb-1.5 flex items-start gap-2">
        <p class="flex-1 text-hint text-text-secondary">{{ state.conflictsCheckedAt }}</p>
        <BmmButton
          kind="quiet"
          title="Read the mod store again, after an edit made outside this application."
          @click="refreshConflicts"
          >Check again</BmmButton
        >
      </div>
      <div class="min-h-0 flex-1">
        <BmmLogList :lines="state.conflicts" tone="conflict" />
      </div>
    </div>

    <div v-else class="h-full min-h-0 p-1.5">
      <BmmLogList :lines="state.log" />
    </div>
  </BmmTabs>
</template>
