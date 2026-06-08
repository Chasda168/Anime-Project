<template>
  <div class="toast-container">
    <TransitionGroup name="toast">
      <div 
        v-for="toast in toasts" 
        :key="toast.id"
        class="toast-card"
        :class="'toast-' + toast.type"
      >
        <div class="toast-icon">
          <i :class="toast.icon"></i>
        </div>
        <div class="toast-body">
          <div class="toast-title" v-if="toast.title">{{ toast.title }}</div>
          <div class="toast-msg">{{ toast.message }}</div>
        </div>
        <button class="toast-close" @click="remove(toast.id)">
          <i class="bi bi-x-lg"></i>
        </button>
        <div class="toast-progress">
          <div class="toast-bar" :style="{ animationDuration: toast.duration + 'ms' }"></div>
        </div>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const toasts = ref([])
let uid = 0

const icons = {
  success: 'bi bi-check-circle-fill',
  error: 'bi bi-x-circle-fill',
  warning: 'bi bi-exclamation-triangle-fill',
  info: 'bi bi-info-circle-fill'
}

function add({ message, title = '', type = 'success', duration = 4000 }) {
  const id = ++uid
  toasts.value.push({ id, message, title, type, icon: icons[type], duration })
  setTimeout(() => remove(id), duration)
}

function remove(id) {
  toasts.value = toasts.value.filter(t => t.id !== id)
}

defineExpose({ add, remove, success, error, warning, info })

function success(message, title) { add({ message, title, type: 'success' }) }
function error(message, title) { add({ message, title, type: 'error' }) }
function warning(message, title) { add({ message, title, type: 'warning' }) }
function info(message, title) { add({ message, title, type: 'info' }) }
</script>

<style scoped>
.toast-container {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 99999;
  display: flex;
  flex-direction: column-reverse;
  gap: 10px;
  pointer-events: none;
}

.toast-card {
  pointer-events: auto;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  background: var(--bg, #1a1a1a);
  border: 1px solid var(--border, #2a2a2a);
  border-radius: 12px;
  padding: 14px 16px 18px;
  min-width: 320px;
  max-width: 400px;
  box-shadow: 0 16px 48px -8px rgba(0,0,0,.4);
  position: relative;
  overflow: hidden;
}

/* ── Icon ── */
.toast-icon {
  width: 32px; height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: .85rem;
  color: #fff;
  flex-shrink: 0;
}

.toast-success .toast-icon { background: linear-gradient(135deg, #10b981, #059669); }
.toast-error .toast-icon   { background: linear-gradient(135deg, #ef4444, #dc2626); }
.toast-warning .toast-icon { background: linear-gradient(135deg, #f59e0b, #d97706); }
.toast-info .toast-icon    { background: linear-gradient(135deg, #6366f1, #4f46e5); }

/* ── Body ── */
.toast-body { flex: 1; min-width: 0; }

.toast-title {
  font-size: .8rem;
  font-weight: 700;
  color: var(--text, #fff);
  margin-bottom: 2px;
}

.toast-msg {
  font-size: .76rem;
  color: var(--text3, #888);
  line-height: 1.5;
}

/* ── Close ── */
.toast-close {
  background: none;
  border: none;
  color: var(--text3, #888);
  cursor: pointer;
  padding: 2px;
  font-size: .65rem;
  transition: color .2s;
  flex-shrink: 0;
}

.toast-close:hover { color: var(--text, #fff); }

/* ── Progress Bar ── */
.toast-progress {
  position: absolute;
  bottom: 0; left: 0; right: 0;
  height: 3px;
  background: rgba(255,255,255,.05);
}

.toast-bar {
  height: 100%;
  animation: toastProgress linear forwards;
}

.toast-success .toast-bar { background: #10b981; }
.toast-error .toast-bar   { background: #ef4444; }
.toast-warning .toast-bar { background: #f59e0b; }
.toast-info .toast-bar    { background: #6366f1; }

@keyframes toastProgress {
  from { width: 100%; }
  to   { width: 0%; }
}

/* ── Transitions ── */
.toast-enter-active {
  transition: all .45s cubic-bezier(.4,0,.2,1);
}
.toast-leave-active {
  transition: all .35s cubic-bezier(.4,0,.2,1);
}
.toast-enter-from {
  opacity: 0;
  transform: translateX(40px) scale(.95);
}
.toast-leave-to {
  opacity: 0;
  transform: translateX(30px) scale(.95);
}
.toast-move {
  transition: transform .35s ease;
}

/* ── Mobile ── */
@media (max-width: 480px) {
  .toast-container { left: 12px; right: 12px; bottom: 12px; }
  .toast-card { min-width: unset; max-width: unset; }
}
</style>