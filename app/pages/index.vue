<script setup lang="ts">
const [{ data: page }, { data: news }] = await Promise.all([
  useLocalizedPage('/'),
  useLocalizedPosts('news', 3)
])

const { resolve } = useContentLinks()

useSeoMeta({ titleTemplate: '' })
</script>

<template>
  <SitePage
    v-if="page"
    :page="page"
  >
    <UPageSection
      v-if="page.latest && news?.length"
      :title="page.latest.title"
      :description="page.latest.description"
      :links="page.latest.links?.map(resolve)"
    >
      <PostList
        kind="news"
        :posts="news"
      />
    </UPageSection>
  </SitePage>
</template>
