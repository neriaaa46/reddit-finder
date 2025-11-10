<script setup lang="ts">
import type { IRedditPost } from '@/types/types.ts'

const props = defineProps<{
  post: IRedditPost
}>()

const emit = defineEmits<{
  (e: 'showMore', title: string, text: string) : void
}>()

</script>

<template>
  <article class="reddit-card">
    <img v-if="post.thumbnail || post.previewImage"
         :src="post.thumbnail ?? post.previewImage"
         alt="Post image"
         class="card-image"
         loading="lazy"
    />

    <h3 class="card-title">
      <a :href="post.url" target="_blank">{{ post.title }}</a>
    </h3>

    <p class="card-author">by {{ post.author }}</p>

    <section v-if="post.selftext" class="card-text">
      <p>
        {{ post.selftext.length > 300 ? post.selftext.slice(0, 300) + '...' : post.selftext }}
      </p>
      <p
        v-if="post.selftext.length > 300"
        class="show-more-text"
        @click="emit('showMore', post.title, post.selftext)"
      >
        <strong>Show More</strong>
      </p>
    </section>
  </article>
</template>

<style scoped>
.reddit-card {
  border: 1px solid var(--primary-dark);
  border-radius: 12px;
  padding: 16px;
  margin: 10px 0;
  background-color: var(--primary-light);
  box-shadow: 0 2px 4px var(--secondary-dark);
  display: flex;
  flex-direction: column;
  overflow-wrap: break-word;
}

.card-image {
  width: 100%;
  max-height: 200px;
  border-radius: 8px;
  margin-bottom: 12px;
}

.card-title {
  font-size: 1.2rem;
  font-weight: 600;
  margin: 0 0 6px 0;
}

.card-title a {
  color: var(--secondary-dark);
  text-decoration: none;
}

.card-title a:hover {
  text-decoration: underline;
}

.card-author {
  font-size: 0.9rem;
  color: var(--secondary-light);
  margin-bottom: 8px;
}

.card-text {
  font-size: 1rem;
  color: var(--primary-dark);
}

.show-more-text {
  cursor: pointer;
}

.show-more-text:hover {
  text-decoration: underline;
}
</style>
