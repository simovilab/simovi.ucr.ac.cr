<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'
import * as uiLocales from '@nuxt/ui/locale'

const { t, locale, setLocale } = useI18n()
const localePath = useLocalePath()

// ULocaleSelect derives the flag from the code's region suffix (es-CR → Costa Rica, pt-BR → Brazil).
const selectLocales = [
  { ...uiLocales.es, code: 'es-CR' },
  { ...uiLocales.en, code: 'en-US' },
  { ...uiLocales.pt, code: 'pt-BR' }
]
const selectedLocale = computed({
  get: () => selectLocales.find(l => l.code.startsWith(`${locale.value}-`))?.code ?? 'es-CR',
  set: code => code && setLocale(code.split('-')[0] as 'es' | 'en' | 'pt')
})

const items = computed<NavigationMenuItem[]>(() => [
  { label: t('home'), to: localePath('index'), exact: true },
  ...['research', 'development', 'team', 'services', 'news', 'blog'].map(name => ({
    label: t(name),
    to: localePath(name)
  }))
])
</script>

<template>
  <UHeader
    title="SIMOVI"
    :to="localePath('index')"
  >
    <template #title>
      <AppLogo />
    </template>

    <UNavigationMenu
      :items="items"
      variant="link"
    />

    <template #right>
      <ULocaleSelect
        v-model="selectedLocale"
        :locales="selectLocales"
        size="sm"
        variant="ghost"
        class="w-32"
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
        :items="items"
        orientation="vertical"
        class="-mx-2.5"
      />
    </template>
  </UHeader>
</template>
