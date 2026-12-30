<script setup lang="ts">
import { animate, stagger } from 'animejs'

defineProps<{ label?: string }>()

const root = ref<SVGSVGElement | null>(null)
const rand = seeded(11)
const A = { x: 255, y: 100, r: 70 }
const B = { x: 345, y: 100, r: 70 }
const inside = (c: typeof A, x: number, y: number) => Math.hypot(x - c.x, y - c.y) <= c.r

const dots = Array.from({ length: 70 }, () => {
  const x = 150 + rand() * 300
  const y = 22 + rand() * 156
  return { x, y, a: inside(A, x, y), b: inside(B, x, y) }
}).map(d => ({ ...d, both: d.a && d.b, any: d.a || d.b }))

useAnimeScene(root, () => {
  animate('.dot', { scale: [0, 1], opacity: [0, 1], duration: 400, ease: 'outBack', delay: stagger(60), loop: true, loopDelay: 2500 })
  animate('.set-a, .set-b', { opacity: [0.7, 1], duration: 1600, ease: 'inOutSine', alternate: true, loop: true })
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
    <circle
      class="set-a a-tint"
      :cx="A.x"
      :cy="A.y"
      :r="A.r"
    />
    <circle
      class="set-b a-tint"
      :cx="B.x"
      :cy="B.y"
      :r="B.r"
    />
    <circle
      class="a-stroke"
      :cx="A.x"
      :cy="A.y"
      :r="A.r"
      stroke-width="1.5"
    />
    <circle
      class="a-stroke"
      :cx="B.x"
      :cy="B.y"
      :r="B.r"
      stroke-width="1.5"
    />
    <circle
      v-for="(d, i) in dots"
      :key="i"
      :class="[d.both ? 'a-fill' : d.any ? 'a-fill' : 'a-muted', 'dot']"
      :r="d.both ? 5 : 3.5"
      :cx="d.x"
      :cy="d.y"
      :opacity="d.both ? 1 : d.any ? 0.55 : 0.5"
      style="transform-box: fill-box; transform-origin: center"
    />
  </svg>
</template>
