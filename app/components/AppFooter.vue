<script setup lang="ts">
import type { FooterColumn } from '@nuxt/ui'

const { t } = useI18n()
const localePath = useLocalePath()

const column = (label: string, pages: string[]): FooterColumn => ({
  label: t(label),
  children: pages.map(name => ({ label: t(name), to: localePath(name) }))
})

const columns = computed(() => [
  column('footer.lab', ['about', 'team', 'partners', 'contact']),
  column('footer.work', ['research', 'development', 'services', 'teaching']),
  column('footer.publications', ['news', 'blog'])
])
</script>

<template>
  <UFooter :ui="{ top: 'border-b border-default' }">
    <template #top>
      <UContainer>
        <UFooterColumns :columns="columns" />
      </UContainer>
    </template>

    <template #left>
      <p class="text-muted text-sm">
        SIMOVI · {{ $t('footer.university') }} · © {{ new Date().getFullYear() }}
      </p>
    </template>

    <template #right>
      <UButton
        to="https://github.com/simovilab"
        target="_blank"
        icon="i-simple-icons-github"
        aria-label="GitHub"
        color="neutral"
        variant="ghost"
      />
    </template>
  </UFooter>
</template>
