<script setup>
import BmmButton from "@/components/bmm/BmmButton.vue";
import BmmCard from "@/components/bmm/BmmCard.vue";
import BmmIcon from "@/components/bmm/BmmIcon.vue";
import BmmRadio from "@/components/bmm/BmmRadio.vue";
import BmmToggle from "@/components/bmm/BmmToggle.vue";
import { useMockApp } from "./useMockApp";

/*
  ConfigWindow.xaml — the window the gear button opens.

  The real one holds eight groups. This one holds seven and drops Updates, which needs a
  release feed that a page cannot reach.

  Every path group draws the same three lines and the same two columns, which is the shape
  step 17 gave all four of them:

  1. The status line says what the state is.
  2. The path box holds the path and nothing else.
  3. The hint line, where a group has one, says what the choice costs.
  4. Change opens the picker. The default place is a button of its own.
  5. Open and Copy path sit on every group. Copy path works when Open does not.

  The header of the right panel of the main window is "Mod options" and never "Settings",
  because this window is Settings and it holds the paths of the application.
*/
const { state, note } = useMockApp();

function press(what) {
  note(`${what}: the directory picker of the real window opens here.`);
}

function copyPath(path) {
  note(`Copied ${path}`);
}

function openPath(path) {
  note(`Asked the platform to open ${path}.`);
}
</script>

