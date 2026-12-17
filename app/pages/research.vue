<script setup lang="ts">
const { data: page } = await useLocalizedPage('/research')
</script>

<template>
  <SitePage
    v-if="page"
    :page="page"
  />
</template>
