<script setup lang="ts">
import { ref } from 'vue'
import type { IRedditPost } from '@/types/types.ts'
import RedditCard from './RedditCard.vue'
import AppModal from '@/components/AppModal.vue'

const props = defineProps<{
  posts: IRedditPost[],
  isLoading: boolean
}>()

const showModal = ref<boolean>(false)
const modalTitle = ref<string>('')
const modalText = ref<string>('')

function handleShowModal(title: string, text: string): void {
  modalTitle.value = title
  modalText.value = text
  showModal.value = true
}
</script>

<template>
  <RedditCard
    v-for="post in posts"
    :key="post.id"
    :post="post"
    @showMore="handleShowModal"
  />

  <AppModal v-model:show="showModal">
    <template #header>
      <h2>{{ modalTitle }}</h2>
    </template>

    <template #main>
      <p>{{ modalText }}</p>
    </template>
  </AppModal>
</template>

<style scoped>

</style>
