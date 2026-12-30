<script setup lang="ts">
import { createTimeline, svg } from 'animejs'

defineProps<{ label?: string }>()

const root = ref<SVGSVGElement | null>(null)
// Design -> integration -> testing -> validation, laid out as a left-to-right loop
const nodes = [
  { x: 90, y: 70 },
  { x: 255, y: 130 },
  { x: 345, y: 70 },
  { x: 510, y: 130 }
]

useAnimeScene(root, () => {
  const tl = createTimeline({ loop: true, loopDelay: 800 })
  tl.set('.token', { cx: nodes[0]!.x, cy: nodes[0]!.y })
  nodes.forEach((n, i) => {
    if (i > 0) tl.add('.token', { cx: n.x, cy: n.y, duration: 700, ease: 'inOutCubic' })
    tl.add(`.node-${i}`, { r: [24, 32, 24], duration: 500, ease: 'inOutSine' }, '<')
    tl.add(`.fill-${i}`, { opacity: [0, 1], duration: 300 }, '<')
  })
  tl.add(svg.createDrawable('.check'), { draw: ['0 0', '0 1'], duration: 600, ease: 'outQuad' })
  tl.add('.fill-0, .fill-1, .fill-2, .fill-3, .check', { opacity: 0, duration: 500 }, '+=900')
  tl.set('.check', { draw: '0 0', opacity: 1 })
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
    <polyline
      class="a-line"
      stroke-dasharray="4 6"
      :points="nodes.map(n => `${n.x},${n.y}`).join(' ')"
    />
    <g
      v-for="(n, i) in nodes"
      :key="i"
    >
      <circle
        :class="`node-${i} a-node`"
        r="24"
        :cx="n.x"
        :cy="n.y"
      />
      <circle
        :class="`fill-${i} a-tint`"
        r="24"
        :cx="n.x"
        :cy="n.y"
        opacity="0"
      />
    </g>
    <path
      class="check a-stroke"
      d="M493 130l12 12 22-24"
    />
    <circle
      class="token a-fill"
      r="9"
      :cx="nodes[0]!.x"
      :cy="nodes[0]!.y"
    />
  </svg>
</template>
