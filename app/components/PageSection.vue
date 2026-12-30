<script setup lang="ts">
import type { PagesEsCollectionItem } from '@nuxt/content'

defineProps<{
  section: NonNullable<PagesEsCollectionItem['sections']>[number]
}>()

const { resolve } = useContentLinks()
</script>

<template>
  <UPageSection
    :id="section.id"
    :headline="section.headline"
    :title="section.title"
    :description="section.description"
    :features="section.features"
    :links="section.links?.map(resolve)"
  >
    <UPageGrid v-if="section.cards?.length">
      <UPageCard
        v-for="(card, index) in section.cards"
        :key="index"
        v-bind="resolve(card)"
        spotlight
      >
        <template
          v-if="card.badges?.length"
          #footer
        >
          <div class="flex flex-wrap gap-1">
            <UBadge
              v-for="badge in card.badges"
              :key="badge"
              :label="badge"
              color="neutral"
              variant="subtle"
            />
          </div>
        </template>
      </UPageCard>
    </UPageGrid>

    <UPageGrid v-if="section.members?.length">
      <UPageCard
        v-for="(member, index) in section.members"
        :key="index"
        :description="member.description"
      >
        <template #header>
          <UUser
            :name="member.name"
            :description="member.role"
            :avatar="{ src: member.avatar?.src, alt: member.avatar?.alt || member.name, icon: 'i-lucide-user' }"
            :ui="{ avatar: 'size-16' }"
            orientation="vertical"
            size="xl"
          />
        </template>

        <template
          v-if="member.links?.length"
          #footer
        >
          <UFieldGroup>
            <UButton
              v-for="(link, linkIndex) in member.links"
              :key="linkIndex"
              v-bind="resolve(link)"
              :aria-label="link.label"
              :label="link.icon ? undefined : link.label"
              color="neutral"
              variant="subtle"
              size="sm"
            />
          </UFieldGroup>
        </template>
      </UPageCard>
    </UPageGrid>
  </UPageSection>
</template>
