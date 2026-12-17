<script setup lang="ts">
const { data: page } = await useLocalizedPage('/partners')
</script>

<template>
  <SitePage
    v-if="page"
    :page="page"
  />
</template>
