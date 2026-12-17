<script setup lang="ts">
const { data: page } = await useLocalizedPage('/services')
</script>

<template>
  <SitePage
    v-if="page"
    :page="page"
  />
</template>
