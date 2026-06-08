<template>
  
  <Teleport to="body">
    <Transition name="bar">
      <div v-if="addToast.show" class="add-toast" :class="addToast.type">
        <div class="at-icon">
          <i :class="toastConfig.icon"></i>
        </div>
        <div class="at-body" v-if="addToast.title">
          <span class="at-title">{{ addToast.title }}</span>
          <span class="at-msg">{{ addToast.msg }}</span>
        </div>
        <span v-else class="at-msg">{{ addToast.msg }}</span>
        
        <button v-if="addToast.type === 'success'" class="at-view" @click="goToCart">
          View Cart <i class="bi bi-arrow-right"></i>
        </button>
        
        <button class="at-close" @click="addToast.show = false">
          <i class="bi bi-x"></i>
        </button>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from '@/composables/useToast'

const { addToast } = useToast()
const router = useRouter()

const toastConfig = computed(() => {
  const map = {
    success: { icon: 'bi bi-check-circle-fill' },
    error:   { icon: 'bi bi-x-circle-fill' },
    warning: { icon: 'bi bi-exclamation-triangle-fill' },
    info:    { icon: 'bi bi-info-circle-fill' }
  }
  return map[addToast.type] || map.success
})

function goToCart() {
  addToast.show = false
  router.push('/cart')
}
</script>

<style scoped>
.add-toast {
  position: fixed;
  bottom: 100px;
  left: 50%;
  transform: translateX(-50%) translateY(120%);
  z-index: 999999; /* Extra 9 to guarantee top layer */
  padding: 14px 28px;
  border: none;
  border-radius: 14px;
  color: #fff;
  font-size: .85rem;
  display: flex;
  align-items: center;
  gap: 14px;
  box-shadow: 0 12px 48px rgba(0,0,0,.3);
  white-space: nowrap;
  backdrop-filter: blur(12px);
}

.add-toast.success { background: linear-gradient(135deg, rgba(16,185,129,.95), rgba(5,150,105,.95)); border: 1px solid rgba(255,255,255,.15); }
.add-toast.error { background: linear-gradient(135deg, rgba(239,68,68,.95), rgba(220,38,38,.95)); border: 1px solid rgba(255,255,255,.15); }
.add-toast.warning { background: linear-gradient(135deg, rgba(245,158,11,.95), rgba(217,119,6,.95)); border: 1px solid rgba(255,255,255,.15); }
.add-toast.info { background: linear-gradient(135deg, rgba(99,102,241,.95), rgba(79,70,229,.95)); border: 1px solid rgba(255,255,255,.15); }

.at-icon {
  width: 36px; height: 36px;
  border-radius: 50%;
  background: rgba(255,255,255,.2);
  display: flex; align-items: center; justify-content: center;
  color: #fff; font-size: 1rem; flex-shrink: 0;
}

.at-body { display: flex; flex-direction: column; gap: 2px; }
.at-title { font-size: .72rem; font-weight: 800; text-transform: uppercase; letter-spacing: .06em; opacity: .85; }
.add-toast {
  /* ... keep existing styles ... */
  gap: 20px; /* Changed from 14px to fix the wide X distance */
}
.at-msg { font-weight: 600; }

.at-view {
  padding: 8px 18px; border-radius: 8px;
  background: rgba(255,255,255,.2); color: #fff;
  font-size: .72rem; font-weight: 700; text-transform: uppercase;
  letter-spacing: .03em; cursor: pointer;
  border: 1px solid rgba(255,255,255,.15);
  font-family: inherit; transition: all .25s; margin-left: 4px;
}
.at-view:hover { background: rgba(255,255,255,.3); }

.at-close {
  position: absolute; right: 14px; top: 50%;
  transform: translateY(-50%);
  background: rgba(255,255,255,.15); border: none;
  color: rgba(255,255,255,.8); cursor: pointer;
  font-size: .85rem; padding: 6px; border-radius: 6px; transition: all .2s;
}
.at-close:hover { background: rgba(255,255,255,.25); color: #fff; }

.bar-enter-active { transition: all .5s cubic-bezier(.4,0,.2,1); }
.bar-leave-active { transition: all .4s cubic-bezier(.4,0,.2,1); }
.bar-enter-from { opacity: 0; transform: translateX(-50%) translateY(40px) scale(.9); }
.bar-leave-to { opacity: 0; transform: translateX(-50%) translateY(20px) scale(.95); }

@media (max-width: 600px) {
  .add-toast { left: 16px; right: 16px; transform: translateX(0) translateY(120%); white-space: normal; }
  .bar-enter-from { transform: translateX(0) translateY(40px) scale(.9); }
  .bar-leave-to { transform: translateX(0) translateY(20px) scale(.95); }
  .at-view { display: none; }
}
</style>