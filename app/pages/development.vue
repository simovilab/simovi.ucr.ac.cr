<script setup lang="ts">
const { data: page } = await useLocalizedPage('/development')
</script>

<template>
  <SitePage
    v-if="page"
    :page="page"
  />
</template>
