<script setup lang="ts">
const props = defineProps<{
  scene: string
  label?: string
}>()

const scenes = {
  'idsi-perspectives': defineAsyncComponent(() => import('~/components/anim/IdsiPerspectives.vue')),
  'idsi-analysis': defineAsyncComponent(() => import('~/components/anim/IdsiAnalysis.vue')),
  'idsi-design': defineAsyncComponent(() => import('~/components/anim/IdsiDesign.vue')),
  'idsi-transit': defineAsyncComponent(() => import('~/components/anim/IdsiTransit.vue')),
  'prob-theory': defineAsyncComponent(() => import('~/components/anim/ProbTheory.vue')),
  'prob-variables': defineAsyncComponent(() => import('~/components/anim/ProbVariables.vue')),
  'prob-multiple': defineAsyncComponent(() => import('~/components/anim/ProbMultiple.vue')),
  'prob-processes': defineAsyncComponent(() => import('~/components/anim/ProbProcesses.vue')),
  'prob-markov': defineAsyncComponent(() => import('~/components/anim/ProbMarkov.vue'))
} as Record<string, Component>

const component = computed(() => scenes[props.scene])
</script>

<template>
  <figure
    v-if="component"
    class="my-6 rounded-lg border border-default bg-elevated/50 p-4"
  >
    <component
      :is="component"
      :label="label"
    />
    <figcaption
      v-if="label"
      class="mt-3 text-center text-sm text-muted"
    >
      {{ label }}
    </figcaption>
  </figure>
</template>
