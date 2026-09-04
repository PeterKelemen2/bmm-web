<script setup>
// Ambient, slowly cycling background built from tiny game-palette images.
// The images are deliberately low-res; stretched to fill the viewport they
// blur into soft gradients. Purely decorative; cycling is paused under
// prefers-reduced-motion via CSS/JS.
import { onBeforeUnmount, onMounted, ref } from 'vue'

const images = Object.values(
  import.meta.glob('../assets/BMM/GameImages/*.png', {
    eager: true,
    import: 'default',
  }),
)

const CYCLE_MS = 2000

const activeIndex = ref(0)
const previousIndex = ref(null)
let timer = null

function advance() {
  previousIndex.value = activeIndex.value
  activeIndex.value = (activeIndex.value + 1) % images.length
}

onMounted(() => {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches

  if (images.length > 1 && !prefersReducedMotion) {
    timer = setInterval(advance, CYCLE_MS)
  }
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <div class="ambient-bg" aria-hidden="true">
    <div
      v-for="(src, index) in images"
      :key="src"
      class="bg-layer"
      :class="{ 'is-active': index === activeIndex }"
      :style="{ backgroundImage: `url(${src})` }"
    />
    <div class="grid-overlay" />
  </div>
</template>

<style scoped>
.ambient-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.bg-layer {
  position: absolute;
  inset: -10%;
  background-size: cover;
  background-position: center;
  opacity: 0;
  filter: blur(48px);
  transform: scale(1.1);
  transition: opacity 1.2s ease-in-out;
  will-change: opacity;
}

.bg-layer.is-active {
  opacity: 1;
}

.grid-overlay {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(148, 163, 184, 0.06) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(148, 163, 184, 0.06) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(ellipse at center, black 30%, transparent 75%);
}

@media (prefers-reduced-motion: reduce) {
  .bg-layer {
    transition: none;
  }
}
</style>
