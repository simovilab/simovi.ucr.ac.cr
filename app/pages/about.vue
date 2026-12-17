<script setup lang="ts">
const { data: page } = await useLocalizedPage('/about')
</script>

<template>
  <SitePage
    v-if="page"
    :page="page"
  />
</template>
