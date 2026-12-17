<script setup lang="ts">
import type { NewsEsCollectionItem } from '@nuxt/content'

defineProps<{
  kind: 'news' | 'blog'
  posts: NewsEsCollectionItem[]
  featured?: boolean
}>()

const { postPath, formatDate } = useContentLinks()
</script>

<template>
  <UBlogPosts>
    <UBlogPost
      v-for="(post, index) in posts"
      :key="post.path"
      :to="postPath(kind, post.path)"
      :title="post.title"
      :description="post.description"
      :image="post.image"
      :date="formatDate(post.date)"
      :authors="post.authors"
      :badge="post.badge"
      :orientation="featured && index === 0 ? 'horizontal' : 'vertical'"
      :class="[featured && index === 0 && 'col-span-full']"
      variant="naked"
      :ui="{ description: 'line-clamp-2' }"
    />
  </UBlogPosts>
</template>
