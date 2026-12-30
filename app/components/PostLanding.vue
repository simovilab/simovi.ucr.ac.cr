<script setup lang="ts">
const props = defineProps<{
  kind: 'news' | 'blog'
}>()

const [{ data: page }, { data: posts }] = await Promise.all([
  useLocalizedPage(`/${props.kind}`),
  useLocalizedPosts(props.kind)
])

const { data: press } = props.kind === 'news' ? await useLocalizedPress() : { data: ref([]) }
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

      <template v-if="press?.length">
        <h2 class="text-2xl font-bold text-highlighted mt-16 mb-8">
          {{ $t('inTheMedia') }}
        </h2>
        <PressList :items="press" />
      </template>
    </UPageBody>
  </UContainer>
</template>
