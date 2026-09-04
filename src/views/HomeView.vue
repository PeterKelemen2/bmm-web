<script setup>
import { RouterLink } from "vue-router";

import AmbientBackground from "@/components/AmbientBackground.vue";
import AppMockup from "@/components/mockup/AppMockup.vue";
import BmmIcon from "@/components/bmm/BmmIcon.vue";
import iconUrl from "@/assets/BMM/icon.png";
import vueLogoUrl from "@/assets/tech/vue.svg";

/*
  The home page. The pitch, then the window itself.

  The mockup is the point of the page: a visitor presses the rows, drags one, answers a
  question, and deploys, before deciding whether to download anything. Nothing there
  touches a file.
*/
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
    <div class="opacity-20">
      <AmbientBackground />
    </div>

    <div
      class="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-14 md:px-8 md:py-20"
    >
      <!-- ── The pitch ──────────────────────────────────────────────── -->
      <header class="flex flex-col items-start gap-5">
        <div class="flex items-center gap-3">
          <img :src="iconUrl" alt="" class="size-13 rounded-bmm" />
          <p class="mono-kicker text-lg">BlackBox Mod Manager</p>
        </div>

        <h1 class="max-w-[24ch] text-4xl leading-tight font-semibold text-text-primary md:text-5xl">
          A mod manager for the six Black Box
          <span class="text-accent">Need for Speed</span> games.
        </h1>

        <p class="max-w-[80ch] text-base leading-relaxed text-text-secondary">
          It installs mods into a staging copy of the game, verifies the result, and then swaps that
          copy into place. Underground, Underground 2, Most Wanted, Carbon, ProStreet, and
          Undercover.
        </p>

        <div class="flex flex-wrap items-center gap-3 pt-1">
          <a
            href="https://github.com/PeterKelemen2/blackbox_mod_manager/releases"
            class="inline-flex min-h-9 items-center rounded-bmm border border-accent bg-accent px-4 text-body font-semibold text-on-accent transition-colors hover:border-accent-hover hover:bg-accent-hover"
            >Download for Windows</a
          >
          <RouterLink
            to="/components"
            class="inline-flex min-h-9 items-center rounded-bmm border border-border-default bg-surface-raised px-4 text-body text-text-primary transition-colors hover:bg-surface-hover"
            >Component library</RouterLink
          >
        </div>
      </header>

      <!-- ── The window ─────────────────────────────────────────────── -->
      <section class="flex flex-col gap-4">
        <div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 class="text-2xl font-semibold text-text-primary">Press it before you download it</h2>
          <p class="text-body text-text-secondary">
            Every control below works. No file is read and nothing is deployed.
          </p>
        </div>

        <AppMockup class="mx-auto" />

        <p class="max-w-[70ch] text-body leading-relaxed text-text-secondary">
          Try the drag handle on the left of a row, the toggle beside it, the
          <span class="text-text-primary">+</span> button to watch an import land, and then
          <span class="text-success">Deploy</span> — the log tab records everything you do, the same
          way the real window does.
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
        The window on this page is a <img :src="vueLogoUrl" alt="Vue.js" class="inline-block h-4 w-4 align-text-bottom" /> Vue.js port of the WPF front end. Both read the same set of
        role-named tokens, and the
        <RouterLink to="/components" class="text-accent hover:text-accent-hover"
          >component library</RouterLink
        >
        lists every control the port covers.
      </footer>
    </div>
  </div>
</template>
