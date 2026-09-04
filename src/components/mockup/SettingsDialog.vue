<script setup>
import BmmButton from "@/components/bmm/BmmButton.vue";
import BmmCard from "@/components/bmm/BmmCard.vue";
import BmmHelpMarker from "@/components/bmm/BmmHelpMarker.vue";
import BmmRadio from "@/components/bmm/BmmRadio.vue";
import BmmTextBox from "@/components/bmm/BmmTextBox.vue";
import BmmToggle from "@/components/bmm/BmmToggle.vue";
import { useMockApp } from "./useMockApp";

/*
  A short version of ConfigWindow.xaml — the window the gear button opens.

  The real one holds seven groups. This one holds four, enough to show the shape: a
  read-only path with the buttons that change it, a toggle with a help marker beside its
  caption, and the three-way choice of the hero background.

  The header of the right panel of the main window is "Mod options" and never
  "Settings", because this window is Settings and it holds the paths of the application.
*/
const { state, note } = useMockApp();

function browse(what) {
  note(`${what}: the directory picker of the real window opens here.`);
}
</script>

<template>
  <div class="absolute inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
    <div
      class="flex max-h-full w-[520px] max-w-full flex-col rounded-bmm-card border border-border-default bg-surface-base shadow-2xl shadow-black/60"
      role="dialog"
      aria-label="Settings"
    >
      <div class="bmm-scroll flex-1 overflow-y-auto p-4">
        <div class="flex flex-col gap-3">
          <BmmCard header="Game install" padding="p-2.5">
            <div class="flex items-center gap-1.5">
              <BmmTextBox :model-value="state.paths[0]" readonly class="flex-1" />
              <BmmButton class="min-w-0!" @click="browse('Detect')">Detect</BmmButton>
              <BmmButton class="min-w-0!" @click="browse('Browse')">Browse</BmmButton>
            </div>
          </BmmCard>

          <BmmCard header="Mod store" padding="p-2.5">
            <div class="flex items-center gap-1.5">
              <BmmTextBox :model-value="state.paths[2]" readonly class="flex-1" />
              <BmmButton class="min-w-0!" @click="browse('Change')">Change</BmmButton>
            </div>
            <p class="mt-1.5 text-hint text-text-secondary">
              Hard links do not cross volumes. Keep the store on the volume of the game, or every
              deploy copies every byte.
            </p>
          </BmmCard>

          <BmmCard header="Deploy" padding="p-2.5">
            <div class="flex items-center gap-1.5">
              <span class="flex-1 text-body text-text-primary">Full verify</span>
              <BmmHelpMarker
                text="Hash every staged file after a deploy. Exact, but slow. Off compares name and length."
              />
              <BmmToggle v-model="state.fullVerify" />
            </div>
          </BmmCard>

          <BmmCard header="Appearance" padding="p-2.5">
            <div class="flex items-start gap-1.5">
              <span class="flex-1 text-body text-text-primary">Background image</span>
              <BmmHelpMarker
                text="The color of the selected game, behind the window. Corner puts it in the top left corner alone. Full spreads it across the whole window."
              />
              <div class="flex w-[180px] flex-col gap-1.5">
                <BmmRadio v-model="state.appearance" name="appearance" value="off" label="Off" />
                <BmmRadio
                  v-model="state.appearance"
                  name="appearance"
                  value="corner"
                  label="Corner"
                />
                <BmmRadio v-model="state.appearance" name="appearance" value="full" label="Full" />
              </div>
            </div>
          </BmmCard>
        </div>
      </div>

      <div class="flex justify-end border-t border-border-default p-3">
        <BmmButton @click="state.settingsOpen = false">Close</BmmButton>
      </div>
    </div>
  </div>
</template>
