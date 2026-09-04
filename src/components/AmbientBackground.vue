<script setup>
// Ambient, slowly cycling background built from tiny game-palette images.
// The images are deliberately low-res; stretched to fill the viewport they
// blur into soft gradients. Purely decorative.
//
// A fullscreen blur is the most expensive thing this page asks a GPU for, so the
// component pays for as few of them as it can:
//
//   * Two layers, never six. The cycle only ever cross-fades the picture that is
//     leaving into the one arriving, so the other four images need no layer of
//     their own — the outgoing layer takes the next image while it is invisible.
//   * The wrapper's opacity is baked into the layer itself. A parent with an
//     opacity below 1 has to composite its children into a buffer of their own
//     before it can fade them, and that buffer is another full viewport.
//   * A phone gets one still frame. The whole effect sits at 20 percent behind
//     the content, where a turn nobody can see costs a viewport-sized
//     recomposite every frame for over a second out of every two.
import { onBeforeUnmount, onMounted, ref } from 'vue'

const images = Object.values(
  import.meta.glob('../assets/BMM/GameImages/*.png', {
    eager: true,
    import: 'default',
  }),
)

const props = defineProps({
  /*
    The weight of the whole effect. It belongs to the layer rather than to a
    wrapper around one — see the note above.
  */
  opacity: { type: Number, default: 0.2 },
})

const CYCLE_MS = 2000

/*
  Below this the cycle stands still. It is the same breakpoint the layout uses to
  put the two mockup cards on one row: past it there is a pointer and a desktop
  GPU, under it there is a phone.
*/
const CYCLE_FROM = '(min-width: 900px)'

/*
  The two layers, and which one is in front. The other one holds what is leaving, until
  the frame before it takes what is arriving.

  Both start on the same image. The back layer is invisible, so what it holds before its
  first turn is never seen, and starting it on the second image would only make the cycle
  skip that image on its way round.
*/
const slots = ref([images[0], images[0]])
const front = ref(0)
const cycling = ref(false)

/* Which image the front layer holds. */
let next = 0
let timer = null

function advance() {
  const back = 1 - front.value
  next = (next + 1) % images.length

  /*
    The picture arriving goes on the layer that is invisible, and the swap waits a
    frame. Painting a background and revealing it in the same frame asks the
    compositor for a texture it has not built yet, and the layer comes up empty
    for a frame before the cross-fade starts.
  */
  slots.value[back] = images[next]
  requestAnimationFrame(() => {
    front.value = back
  })
}

function start() {
  if (timer) return
  timer = setInterval(advance, CYCLE_MS)
}

function stop() {
  clearInterval(timer)
  timer = null
}

/* A background nobody is looking at earns nothing and costs a phone its battery. */
function onVisibility() {
  if (document.hidden) stop()
  else if (cycling.value) start()
}

onMounted(() => {
  const wanted =
    images.length > 1 &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
    window.matchMedia(CYCLE_FROM).matches

  if (!wanted) return

  cycling.value = true
  start()
  document.addEventListener('visibilitychange', onVisibility)
})

onBeforeUnmount(() => {
  stop()
  document.removeEventListener('visibilitychange', onVisibility)
})
</script>

<template>
  <div class="ambient-bg" aria-hidden="true">
    <div
      v-for="(src, index) in slots"
      :key="index"
      class="bg-layer"
      :class="{ 'is-front': index === front, 'is-cycling': cycling }"
      :style="{
        backgroundImage: `url(${src})`,
        '--ambient-opacity': opacity,
      }"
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

/*
  The bleed is what the blur spreads into, so it is measured in pixels: a
  percentage of a tall phone viewport reserves three times the slack the blur can
  reach, and every one of those rows is a row the GPU blurs.
*/
.bg-layer {
  position: absolute;
  inset: -80px;
  background-size: cover;
  background-position: center;
  opacity: 0;
  filter: blur(48px);
  transition: opacity 1.2s ease-in-out;
}

.bg-layer.is-front {
  opacity: var(--ambient-opacity, 0.2);
}

/* Only a layer that is going to move asks to be kept on the GPU. */
.bg-layer.is-cycling {
  will-change: opacity;
}

/*
  The grid, at the weight it actually renders at — the 0.06 of the design
  multiplied by the 0.2 this component sits at. It used to get that second
  factor from a wrapper.

  A phone skips it. A masked element is a viewport-sized buffer and a mask
  texture, spent on lines a hundredth of a step from the ground behind them.
*/
.grid-overlay {
  display: none;
}

@media (min-width: 900px) {
  .grid-overlay {
    display: block;
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, rgba(148, 163, 184, 0.012) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(148, 163, 184, 0.012) 1px, transparent 1px);
    background-size: 48px 48px;
    mask-image: radial-gradient(ellipse at center, black 30%, transparent 75%);
  }
}

/*
  A still frame needs less blur than a moving one. The source is 16 by 4 pixels,
  so a viewport-wide upscale already carries most of the softness; the blur is
  only there to take the interpolation banding out, and at phone width one source
  pixel covers around 25 of them rather than 120.
*/
@media (max-width: 899px) {
  .bg-layer {
    filter: blur(24px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .bg-layer {
    transition: none;
  }
}
</style>
