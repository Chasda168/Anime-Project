import { onMounted, onUnmounted } from 'vue'

export function useReveal() {
  let observer = null
  function init() {
    observer = new IntersectionObserver(
      entries => { entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('vis') }) },
      { threshold: 0.05, rootMargin: '0px 0px -15px 0px' }
    )
    document.querySelectorAll('.reveal:not(.vis)').forEach(el => observer.observe(el))
  }
  function refresh() { if (observer) observer.disconnect(); init() }
  onMounted(() => setTimeout(init, 200))
  onUnmounted(() => { if (observer) observer.disconnect() })
  return { init, refresh }
}