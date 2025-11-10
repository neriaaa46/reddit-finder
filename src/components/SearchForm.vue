<script setup lang="ts">
import { computed } from 'vue'
import type { IOption } from"../types/types.ts"
import TextInput from '@/components/TextInput.vue'
import DropdownSelect from '@/components/DropdownSelect.vue'
import AppButton from '@/components/AppButton.vue'

const emit = defineEmits<{
  (e: 'submit', search: string, sort: string) : void
}>()

const props = defineProps<{
  isLoading: boolean
}>()

const search = defineModel('search')
const sort = defineModel('sort')

const redditSortOptions: IOption[] = [
  { text: 'Relevance', value: 'relevance' },
  { text: 'Newest', value: 'new' },
  { text: 'Top', value: 'top' },
]

const disabledButton = computed<boolean>(() => {
  return !search.value || !sort.value || props.isLoading
})

function submit() {
  emit('submit', search.value, sort.value)
}
</script>

<template>
  <form @submit.prevent class="search-form">
    <TextInput v-model.trim="search" placeholder="Search Reddit..." />
    <DropdownSelect v-model="sort" :options="redditSortOptions" placeholder="Sort by type..." />
    <AppButton :disabled="disabledButton" @click="submit">Search</AppButton>
  </form>
</template>

<style scoped>
.search-form {
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 2rem;
  gap: 10px;
}
@media (max-width: 800px) {
  .search-form {
    flex-direction: column;
    align-items: center;
  }
}
</style>
