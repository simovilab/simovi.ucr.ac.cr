<script setup lang="ts">
import type { PressEsCollectionItem } from '@nuxt/content'

defineProps<{
  items: PressEsCollectionItem[]
}>()

const { formatDate } = useContentLinks()
</script>

<template>
  <UBlogPosts>
    <UBlogPost
      v-for="item in items"
      :key="item.path"
      :to="item.url"
      target="_blank"
      :title="item.title"
      :description="item.description"
      :image="item.image"
      :date="formatDate(item.date)"
      :badge="{ label: item.source }"
      variant="naked"
      :ui="{ description: 'line-clamp-4' }"
    />
  </UBlogPosts>
</template>
