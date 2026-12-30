<script setup lang="ts">
import { animate, stagger, svg } from 'animejs'

defineProps<{ label?: string }>()

const root = ref<SVGSVGElement | null>(null)
const rand = seeded(5)
const n = 70
const x0 = 40
const x1 = 560
const mid = 100

// Smoothed random sample paths of one stochastic process
const paths = Array.from({ length: 5 }, () => {
  let v = 0
  return Array.from({ length: n }, () => {
    v = v * 0.85 + (rand() - 0.5) * 22
    return Math.max(-70, Math.min(70, v))
  })
})
const px = (i: number) => x0 + (i / (n - 1)) * (x1 - x0)
const d = (p: number[]) => p.map((v, i) => `${i ? 'L' : 'M'}${px(i).toFixed(1)} ${(mid - v).toFixed(1)}`).join('')

useAnimeScene(root, () => {
  animate(svg.createDrawable('.path'), { draw: ['0 0', '0 1'], duration: 2200, ease: 'inOutQuad', delay: stagger(250) })

  const state = { t: 0 }
  const cursor = root.value!.querySelector('.cursor')!
  const dots = Array.from(root.value!.querySelectorAll('.sample'))
  animate(state, {
    t: n - 1,
    duration: 7000,
    ease: 'linear',
    loop: true,
    onUpdate: () => {
      const i = Math.floor(state.t)
      const f = state.t - i
      const x = px(state.t)
      cursor.setAttribute('x1', String(x))
      cursor.setAttribute('x2', String(x))
      dots.forEach((dot, k) => {
        const a = paths[k]![i]!
        const b = paths[k]![Math.min(i + 1, n - 1)]!
        dot.setAttribute('cx', String(x))
        dot.setAttribute('cy', String(mid - (a + (b - a) * f)))
      })
    }
  })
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
      stroke-dasharray="3 5"
      :x1="x0"
      :x2="x1"
      :y1="mid"
      :y2="mid"
    />
    <path
      v-for="(p, i) in paths"
      :key="i"
      class="path a-stroke"
      stroke-width="2"
      :opacity="0.35 + i * 0.13"
      :d="d(p)"
    />
    <line
      class="cursor a-line"
      :x1="x0"
      :x2="x0"
      y1="15"
      y2="185"
    />
    <circle
      v-for="(_, i) in paths"
      :key="`c${i}`"
      class="sample a-fill"
      r="4.5"
      :cx="x0"
      :cy="mid - paths[i]![0]!"
    />
  </svg>
</template>
