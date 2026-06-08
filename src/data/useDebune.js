import { ref, watch } from 'vue'

export function useDebounce(source, delay = 250) {
  const debounced = ref(source.value)
  
  watch(source, (newVal) => {
    debounced.value = newVal
  }, { immediate: true })

  let timeout = null
  watch(source, (newVal) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => {
      debounced.value = newVal
    }, delay)
  })

  return debounced
}