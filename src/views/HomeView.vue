<script setup>
import { RouterLink } from "vue-router";

import AmbientBackground from "@/components/AmbientBackground.vue";
import AppMockup from "@/components/mockup/AppMockup.vue";
import BmmIcon from "@/components/bmm/BmmIcon.vue";
import CyclingWord from "@/components/CyclingWord.vue";
import { GAMES } from "@/components/mockup/mockData";
import { heroGradient } from "@/utils/heroPalette";
import iconUrl from "@/assets/BMM/icon.png";
import vueLogoUrl from "@/assets/tech/vue.svg";

/*
  The home page. The pitch, then the window itself.

  The mockup is the point of the page: a visitor presses the rows, drags one, answers a
  question, and deploys, before deciding whether to download anything. Nothing there
  touches a file.
*/

/*
  The headline names one game at a time. The six titles come from the same list the game
  picker of the mockup reads, so the two can never disagree about what the application
  supports.
*/

/*
  The accessible headline. It says the whole thing once, because a name that rewrites
  itself every two seconds is unreadable to a screen reader.
*/
const SHORT_NAMES = GAMES.map((game) => game.replace("Need for Speed ", ""));
const HEADLINE = `A mod manager for the six Black Box Need for Speed games: ${SHORT_NAMES.slice(0, -1).join(", ")}, and ${SHORT_NAMES.at(-1)}.`;

/*
  A title carries the colors of its own game. Built once here rather than per render: the
  stops come out of a fixed file and the lift that makes them legible is arithmetic, so
  the answer never changes while the page is open.
*/
const TITLE_GRADIENTS = Object.fromEntries(GAMES.map((game) => [game, heroGradient(game)]));
const POINTS = [
  {
    icon: "folder",
    title: "It never edits your install",
    body: "A deploy builds the whole result in a staging copy, verifies it, and then swaps that copy into place. The vanilla files stay where a revert can find them.",
  },
  {
    icon: "grip",
    title: "Order is the whole model",
    body: "Mods deploy top to bottom, and a later one overrides an earlier one. Drag a row and the conflict list answers before you deploy.",
  },
  {
    icon: "settings",
    title: "The .ini files come with it",
    body: "Every key a mod ships gets a row, an editor picked from the value, the comment of its line, and a way back to the shipped value.",
  },
  {
    icon: "warning",
    title: "It tells you what it cannot decide",
    body: "Two mods that ship the same ASI loader start a contest, and the application never answers one for you.",
  },
];
</script>

