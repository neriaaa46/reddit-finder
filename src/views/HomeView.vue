<script setup lang="ts">
import { ref } from 'vue'
import SearchForm from '@/components/SearchForm.vue'
import RedditPosts from '@/components/RedditPosts.vue'
import AppAlert from '@/components/AppAlert.vue'
import type { IRedditPost } from '@/types/types.ts'
import { fetchRedditPosts } from '@/services/redditService.ts'
import { useInfiniteScroll } from '@/composables/useInfiniteScroll.ts'

const postsList = ref<IRedditPost[]>([])
const isLoading = ref<boolean>(false)
const search = ref<string>('')
const sort = ref<string>('')
const nextPostsId = ref<string | null>('')
const errorMessage = ref<string>('')

useInfiniteScroll(() => getRedditPosts(search.value, sort.value, nextPostsId.value))

async function getRedditPosts(search, sort, nextAfter: string | null = ''): Promise<void> {
  if (isLoading.value || nextAfter === null) return
  if(nextAfter === '') postsList.value = []

  try {
    isLoading.value = true
    const { posts, after } = await fetchRedditPosts(search, sort, nextAfter)

    if(nextAfter) {
      postsList.value = [...postsList.value, ...posts]

    } else {
      postsList.value = posts
    }

    nextPostsId.value = after

  } catch(e){
    console.log(e)
    errorMessage.value = 'Failed to load Reddit posts. Please try again.'

  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <SearchForm @submit="getRedditPosts" v-model:search="search" v-model:sort="sort" :isLoading="isLoading" />

  <section class="container-alert" v-if="errorMessage">
    <AppAlert type="error">{{ errorMessage }}</AppAlert>
  </section>

  <section class="container-alert" v-else-if="!isLoading && postsList.length === 0">
    <AppAlert type="info">
      {{ nextPostsId === ""
      ? "Start by searching for a topic to see Reddit posts here."
      : "No posts found for this query. Try a different topic." }}
    </AppAlert>
  </section>

  <section v-else class="reddit-posts">
    <RedditPosts :posts=postsList :isLoading="isLoading" />
  </section>

  <section class="loader" v-if="isLoading">
    <span class="pi pi-spin pi-spinner" style="font-size: 1.8rem"></span>
  </section>
</template>

<style scoped>
.container-alert {
  display: flex;
  justify-content: center;
  padding: 1rem;
}
.reddit-posts {
  display: grid;
  gap: 16px;
  padding: 1rem 2rem;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
}
.loader {
  padding: 2rem 1rem;
  display: flex;
  justify-content: center;
}

@media (min-width: 500px) {
  .reddit-posts {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  }
}

@media (min-width: 1200px) {
  .reddit-posts {
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  }
}

@media (min-width: 1600px) {
  .reddit-posts {
    grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  }
}
</style>
