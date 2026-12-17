<script setup lang="ts">
const props = defineProps<{
  kind: 'news' | 'blog'
}>()

const { postPath, formatDate } = useContentLinks()
const localePath = useLocalePath()
const { post: postData, surround: surroundData } = useLocalizedPost(props.kind)
const [{ data: post }, { data: surround }] = await Promise.all([postData, surroundData])

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true })
}

const links = computed(() => (surround.value ?? []).map(item => item && { ...item, path: postPath(props.kind, item.path) }))
</script>

<template>
  <UContainer v-if="post">
    <UPageHeader
      :title="post.title"
      :description="post.description"
      :links="[{ label: $t(kind), icon: 'i-lucide-arrow-left', to: localePath(kind), color: 'neutral', variant: 'subtle' }]"
    >
      <template #headline>
        <UBadge
          v-if="post.badge"
          v-bind="post.badge"
          variant="subtle"
        />
        <span class="text-muted">&middot;</span>
        <time class="text-muted">{{ formatDate(post.date) }}</time>
      </template>

      <div
        v-if="post.authors?.length"
        class="flex flex-wrap items-center gap-3 mt-4"
      >
        <UUser
          v-for="(author, index) in post.authors"
          :key="index"
          :name="author.name"
          :to="author.to"
          :target="author.to ? '_blank' : undefined"
          :avatar="{ src: author.avatar?.src, alt: author.name, icon: 'i-lucide-user' }"
          size="sm"
        />
      </div>
    </UPageHeader>

    <UPage>
      <UPageBody>
        <ContentRenderer :value="post" />

        <USeparator v-if="links.length" />

        <UContentSurround :surround="links" />
      </UPageBody>

      <template
        v-if="post.body?.toc?.links?.length"
        #right
      >
        <UContentToc :links="post.body.toc.links" />
      </template>
    </UPage>
  </UContainer>
</template>
