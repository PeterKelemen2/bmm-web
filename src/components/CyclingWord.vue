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
  /*
    How far the clip window reaches past the line on every side.

    The window has to clip, or a word in flight would be drawn over the lines above and
    below. But a word that carries a glow needs the glow to spread before it is cut, and
    a window tight to the line cuts it at the first pixel. This is that slack, and the
    travel below grows by the same amount so a word still leaves the window completely.

    In em, so it follows the font size of whatever the caller sets.
  */
  bleed: { type: String, default: "0.5em" },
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

    The line height is a little looser than a heading's, so the descender of a word like
    Underground has room under the baseline.
  -->
  <span
    class="cycler relative inline-grid align-baseline leading-[1.35]"
    :style="{ '--bleed': bleed }"
    aria-hidden="true"
  >
    <!-- The sizer. Every word in one grid cell, hidden, holding the box open. -->
    <span
      v-for="candidate in words"
      :key="candidate"
      class="invisible col-start-1 row-start-1 whitespace-nowrap"
      >{{ candidate }}</span
    >

    <!--
      The clip window. It answers no pointer: it reaches past the line on every side, so
      a window that took hits would take them from the text around the word as well.
    -->
    <span class="clip">
      <Transition
        enter-active-class="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        leave-active-class="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        enter-from-class="below"
        leave-to-class="above"
      >
        <!--
          The slot lets the caller paint each word for itself — a game title takes the
          gradient of its own hero palette, and a glow built from it. Its fallback is the
          plain word, so a caller with nothing to add passes no slot.

          <b>The word is as wide as its own text and never as wide as the box.</b> A
          stretched word would hand the caller the width of the longest of the list, and
          a gradient painted over that width would only ever show its first part on a
          short word.

          The sizer above stays plain text on purpose. It is invisible and only ever
          measured, and a fill changes no metric.
        -->
        <span :key="word" class="word">
          <slot :word="word">{{ word }}</slot>
        </span>
      </Transition>
    </span>
  </span>
</template>

<style scoped>
/*
  The geometry is arithmetic on --bleed, so it lives here rather than in utility classes.
  Every value below has to move together with the others.
*/
.clip {
  position: absolute;
  inset: calc(var(--bleed) * -1);
  overflow: hidden;
  pointer-events: none;
}

/*
  The bleed puts the window's edge outside the line, so the word sits in by that much.

  <b>will-change is what keeps the slide cheap.</b> The caller paints the word with a
  gradient clipped to the glyphs and a blurred copy of the same behind it, and that pair
  is expensive to rasterize. Without the hint the browser redraws it on every frame of
  the travel; with it the word is drawn once and only moved. The element lives for one
  transition, so the hint costs nothing while the list holds still.
*/
.word {
  position: absolute;
  top: var(--bleed);
  left: var(--bleed);
  white-space: nowrap;
  will-change: transform;
}

/*
  One line of travel plus the bleed. One line alone would leave the word's far edge
  inside the widened window, so a sliver of it would sit above or below the line at rest.
*/
.below {
  transform: translateY(calc(100% + var(--bleed)));
}

.above {
  transform: translateY(calc(-100% - var(--bleed)));
}
</style>
