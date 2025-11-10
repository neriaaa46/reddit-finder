import { onMounted, onUnmounted } from 'vue'

export function useInfiniteScroll(
  callback: () => void | Promise<void>,
  offset = 200
) {

  const handleScroll = async () => {
    const { scrollTop, scrollHeight, clientHeight } = document.documentElement

    if (scrollTop + clientHeight >= scrollHeight - offset) {
      await callback()
    }
  }

  onMounted(() => {
    window.addEventListener('scroll', handleScroll)
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
  })
}

