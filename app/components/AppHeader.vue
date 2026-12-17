<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'
import * as uiLocales from '@nuxt/ui/locale'

const { t, locale, setLocale } = useI18n()
const localePath = useLocalePath()

const toItem = (name: string): NavigationMenuItem => ({ label: t(name), to: localePath(name) })

const items = computed(() => ['research', 'development', 'services', 'teaching', 'team', 'news'].map(toItem))
const mobileItems = computed(() => ['research', 'development', 'services', 'teaching', 'team', 'partners', 'news', 'blog', 'about', 'contact'].map(toItem))
</script>

<template>
  <UHeader :to="localePath('index')">
    <template #title>
      SIMOVI
    </template>

    <UNavigationMenu
      :items="items"
      variant="link"
    />

    <template #right>
      <ULocaleSelect
        :model-value="locale"
        :locales="[uiLocales.es, uiLocales.en, uiLocales.pt]"
        size="sm"
        variant="ghost"
        class="w-32"
        @update:model-value="setLocale($event as 'es' | 'en' | 'pt')"
      />

      <UColorModeButton />

      <UButton
        to="https://github.com/simovilab"
        target="_blank"
        icon="i-simple-icons-github"
        aria-label="GitHub"
        color="neutral"
        variant="ghost"
      />
    </template>

    <template #body>
      <UNavigationMenu
        :items="mobileItems"
        orientation="vertical"
        class="-mx-2.5"
      />
    </template>
  </UHeader>
</template>
