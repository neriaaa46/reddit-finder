<script setup lang="ts">
import AppButton from '@/components/AppButton.vue'

const show = defineModel('show')
</script>

<template>
  <teleport to="body">
    <transition name="fade">
      <article v-if="show" class="modal-backdrop">
        <section class="modal-content">
          <header class="modal-header">
            <slot name="header" />
          </header>

          <main class="modal-body">
            <slot name="main"/>
          </main>

          <footer class="modal-footer">
            <AppButton @click="show=false">Close</AppButton>
          </footer>
        </section>
      </article>
    </transition>
  </teleport>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(83, 83, 83, 0.7);
  z-index: 100;
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-content {
  background: var(--primary-light);
  border-radius: 8px;
  padding: 1rem;
  width: min(90%, 800px);
  box-shadow: 0 3px 5px 5px rgba(0,0,0,0.2);
}

.modal-body {
  color: var(--secondary-light);
  font-size: 0.8rem;
  max-height: 80vh;
  padding: 1rem;
  overflow-y: auto;
  overflow-wrap: break-word;
}

.modal-header {
  color: var(--secondary-dark);
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  padding: 1rem 0;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
