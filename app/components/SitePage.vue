<script setup lang="ts">
import type { PagesEsCollectionItem } from '@nuxt/content'

defineProps<{
  page: PagesEsCollectionItem
}>()

const { resolve } = useContentLinks()
</script>

<template>
  <div>
    <UPageHero
      :headline="page.hero?.headline"
      :title="page.title"
      :description="page.description"
      :links="page.hero?.links?.map(resolve)"
    />

    <UPageSection v-if="page.extension === 'md'">
      <ContentRenderer :value="page" />
    </UPageSection>

    <PageSection
      v-for="(section, index) in page.sections"
      :key="section.id || index"
      :section="section"
    />

    <slot />

    <UPageSection v-if="page.cta">
      <UPageCTA
        :title="page.cta.title"
        :description="page.cta.description"
        :links="page.cta.links?.map(resolve)"
        variant="subtle"
      />
    </UPageSection>
  </div>
</template>
