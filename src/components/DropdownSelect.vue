<script setup lang="ts">
import type { IOption } from '../types/types.ts'

const props = defineProps<{
  options: IOption[],
  placeholder?: string,
}>()

const modelValue = defineModel<string>()

</script>

<template>
  <select v-model="modelValue" class="dropdown-select">
    <option value="" disabled>{{placeholder}}</option>
    <option
      v-for="option in options"
      :key="option.value"
      :value="option.value"
    >
      {{ option.text }}
    </option>
  </select>
</template>

<style scoped>
.dropdown-select {
  min-width: 260px;
  padding: 10px 16px;
  border-radius: 12px;
  border: 1px solid var(--primary-dark);
  font-size: 1rem;
  outline: none;
  transition: all 0.3s ease;
  background-color: var(--primary-light);
}

.dropdown-select:focus {
  border-color: var(--secondary-dark);
  box-shadow: 0 0 5px var(--secondary-light);
}
</style>
