import { reactive } from 'vue'

const addToast = reactive({ show: false, msg: '' })
const toast = reactive({ show: false, msg: '', icon: 'bi bi-check-circle-fill', color: 'var(--green)' })

let addTimer = null
let toastTimer = null

export function useToast() {
  function showAddToast(msg) {
    addToast.msg = msg
    addToast.show = true
    clearTimeout(addTimer)
    addTimer = setTimeout(() => { addToast.show = false }, 3500)
  }

  function showToast(msg, icon, color) {
    toast.msg = msg
    toast.icon = icon || 'bi bi-check-circle-fill'
    toast.color = color || 'var(--green)'
    toast.show = true
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => { toast.show = false }, 3000)
  }

  return { addToast, toast, showAddToast, showToast }
}