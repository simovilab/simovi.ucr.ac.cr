<script setup lang="ts">
import { animate, svg, stagger } from 'animejs'

defineProps<{ label?: string }>()

const root = ref<SVGSVGElement | null>(null)
const cx = 300
const cy = 100
const satellites = Array.from({ length: 8 }, (_, i) => {
  const angle = (i / 8) * Math.PI * 2
  return { x: cx + Math.cos(angle) * 150, y: cy + Math.sin(angle) * 70 }
})

useAnimeScene(root, () => {
  animate('.ring', { r: [18, 60], opacity: [0.7, 0], duration: 2200, ease: 'outQuad', loop: true })
  animate('.orbit', { rotate: 360, duration: 60000, ease: 'linear', loop: true })
  animate('.sat', { r: [9, 14], duration: 900, ease: 'inOutSine', alternate: true, loop: true, delay: stagger(140) })
  animate(svg.createDrawable('.link'), { draw: ['0 0', '0 1', '1 1'], duration: 3200, ease: 'inOutQuad', loop: true, delay: stagger(120) })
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
    <g
      class="orbit"
      style="transform-origin: 300px 100px"
    >
      <line
        v-for="(s, i) in satellites"
        :key="`l${i}`"
        class="link a-line"
        :x1="cx"
        :y1="cy"
        :x2="s.x"
        :y2="s.y"
      />
      <line
        v-for="(s, i) in satellites"
        :key="`r${i}`"
        class="a-line"
        stroke-dasharray="3 5"
        :x1="s.x"
        :y1="s.y"
        :x2="satellites[(i + 1) % satellites.length]!.x"
        :y2="satellites[(i + 1) % satellites.length]!.y"
      />
      <circle
        v-for="(s, i) in satellites"
        :key="`s${i}`"
        class="sat a-node"
        r="11"
        :cx="s.x"
        :cy="s.y"
      />
    </g>
    <circle
      class="ring a-stroke"
      :cx="cx"
      :cy="cy"
      r="30"
      opacity="0"
    />
    <circle
      class="a-fill"
      :cx="cx"
      :cy="cy"
      r="20"
    />
  </svg>
</template>
