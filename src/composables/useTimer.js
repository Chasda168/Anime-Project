import { reactive, onMounted, onUnmounted } from 'vue'

export function useTimer(hours = 8, minutes = 45, seconds = 30) {
  const timer = reactive({
    h: String(hours).padStart(2, '0'),
    m: String(minutes).padStart(2, '0'),
    s: String(seconds).padStart(2, '0')
  })
  let interval = null
  function start() {
    let total = hours * 3600 + minutes * 60 + seconds
    interval = setInterval(() => {
      if (total <= 0) { clearInterval(interval); return }
      total--
      timer.h = String(Math.floor(total / 3600)).padStart(2, '0')
      timer.m = String(Math.floor((total % 3600) / 60)).padStart(2, '0')
      timer.s = String(total % 60).padStart(2, '0')
    }, 1000)
  }
  onMounted(start)
  onUnmounted(() => { if (interval) clearInterval(interval) })
  return { timer }
}