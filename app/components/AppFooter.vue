<script setup lang="ts">
import type { FooterColumn } from '@nuxt/ui'

const { t } = useI18n()
const localePath = useLocalePath()

const column = (label: string, pages: string[]): FooterColumn => ({
  label: t(label),
  children: pages.map(name => ({ label: t(name), to: localePath(name) }))
})

const columns = computed(() => [
  column('footer.lab', ['about', 'partners', 'contact']),
  column('footer.work', ['teaching'])
])
</script>

<template>
  <UFooter :ui="{ top: 'border-b border-default', left: 'flex-wrap gap-2' }">
    <template #top>
      <UContainer>
        <UFooterColumns :columns="columns" />
      </UContainer>
    </template>

    <template #left>
      <ULink :to="localePath('index')">
        <AppLogo />
      </ULink>
      <p class="text-center text-muted text-sm lg:text-start">
        {{ $t('footer.university') }} · © {{ new Date().getFullYear() }}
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
