<template>
  <button class="btt" :class="{ vis: scrolled }" @click="goTop">
    <i class="bi bi-chevron-up"></i>
  </button>
</template>

<script setup>
import { useScroll } from '@/composables/useScroll'
const { scrolled } = useScroll()

function goTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<style scoped>
.btt {
  position: fixed; bottom: 28px; left: 28px;
  width: 42px; height: 42px; border-radius: 10px;
  background: var(--bg); border: 1px solid var(--border);
  color: var(--text2); display: flex; align-items: center;
  justify-content: center; cursor: pointer; z-index: 999;
  font-size: .95rem; opacity: 0; visibility: hidden;
  transform: translateY(10px); transition: all .3s;
  box-shadow: var(--sh-md);
}
.btt.vis { opacity: 1; visibility: visible; transform: translateY(0); }
.btt:hover { border-color: var(--indigo); color: var(--indigo); }
</style>