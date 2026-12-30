<script setup lang="ts">
import { animate } from 'animejs'

defineProps<{ label?: string }>()

const root = ref<SVGSVGElement | null>(null)
const bins = 31
const base = 175
const maxH = 150
const x0 = 60
const bw = 480 / bins

// Density of the mean of n uniform variables, by repeated discrete convolution
function meanDensity(n: number) {
  const fine = 310
  let d = Array.from({ length: fine }, () => 1 / fine)
  for (let k = 1; k < n; k++) {
    const next = Array.from({ length: d.length + fine - 1 }, () => 0)
    d.forEach((a, i) => {
      for (let j = 0; j < fine; j++) next[i + j]! += a / fine
    })
    d = next
  }
  const span = d.length / bins
  const out = Array.from({ length: bins }, (_, b) =>
    d.slice(Math.floor(b * span), Math.floor((b + 1) * span)).reduce((s, v) => s + v, 0))
  const m = Math.max(...out)
  return out.map(v => v / m)
}

const counts = [1, 2, 3, 6]
const states = counts.map(meanDensity)
const initial = states[0]!

useAnimeScene(root, () => {
  const bars = Array.from(root.value!.querySelectorAll('.bar'))
  const state = { s: 0 }
  animate(state, {
    s: counts.length - 1,
    duration: 8000,
    ease: 'inOutSine',
    alternate: true,
    loop: true,
    loopDelay: 800,
    onUpdate: () => {
      const k = Math.min(Math.floor(state.s), counts.length - 2)
      const f = state.s - k
      bars.forEach((bar, i) => {
        const h = (states[k]![i]! * (1 - f) + states[k + 1]![i]! * f) * maxH
        bar.setAttribute('height', String(h))
        bar.setAttribute('y', String(base - h))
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
      :x1="x0 - 10"
      :x2="x0 + 490"
      :y1="base"
      :y2="base"
    />
    <rect
      v-for="(v, i) in initial"
      :key="i"
      class="bar a-fill"
      :x="x0 + i * bw + 1"
      :y="base - v * maxH"
      :width="bw - 2"
      :height="v * maxH"
      rx="2"
      opacity="0.85"
    />
  </svg>
</template>
