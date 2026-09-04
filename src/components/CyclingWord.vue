<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

/*
  One word at a time out of a list. The next one rises from below and the one it replaces
  leaves through the top.

  <b>The box sizes itself to the longest word before anything animates.</b> The two words
  in flight are absolutely positioned, so they contribute no width and no height of their
  own — a box that only held them would collapse to the width of whatever sits beside it,
  and every word longer than that would wrap and then be clipped by the very overflow
  rule that makes the slide work. The sizer below is the fix: every word, stacked in one
  grid cell, hidden. The cell is as wide as the widest word and one line tall.

  That also means nothing on the page moves while the list turns. The height never
  changes, and the width is already the maximum.

  <b>The element is aria-hidden and carries no accessible text.</b> A name that rewrites
  itself every few seconds is unreadable to a screen reader, and a live region here would
  announce a marketing loop forever. The caller owns the accessible copy: put the whole
  sentence in a sr-only element beside this one. See HomeView.vue.
*/
const props = defineProps({
  words: { type: Array, required: true },
  /** How long each word holds before the next one rises. */
  interval: { type: Number, default: 2200 },
});

const index = ref(0);
const word = computed(() => props.words[index.value]);

let timer = null;

onMounted(() => {
  /*
    Reduced motion stops the cycle and keeps the first word, the same answer
    useTypewriter and AmbientBackground give. Swapping the text without the slide would
    still be movement, and it is the movement the setting asks about.
  */
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  timer = setInterval(() => {
    index.value = (index.value + 1) % props.words.length;
  }, props.interval);
});

onBeforeUnmount(() => clearInterval(timer));
</script>

<template>
  <!--
    inline-grid, so the box sits on the same row as the words beside it. A block-level
    grid would take a line of its own and break the sentence in two.

    It is one atomic inline box, so a narrow screen wraps at the space before it rather
    than inside it, and the words keep their single line either way.

    The line height is a little looser than a heading's. The clip runs to the exact edges
    of the line, so the line has to carry enough room under the baseline for the
    descender of a word like Underground to sit inside it at rest.
  -->
  <span class="relative inline-grid align-baseline leading-[1.35]" aria-hidden="true">
    <!-- The sizer. Every word in one grid cell, hidden, holding the box open. -->
    <span
      v-for="candidate in words"
      :key="candidate"
      class="invisible col-start-1 row-start-1 whitespace-nowrap"
      >{{ candidate }}</span
    >

    <span class="absolute inset-0 overflow-hidden">
      <Transition
        enter-active-class="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        leave-active-class="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        enter-from-class="translate-y-full"
        leave-to-class="-translate-y-full"
      >
        <span :key="word" class="absolute inset-x-0 top-0 whitespace-nowrap">{{ word }}</span>
      </Transition>
    </span>
  </span>
</template>
