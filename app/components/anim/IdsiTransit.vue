<script setup lang="ts">
import { animate, createTimeline, stagger } from 'animejs'

defineProps<{ label?: string }>()

const root = ref<SVGSVGElement | null>(null)
const stops = [60, 165, 270, 375, 480]

useAnimeScene(root, () => {
  const tl = createTimeline({ loop: true })
  tl.set('.bus', { x: 0 })
  stops.slice(1).forEach((x, i) => {
    tl.add('.bus', { x: x - stops[0]!, duration: 1100, ease: 'inOutQuad' })
    tl.add(`.stop-${i + 1}`, { r: [7, 13, 7], duration: 500, ease: 'inOutSine' }, '-=250')
  })
  tl.add('.bus', { x: 0, duration: 900, ease: 'inOutQuad' }, '+=500')

  animate('.packet', { cy: [125, 62], opacity: [1, 0], duration: 1400, ease: 'outQuad', loop: true, delay: stagger(450) })
  animate('.pulse', { r: [18, 34], opacity: [0.6, 0], duration: 1800, ease: 'outQuad', loop: true })
})
</script>

<template>
  <svg
    ref="root"
    class="anim-svg"
    viewBox="0 0 600 200"
    role="img"
    :aria-label="label"
  >
    <line
      class="a-line"
      x1="40"
      y1="160"
      x2="500"
      y2="160"
      stroke-width="4"
    />
    <circle
      v-for="(x, i) in stops"
      :key="i"
      :class="`stop-${i} a-node`"
      r="7"
      :cx="x"
      cy="160"
    />
    <g
      class="bus"
      :style="{ transformBox: 'fill-box' }"
    >
      <rect
        class="a-fill"
        :x="stops[0]! - 22"
        y="128"
        width="44"
        height="22"
        rx="6"
      />
      <rect
        class="a-soft"
        :x="stops[0]! - 15"
        y="133"
        width="9"
        height="8"
        rx="2"
      />
      <rect
        class="a-soft"
        :x="stops[0]! - 3"
        y="133"
        width="9"
        height="8"
        rx="2"
      />
      <rect
        class="a-soft"
        :x="stops[0]! + 9"
        y="133"
        width="9"
        height="8"
        rx="2"
      />
      <circle
        v-for="i in 3"
        :key="i"
        class="packet a-fill"
        r="3.5"
        :cx="stops[0]"
        cy="138"
        opacity="0"
      />
    </g>
    <circle
      class="pulse a-stroke"
      cx="300"
      cy="40"
      r="18"
      opacity="0"
    />
    <rect
      class="a-node"
      x="270"
      y="22"
      width="60"
      height="36"
      rx="8"
    />
    <circle
      v-for="i in 3"
      :key="`d${i}`"
      class="a-fill"
      :cx="282 + (i - 1) * 18"
      cy="40"
      r="3.5"
    />
    <rect
      class="a-node"
      x="520"
      y="85"
      width="40"
      height="64"
      rx="8"
    />
    <rect
      class="a-tint"
      x="526"
      y="94"
      width="28"
      height="40"
      rx="3"
    />
  </svg>
</template>
