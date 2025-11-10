<script setup lang="ts">
const props = defineProps<{
  loading?: boolean,
  disabled?: boolean,
}>()

</script>

<template>
  <button class="app-button" :disabled="disabled">
    <span v-if="loading" class="pi pi-spin pi-spinner" style="font-size: 1.2rem"></span>
    <slot v-else></slot>
  </button>
</template>

<style scoped>
.app-button {
  min-width: 80px;
  padding: 10px 20px;
  border-radius: 12px;
  border: none;
  background-color: var(--primary-dark);
  color: var(--primary-light);
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 3px 5px var(--secondary-dark);
}

.app-button:hover {
  background-color: var(--secondary-light);
  color: var(--secondary-dark);
}

.app-button:active {
  transform: scale(0.95);
}

.app-button:disabled {
  background-color: var(--primary-light);
  color: var(--secondary-light);
  opacity: 0.8;
  transform: none;
}
</style>
