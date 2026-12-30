<script setup lang="ts">
import { animate, stagger, utils } from 'animejs'

defineProps<{ label?: string }>()

const root = ref<SVGSVGElement | null>(null)
const rand = seeded(7)
const dots = Array.from({ length: 18 }, () => ({
  x: 40 + rand() * 190,
  y: 40 + rand() * 120
}))
const bars = [0.9, 0.55, 0.75, 0.4]

useAnimeScene(root, () => {
  animate('.dot', {
    translateX: () => utils.random(-14, 14),
    translateY: () => utils.random(-12, 12),
    duration: () => utils.random(900, 1800),
    ease: 'inOutSine',
    alternate: true,
    loop: true
  })
  animate('.cloud', { opacity: [0.35, 1], scale: [0.97, 1.03], duration: 1600, ease: 'inOutSine', alternate: true, loop: true })
  animate('.fill', { width: (_: unknown, i: number) => [0, bars[i]! * 200], duration: 1400, ease: 'outCubic', delay: stagger(300), loop: true, loopDelay: 1200 })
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
    <ellipse
      class="cloud a-line"
      stroke-dasharray="5 6"
      cx="135"
      cy="100"
      rx="115"
      ry="82"
      style="transform-origin: 135px 100px"
    />
    <circle
      v-for="(d, i) in dots"
      :key="i"
      class="dot a-fill"
      r="5"
      :cx="d.x"
      :cy="d.y"
      opacity="0.8"
    />
    <path
      class="a-stroke"
      d="M270 100h60m-14-10 14 10-14 10"
    />
    <g
      v-for="(b, i) in bars"
      :key="i"
    >
      <rect
        class="a-soft"
        x="360"
        :y="40 + i * 35"
        width="200"
        height="16"
        rx="8"
      />
      <rect
        class="fill a-fill"
        x="360"
        :y="40 + i * 35"
        :width="b * 200"
        height="16"
        rx="8"
      />
    </g>
  </svg>
</template>
