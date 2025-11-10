<script setup lang="ts">
</script>

<template>
  <nav class="navbar">
    <img class="logo" src="/logo.png"  alt="Logo" />
    <h1 class="title">Reddit Finder</h1>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 16px;
  background-color: inherit;
  box-shadow: 0 2px 5px var(--primary-dark);
}

.logo {
  width: 40px;
  height: 40px;
}

.title {
  font-size: 1.6rem;
  font-weight: bold;
  color: var(--primary-light);
  margin: 0;
}
</style>
