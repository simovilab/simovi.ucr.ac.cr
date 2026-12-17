<script setup lang="ts">
const { data: page } = await useLocalizedPage('/contact')
</script>

<template>
  <SitePage
    v-if="page"
    :page="page"
  />
</template>
