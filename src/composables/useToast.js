import { reactive, ref } from 'vue'

const addToast = reactive({
  show: false,
  type: 'success',
  msg: '',
  title: '',
  action: null // ✅ Controls if "View Cart" button appears
})

let timeout = null
const timerKey = ref(0)

export function useToast() {
  function showToast({ type = 'success', msg = '', title = '', duration = 3000, action = null }) {
    if (timeout) clearTimeout(timeout)

    addToast.type = type
    addToast.msg = msg
    addToast.title = title
    addToast.action = action
    addToast.show = true

    timerKey.value++

    timeout = setTimeout(() => {
      addToast.show = false
    }, duration)
  }

  function hideToast() {
    if (timeout) clearTimeout(timeout)
    addToast.show = false
  }

  return {
    addToast,
    timerKey,
    showToast,
    hideToast
  }
}