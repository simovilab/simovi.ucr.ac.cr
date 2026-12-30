<script setup lang="ts">
const localePath = useLocalePath()
const { data: course } = await useLocalizedCourse()

if (!course.value) {
  throw createError({ statusCode: 404, statusMessage: 'Course not found', fatal: true })
}
</script>

<template>
  <UContainer v-if="course">
    <UPageHeader
      :title="course.title"
      :description="course.description"
      :links="[{ label: $t('teaching'), icon: 'i-lucide-arrow-left', to: localePath('teaching'), color: 'neutral', variant: 'subtle' }]"
    >
      <template
        v-if="course.code"
        #headline
      >
        <UBadge
          :label="course.code"
          variant="subtle"
        />
      </template>
    </UPageHeader>

    <UPage>
      <UPageBody>
        <ContentRenderer :value="course" />
      </UPageBody>

      <template
        v-if="course.body?.toc?.links?.length"
        #right
      >
        <UContentToc :links="course.body.toc.links" />
      </template>
    </UPage>
  </UContainer>
</template>
