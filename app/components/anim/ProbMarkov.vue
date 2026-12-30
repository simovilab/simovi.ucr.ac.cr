<script setup lang="ts">
import { animate } from 'animejs'

defineProps<{ label?: string }>()

const root = ref<SVGSVGElement | null>(null)
const states = [
  { x: 110, y: 55 },
  { x: 250, y: 150 },
  { x: 60, y: 150 }
]
// Transition probabilities of a 3-state chain (rows sum to 1)
const P = [
  [0.2, 0.5, 0.3],
  [0.3, 0.2, 0.5],
  [0.6, 0.3, 0.1]
]
const barX = 400
const barW = 40
const base = 170
const maxH = 130
const rand = seeded(23)

function next(i: number) {
  const r = rand()
  let acc = 0
  for (let j = 0; j < P[i]!.length; j++) {
    acc += P[i]![j]!
    if (r < acc) return j
  }
  return i
}

useAnimeScene(root, () => {
  const counts = [1, 1, 1]
  const bars = Array.from(root.value!.querySelectorAll('.bar'))
  const nodes = Array.from(root.value!.querySelectorAll('.state'))
  const token = root.value!.querySelector('.token')!
  let current = 0

  const draw = () => {
    const total = counts.reduce((a, b) => a + b, 0)
    bars.forEach((bar, i) => {
      const h = (counts[i]! / total) * maxH * 1.6
      bar.setAttribute('height', String(h))
      bar.setAttribute('y', String(base - h))
    })
  }

  const hop = () => {
    const to = next(current)
    animate(token, {
      cx: states[to]!.x,
      cy: states[to]!.y,
      duration: 650,
      ease: 'inOutCubic',
      onComplete: () => {
        current = to
        counts[to]!++
        draw()
        animate(nodes[to]!, { r: [26, 34, 26], duration: 400, ease: 'outQuad' })
        hop()
      }
    })
  }

  draw()
  hop()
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
    <polygon
      class="a-line"
      stroke-dasharray="4 6"
      :points="states.map(s => `${s.x},${s.y}`).join(' ')"
    />
    <circle
      v-for="(s, i) in states"
      :key="i"
      class="state a-node"
      r="26"
      :cx="s.x"
      :cy="s.y"
    />
    <circle
      class="token a-fill"
      r="10"
      :cx="states[0]!.x"
      :cy="states[0]!.y"
    />
    <line
      class="a-line"
      :x1="barX - 30"
      :x2="barX + 3 * barW + 60"
      :y1="base"
      :y2="base"
    />
    <rect
      v-for="(_, i) in states"
      :key="`b${i}`"
      class="bar a-fill"
      :x="barX + i * (barW + 20)"
      :y="base - 40"
      :width="barW"
      height="40"
      rx="4"
      :opacity="1 - i * 0.25"
    />
  </svg>
</template>
