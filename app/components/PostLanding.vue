<script setup lang="ts">
const props = defineProps<{
  kind: 'news' | 'blog'
}>()

const [{ data: page }, { data: posts }] = await Promise.all([
  useLocalizedPage(`/${props.kind}`),
  useLocalizedPosts(props.kind)
])
</script>

<template>
  <UContainer v-if="page">
    <UPageHeader
      :title="page.title"
      :description="page.description"
    />

    <UPageBody>
      <PostList
        v-if="posts?.length"
        :kind="kind"
        :posts="posts"
        featured
      />
      <UEmpty
        v-else
        icon="i-lucide-newspaper"
        :title="$t('noPosts')"
      />
    </UPageBody>
  </UContainer>
</template>
