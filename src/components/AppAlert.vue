<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  type: {
    type: String,
    default: 'info',
  },
})

const icons = {
  info: 'pi-info-circle',
  success: 'pi-check-circle',
  warning: 'pi-exclamation-triangle',
  error: 'pi-times-circle',
}

const icon = computed<string>(() => icons[props.type])
</script>

<template>
  <div :class="[type]" class="alert">
    <span class="icon pi" :class="[icon]"></span>
    <div class="message">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.alert {
  display: flex;
  align-items: center;
  gap: 10px;
  border-radius: 10px;
  padding: 12px 16px;
  font-size: 15px;
  font-weight: 500;
  background-color: #f5f5f5;
  color: #333;
}

.alert .icon {
  display: flex;
  align-items: center;
  font-size: 1.2rem;
}
.alert.info {
  background-color: var(--bg-blue);
  color: var(--color-blue);
  box-shadow: 0 0 3px var(--bg-blue);
}

.alert.success {
  background-color: var(--bg-green);
  color: var(--color-green);
  box-shadow: 0 0 3px var(--bg-green);
}

.alert.warning {
  background-color: var(--bg-yellow);
  color: var(--color-yellow);
  box-shadow: 0 0 3px var(--bg-yellow);
}

.alert.error {
  background-color: var(--bg-red);
  color: var(--color-red);
  box-shadow: 0 0 3px var(--bg-red);
}
</style>
