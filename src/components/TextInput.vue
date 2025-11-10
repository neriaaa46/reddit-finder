<script setup lang="ts">
const modelValue = defineModel<string>()
const props = defineProps<{
 placeholder?: string
}>()
</script>


<template>
  <input
    class="text-input"
    type="text"
    v-model="modelValue"
    :placeholder="placeholder"
  />
</template>


<style scoped>
.text-input {
  min-width: 260px;
  padding: 10px 16px;
  border-radius: 12px;
  border: 1px solid var(--primary-dark);
  font-size: 1rem;
  outline: none;
  transition: all 0.3s ease;
  color: var(--primary-dark);
}

.text-input:focus {
  border-color: var(--secondary-dark);
  box-shadow: 0 0 5px var(--secondary-light);
}
</style>
