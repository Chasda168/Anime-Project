<template>
  <Teleport to="body">
    <Transition name="toast-slide">
      <div v-if="addToast.show" class="at-card" :class="addToast.type || 'info'">
        
        <button class="at-close" @click="hideToast">
          <i class="bi bi-x"></i>
        </button>

        <div class="at-content">
          <div class="at-top">
            <div class="at-icon">
              <i :class="toastConfig.icon"></i>
            </div>
            <div class="at-text">
              <div class="at-title">{{ toastConfig.title }}</div>
              <div class="at-msg">{{ addToast.msg }}</div>
            </div>
          </div>

          <!-- ✅ FIX: Only shows if action is strictly 'cart' -->
          <div class="at-bottom" v-if="addToast.action === 'cart'">
            <button class="at-action" @click="goToCart">
              <i class="bi bi-bag-fill"></i> View Cart
            </button>
          </div>
        </div>

        <div class="at-progress-bar" :key="timerKey" :class="addToast.type" />
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from '@/composables/useToast'

const { addToast, timerKey, hideToast } = useToast()
const router = useRouter()

const toastConfig = computed(() => {
  const map = {
    success: { icon: 'bi bi-check-circle-fill', title: addToast.title || 'Success' },
    error:   { icon: 'bi bi-x-circle-fill', title: addToast.title || 'Error' },
    warning: { icon: 'bi bi-exclamation-triangle-fill', title: addToast.title || 'Warning' },
    info:    { icon: 'bi bi-heart-fill', title: addToast.title || 'Wishlist' }
  }
  return map[addToast.type] || map.info
})

function goToCart() {
  hideToast()
  router.push('/cart')
}
</script>

<style scoped>
.at-card {
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 999999;
  width: 360px;
  border-radius: 16px;
  background: var(--bg, #1a1a1a);
  border: 1px solid var(--border, #2a2a2a);
  box-shadow: 0 20px 50px -12px rgba(0,0,0,.6);
  backdrop-filter: blur(20px);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.at-content { padding: 16px 20px; display: flex; flex-direction: column; gap: 12px; }
.at-top { display: flex; align-items: flex-start; gap: 14px; }
.at-icon { width: 42px; height: 42px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; color: #fff; flex-shrink: 0; }
.at-card.success .at-icon { background: linear-gradient(135deg, #10b981, #059669); box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3); }
.at-card.error .at-icon { background: linear-gradient(135deg, #ef4444, #dc2626); box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3); }
.at-card.warning .at-icon { background: linear-gradient(135deg, #f59e0b, #d97706); box-shadow: 0 4px 12px rgba(245, 158, 11, 0.3); }
.at-card.info .at-icon { background: linear-gradient(135deg, #ec4899, #db2777); box-shadow: 0 4px 12px rgba(236, 72, 153, 0.3); }
.at-text { flex: 1; min-width: 0; }
.at-title { font-size: .8rem; font-weight: 800; text-transform: uppercase; letter-spacing: .04em; color: var(--text, #fff); margin-bottom: 2px; }
.at-msg { font-size: .82rem; font-weight: 600; color: var(--text3, #888); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; display: block; }
.at-bottom { display: flex; justify-content: flex-end; }
.at-action { padding: 8px 16px; border-radius: 8px; background: rgba(99, 102, 241, 0.15); color: var(--indigo, #6366f1); border: none; font-size: .75rem; font-weight: 700; cursor: pointer; transition: all .2s; font-family: inherit; display: flex; align-items: center; gap: 6px; }
.at-action:hover { background: var(--indigo, #6366f1); color: #fff; }
.at-close { position: absolute; top: 12px; right: 12px; width: 24px; height: 24px; border-radius: 6px; background: none; border: none; color: var(--text3, #888); cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: .7rem; transition: all .2s; }
.at-close:hover { color: var(--text, #fff); background: rgba(255,255,255,.1); }
.at-progress-bar { height: 4px; width: 100%; transform-origin: left; animation: shrinkBar 3s linear forwards; }
.at-card.success .at-progress-bar { background: var(--indigo, #6366f1); }
.at-card.error .at-progress-bar { background: #ef4444; }
.at-card.warning .at-progress-bar { background: #f59e0b; }
.at-card.info .at-progress-bar { background: #ec4899; }
@keyframes shrinkBar { from { width: 100%; } to { width: 0%; } }
.toast-slide-enter-active { transition: all .4s cubic-bezier(.4,0,.2,1); }
.toast-slide-leave-active { transition: all .3s cubic-bezier(.4,0,.2,1); }
.toast-slide-enter-from { opacity: 0; transform: translateX(100px) scale(.95); }
.toast-slide-leave-to { opacity: 0; transform: translateX(100px) scale(.95); }
@media (max-width: 600px) {
  .at-card { left: 16px; right: 16px; width: auto; top: 16px; }
  .toast-slide-enter-from { transform: translateY(-30px) scale(.95); }
  .toast-slide-leave-to { transform: translateY(-30px) scale(.95); }
}
</style>