<template>
  <div class="absolute inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
    <div
      class="flex max-h-full w-[560px] max-w-full flex-col rounded-bmm-card border border-border-default bg-surface-base shadow-2xl shadow-black/60"
      role="dialog"
      aria-label="Settings"
    >
      <div class="bmm-scroll flex-1 overflow-y-auto p-4">
        <div class="flex flex-col gap-3">
          <!-- The game install. A deploy needs it, and nothing works without it. -->
          <BmmCard header="Game install" padding="p-2.5">
            <div class="flex items-start gap-2">
              <div class="min-w-0 flex-1">
                <p class="text-hint text-text-secondary">Need for Speed Most Wanted is ready.</p>
                <p class="mt-1 px-1.5 py-1 text-body break-all text-text-primary">
                  {{ state.paths[0] }}
                </p>
              </div>
              <div class="flex shrink-0 flex-col items-end">
                <BmmButton class="mb-1 w-full" @click="press('Detect')">Detect</BmmButton>
                <BmmButton class="w-full" @click="press('Browse')">Browse</BmmButton>
                <div class="mt-1 flex gap-1">
                  <BmmButton
                    icon
                    small
                    kind="quiet"
                    title="Open this directory in the file manager."
                    @click="openPath(state.paths[0])"
                  >
                    <BmmIcon name="folder" :size="12" />
                  </BmmButton>
                  <BmmButton
                    icon
                    small
                    kind="quiet"
                    title="Copy this path to the clipboard."
                    @click="copyPath(state.paths[0])"
                  >
                    <BmmIcon name="clipboard" :size="12" />
                  </BmmButton>
                </div>
              </div>
            </div>
          </BmmCard>

          <!-- Binary. A Binary mod needs it. A drop-in mod does not. -->
          <BmmCard header="Binary install" padding="p-2.5">
            <div class="flex items-start gap-2">
              <div class="min-w-0 flex-1">
                <p class="text-hint text-text-secondary">Binary 2.8.3 is ready.</p>
                <p class="mt-1 px-1.5 py-1 text-body break-all text-text-primary">
                  {{ state.paths[1] }}
                </p>
                <p class="mt-1 text-hint text-text-secondary">
                  Only the hash lists of that install are read.
                </p>
              </div>
              <div class="flex shrink-0 flex-col items-end">
                <BmmButton class="w-full" @click="press('Browse')">Browse</BmmButton>
                <div class="mt-1 flex gap-1">
                  <BmmButton
                    icon
                    small
                    kind="quiet"
                    title="Open this directory in the file manager."
                    @click="openPath(state.paths[1])"
                  >
                    <BmmIcon name="folder" :size="12" />
                  </BmmButton>
                  <BmmButton
                    icon
                    small
                    kind="quiet"
                    title="Copy this path to the clipboard."
                    @click="copyPath(state.paths[1])"
                  >
                    <BmmIcon name="clipboard" :size="12" />
                  </BmmButton>
                </div>
              </div>
            </div>
          </BmmCard>

          <!--
            The mod store. The volume of this directory decides the cost of every deploy, so
            the hint says so on screen and not only in the log.
          -->
          <BmmCard header="Mod store" padding="p-2.5">
            <div class="flex items-start gap-2">
              <div class="min-w-0 flex-1">
                <p class="text-hint text-text-secondary">
                  The store is ready at the place that the settings name.
                </p>
                <p class="mt-1 px-1.5 py-1 text-body break-all text-text-primary">
                  {{ state.paths[2] }}
                </p>
                <p class="mt-1 text-hint text-text-secondary">
                  Hard links do not cross volumes. Keep the store on the volume of the game, or
                  every deploy copies every byte.
                </p>
              </div>
              <div class="flex shrink-0 flex-col items-end">
                <BmmButton class="mb-1 w-full" @click="press('Change')">Change</BmmButton>
                <BmmButton class="w-full" @click="press('Use the default place')"
                  >Use the default place</BmmButton
                >
                <div class="mt-1 flex gap-1">
                  <BmmButton
                    icon
                    small
                    kind="quiet"
                    title="Open this directory in the file manager."
                    @click="openPath(state.paths[2])"
                  >
                    <BmmIcon name="folder" :size="12" />
                  </BmmButton>
                  <BmmButton
                    icon
                    small
                    kind="quiet"
                    title="Copy this path to the clipboard."
                    @click="copyPath(state.paths[2])"
                  >
                    <BmmIcon name="clipboard" :size="12" />
                  </BmmButton>
                </div>
              </div>
            </div>
          </BmmCard>

          <!--
            The workspace holds the vanilla copy, so a move while a profile is deployed would
            take the only way back. Both move commands refuse that case.
          -->
          <BmmCard header="Workspace" padding="p-2.5">
            <div class="flex items-start gap-2">
              <div class="min-w-0 flex-1">
                <p class="text-hint text-text-secondary">
                  The workspace is ready at the place that the settings name. It shares the volume
                  of the game, so a deploy stays fast.
                </p>
                <p class="mt-1 px-1.5 py-1 text-body break-all text-text-primary">
                  {{ state.paths[3] }}
                </p>
                <p class="mt-1 text-hint text-text-secondary">
                  A deploy builds here, then swaps the result into the game directory. Keep it on
                  the volume of the game. The vanilla copy lives here, so revert before you move it.
                </p>
                <BmmButton
                  kind="quiet"
                  class="mt-2 min-w-0!"
                  title="Open the staging copy, the vanilla copy, the application data, or the logs."
                  @click="press('Other directories')"
                  >Other directories</BmmButton
                >
              </div>
              <div class="flex shrink-0 flex-col items-end">
                <BmmButton class="mb-1 w-full" @click="press('Change')">Change</BmmButton>
                <BmmButton class="w-full" @click="press('Use the default place')"
                  >Use the default place</BmmButton
                >
                <div class="mt-1 flex gap-1">
                  <BmmButton
                    icon
                    small
                    kind="quiet"
                    title="Open this directory in the file manager."
                    @click="openPath(state.paths[3])"
                  >
                    <BmmIcon name="folder" :size="12" />
                  </BmmButton>
                  <BmmButton
                    icon
                    small
                    kind="quiet"
                    title="Copy this path to the clipboard."
                    @click="copyPath(state.paths[3])"
                  >
                    <BmmIcon name="clipboard" :size="12" />
                  </BmmButton>
                </div>
              </div>
            </div>
          </BmmCard>

          <!-- The one deploy option that is not a path. -->
          <BmmCard header="Deploy" padding="p-2.5">
            <div class="flex items-start gap-2">
              <div class="min-w-0 flex-1">
                <p class="text-body text-text-primary">Full verify</p>
                <p class="mt-0.5 text-hint text-text-secondary">
                  Hash every staged file after a deploy. Exact, but slow. Off compares name and
                  length.
                </p>
              </div>
              <BmmToggle v-model="state.fullVerify" class="mt-0.5" />
            </div>
          </BmmCard>

          <BmmCard header="Binary mods" padding="p-2.5">
            <div class="flex items-start gap-2">
              <div class="min-w-0 flex-1">
                <p class="text-body text-text-primary">Deploy through Binary 2.8.3</p>
                <p class="mt-0.5 text-hint text-text-secondary">
                  Route every Binary mod through the Binary 2.8.3 install instead of the container
                  engine. Binary writes in place, so every deploy copies the whole game directory. A
                  mod can override this on its own row.
                </p>
              </div>
              <BmmToggle v-model="state.binaryRouteIsCli" class="mt-0.5" />
            </div>
          </BmmCard>

          <!--
            The look of the window. This group changes no deployed byte, and it is the only
            group here that does not.

            Three radio buttons and no toggle, because the answer holds three values.
          -->
          <BmmCard header="Appearance" padding="p-2.5">
            <div class="flex items-start gap-2">
              <div class="min-w-0 flex-1">
                <p class="text-body text-text-primary">Background image</p>
                <p class="mt-0.5 text-hint text-text-secondary">
                  The color of the selected game, behind the window. Corner puts it in the top left
                  corner alone. Full spreads it across the whole window.
                </p>
              </div>
              <div class="flex shrink-0 items-center gap-2.5">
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

      <!-- Close stays alone in the bottom row. -->
      <div class="flex justify-end border-t border-border-default p-3">
        <BmmButton class="min-w-20!" @click="state.settingsOpen = false">Close</BmmButton>
      </div>
    </div>
  </div>
</template>
