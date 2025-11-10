<script setup lang="ts">
import AppNavBar from '@/components/AppNavBar.vue'
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <AppNavBar v-if="route.name !== 'NotFound'"/>
  <main>
    <RouterView />
  </main>
</template>

<style scoped></style>
