<script setup lang="ts">
import { animate, svg } from 'animejs'

defineProps<{ label?: string }>()

const root = ref<SVGSVGElement | null>(null)
const x0 = 60
const x1 = 540
const base = 170
const peak = 140
const pdf = (u: number) => Math.exp(-0.5 * ((u - 0.5) / 0.14) ** 2)
const point = (u: number) => [x0 + u * (x1 - x0), base - pdf(u) * peak] as const
const samples = Array.from({ length: 81 }, (_, i) => point(i / 80))
const curve = samples.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('')
const area = `${curve}L${x1} ${base}L${x0} ${base}Z`

useAnimeScene(root, () => {
  const state = { u: 0 }
  const clip = root.value!.querySelector('.clip')!
  const marker = root.value!.querySelector('.marker')!
  const guide = root.value!.querySelector('.guide')!
  animate(state, {
    u: 1,
    duration: 4500,
    ease: 'inOutSine',
    loop: true,
    alternate: true,
    onUpdate: () => {
      const [x, y] = point(state.u)
      clip.setAttribute('width', String(x - x0))
      marker.setAttribute('cx', String(x))
      marker.setAttribute('cy', String(y))
      guide.setAttribute('x1', String(x))
      guide.setAttribute('x2', String(x))
      guide.setAttribute('y1', String(y))
    }
  })
  animate(svg.createDrawable('.curve'), { draw: ['0 0', '0 1'], duration: 1800, ease: 'inOutQuad' })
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
    <defs>
      <clipPath id="prob-var-clip">
        <rect
          class="clip"
          :x="x0"
          y="0"
          :width="(x1 - x0) / 2"
          height="200"
        />
      </clipPath>
    </defs>
    <line
      class="a-line"
      :x1="x0 - 10"
      :x2="x1 + 10"
      :y1="base"
      :y2="base"
    />
    <path
      class="a-tint"
      :d="area"
      clip-path="url(#prob-var-clip)"
    />
    <path
      class="curve a-stroke"
      :d="curve"
    />
    <line
      class="guide a-line"
      stroke-dasharray="3 5"
      x1="300"
      x2="300"
      :y1="point(0.5)[1]"
      :y2="base"
    />
    <circle
      class="marker a-fill"
      r="7"
      cx="300"
      :cy="point(0.5)[1]"
    />
  </svg>
</template>