<template>
  <div class="relative min-h-full bg-surface-base">
    <!--
      The weight goes to the component rather than to a wrapper here. A parent
      under full opacity has to composite the layers into a buffer of its own
      before it can fade them, and that buffer is another whole viewport.
    -->
    <AmbientBackground :opacity="0.2" />

    <div
      class="relative z-10 mx-auto flex w-full max-w-[1104px] flex-col gap-8 px-4 py-6 md:px-8 md:py-8"
    >
      <!-- ── The pitch ──────────────────────────────────────────────── -->
      <!--
        The pitch earns its height against the window below it.

        The window is what the page is for, and a visitor should not have to scroll to
        find that out, so everything here sits on one row wherever a row will hold it:
        the wordmark shares its line with the two actions, and the promise that used to
        be its own heading above the window is the last sentence of the paragraph. That
        is around 200 pixels of pitch instead of 400, which puts the whole window inside
        the first screen on a laptop.
      -->
      <header class="flex flex-col items-start gap-3">
        <div class="flex w-full flex-wrap items-center gap-x-6 gap-y-3">
          <div class="flex items-center gap-3">
            <img :src="iconUrl" alt="" class="size-16 rounded-bmm" />
            <p class="mono-kicker text-base">BlackBox Mod Manager</p>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <!--
              rel goes with target. Without noopener the releases page gets a handle on
              this window through window.opener and can navigate it.
            -->
            <a
              href="https://github.com/PeterKelemen2/BlackBoxModManager/releases"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex gap-2 min-h-9 items-center rounded-bmm border transition-colors border-neutral-400 bg-linear-to-r from-neutral-600 to-neutral-700 px-4 text-body font-semibold text-neutral-200 hover:border-neutral-200 hover:bg-neutral-600 shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)]"
              ><img
                src="https://upload.wikimedia.org/wikipedia/commons/9/91/Octicons-mark-github.svg"
                alt="GitHub"
                class="size-5"
                style="filter: invert(1) brightness(2)"
              />Download on GitHub</a
            >
            <!-- <RouterLink
              to="/components"
              class="inline-flex min-h-9 items-center rounded-bmm border border-border-default bg-surface-raised px-4 text-body text-text-primary transition-colors hover:bg-surface-hover"
              >Component library</RouterLink
            > -->
          </div>
        </div>

        <!--
          One row, and the title on it turns. The box the title cycles in is already as
          wide as the longest of the six, so no game name reflows the line.

          <b>The step down below md is not decoration.</b> The title never wraps, so the
          headline cannot be narrower than the longest one — 28 characters — and at the
          larger size that runs past the content width of a phone.
        -->
        <h1 class="text-2xl leading-tight font-semibold text-text-primary md:text-3xl">
          <span class="sr-only">{{ HEADLINE }}</span>
          <span aria-hidden="true">
            A mod manager for
            <!--
              The accent on the component is the fallback colour. The slot below paints
              over it with the palette of the game, and a game with no palette inherits
              the accent instead of rendering as transparent text.
            -->
            <CyclingWord v-slot="{ word }" :words="GAMES" class="text-accent">
              <!--
                The title twice: a blurred copy for the glow, then the crisp one over it.

                <b>A glow the colour of the gradient cannot be a text-shadow.</b> A shadow
                takes one colour, and the point here is that the light around the word is
                the light of that game. So the glow is the same gradient text, blurred —
                the blur reads the clipped glyphs, so the colour falls where the letter it
                came from does.

                The blur needs room to spread, and the clip window of CyclingWord gives it
                that through the bleed. Both copies read the same gradient string, so the
                two can never drift apart.
              -->
              <span v-if="TITLE_GRADIENTS[word]" class="relative inline-block">
                <span
                  class="absolute top-0 left-0 bg-clip-text text-transparent opacity-60 blur-[0.10em]"
                  :style="{ backgroundImage: TITLE_GRADIENTS[word] }"
                  >{{ word }}</span
                >
                <span
                  class="relative bg-clip-text text-transparent"
                  :style="{ backgroundImage: TITLE_GRADIENTS[word] }"
                  >{{ word }}</span
                >
              </span>
              <template v-else>{{ word }}</template>
            </CyclingWord>
          </span>
        </h1>

        <p class="max-w-[86ch] text-base leading-normal text-text-secondary">
          It installs mods into a staging copy of the game, verifies the result, and then swaps that
          copy into place.
        </p>
        <span class="text-text-primary"
          >The window below is the real one, and every control in it works.</span
        >
      </header>

      <!-- ── The window ─────────────────────────────────────────────── -->
      <section class="flex flex-col gap-4">
        <AppMockup />

        <p class="text-body leading-relaxed text-text-secondary">
          Try the drag handle on the left of a row, the toggle beside it, the
          <span class="text-text-primary">+</span> button to watch an import land, and then
          <span class="text-success">Deploy</span> — the log tab records everything you do, the same
          way the real window does. No file is read and nothing is deployed.
        </p>
      </section>

      <!-- ── What it does ───────────────────────────────────────────── -->
      <section class="grid gap-4 sm:grid-cols-2">
        <article
          v-for="point in POINTS"
          :key="point.title"
          class="rounded-bmm-card border border-border-default bg-surface-raised p-5"
        >
          <span
            class="mb-3 inline-flex size-9 items-center justify-center rounded-bmm border border-border-default bg-surface-overlay text-accent"
          >
            <BmmIcon :name="point.icon" :size="18" />
          </span>
          <h3 class="text-heading font-semibold text-text-primary">{{ point.title }}</h3>
          <p class="mt-1.5 text-body leading-relaxed text-text-secondary">{{ point.body }}</p>
        </article>
      </section>

      <footer class="border-t border-border-default pt-6 text-hint text-text-secondary">
        The window on this page is a
        <img :src="vueLogoUrl" alt="Vue.js" class="inline-block h-4 w-4 align-text-bottom" /> Vue.js
        port of the WPF front end. Both read the same set of role-named tokens.
      </footer>
    </div>
  </div>
</template>
