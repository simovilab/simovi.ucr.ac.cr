<script setup lang="ts">
const { data: page } = await useLocalizedPage('/teaching')
</script>

<template>
  <SitePage
    v-if="page"
    :page="page"
  />
</template>
