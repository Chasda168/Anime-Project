<template>
  <div class="add-toast" :class="{ show: addToast.show }">
    <div class="at-icon"><i class="bi bi-check-circle-fill"></i></div>
    <span>{{ addToast.msg }}</span>
    <button class="at-view" @click="goToCart">
      View Cart <i class="bi bi-arrow-right"></i>
    </button>
    <button class="at-close" @click="addToast.show = false">
      <i class="bi bi-x"></i>
    </button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useToast } from '@/composables/useToast'

const { addToast } = useToast()
const router = useRouter()

function goToCart() {
  addToast.show = false
  router.push('/cart')
}
</script>

<style scoped>
.add-toast {
  position: fixed; bottom: 28px; left: 50%;
  transform: translateX(-50%) translateY(120%);
  z-index: 99998; padding: 14px 28px;
  background: var(--text); border: none; border-radius: 12px;
  color: #fff; font-size: .85rem;
  display: flex; align-items: center; gap: 10px;
  box-shadow: 0 10px 40px rgba(0,0,0,.25);
  transition: all .5s cubic-bezier(.4,0,.2,1);
  white-space: nowrap;
}
.add-toast.show { transform: translateX(-50%) translateY(0); }
.at-icon {
  width: 32px; height: 32px; border-radius: 50%;
  background: rgba(34,197,94,.3);
  display: flex; align-items: center; justify-content: center;
  color: #fff; font-size: .85rem; flex-shrink: 0;
}
.at-view {
  padding: 8px 18px; border-radius: 6px;
  background: rgba(255,255,255,.15); color: #fff;
  font-size: .72rem; font-weight: 600; text-transform: uppercase;
  letter-spacing: .03em; cursor: pointer; border: none;
  font-family: inherit; transition: background .2s;
}
.at-view:hover { background: rgba(255,255,255,.25); }
.at-close {
  position: absolute; right: 12px; top: 50%;
  transform: translateY(-50%); background: none; border: none;
  color: rgba(255,255,255,.6); cursor: pointer;
  font-size: 1.1rem; padding: 4px;
}
.at-close:hover { color: #fff; }
</style>