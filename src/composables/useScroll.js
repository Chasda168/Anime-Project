import { ref, onMounted, onUnmounted } from 'vue'

export function useScroll(threshold = 50) {
  const scrolled = ref(false)
  function handle() { scrolled.value = window.scrollY > threshold }
  onMounted(() => { window.addEventListener('scroll', handle, { passive: true }); handle() })
  onUnmounted(() => { window.removeEventListener('scroll', handle) })
  return { scrolled }
}