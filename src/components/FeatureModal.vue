<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div class="fm-overlay" v-if="feature" @click.self="$emit('close')">
        <Transition name="modal-scale">
          <div class="fm-card" v-if="feature">
            
            <button class="fm-close" @click="$emit('close')">
              <i class="bi bi-x-lg"></i>
            </button>

            <div class="fm-header">
              <div class="fm-icon" :style="{ background: feature.bgLight, color: feature.color }">
                <i :class="feature.icon"></i>
              </div>
              <h2 class="fm-title">{{ feature.title }}</h2>
              <p class="fm-subtitle">{{ feature.desc }}</p>
            </div>

            <div class="fm-divider"></div>

            <div class="fm-body">
              <p class="fm-details">{{ feature.details }}</p>
            </div>

            <button class="fm-btn" :style="{ background: feature.color }" @click="$emit('close')">
              Got it
            </button>

          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
defineProps({
  feature: { type: Object, default: null }
})

defineEmits(['close'])
</script>

<style scoped>
.fm-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.fm-card {
  position: relative;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 40px;
  max-width: 480px;
  width: 100%;
  box-shadow: 0 24px 60px -12px rgba(0,0,0,.5);
}

.fm-close {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--bg);
  color: var(--text3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: .8rem;
  cursor: pointer;
  transition: all .2s;
}

.fm-close:hover {
  border-color: #ef4444;
  color: #ef4444;
}

.fm-header {
  text-align: center;
  margin-bottom: 24px;
}

.fm-icon {
  width: 64px;
  height: 64px;
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.6rem;
  margin: 0 auto 16px;
}

.fm-title {
  font-size: 1.3rem;
  font-weight: 800;
  color: var(--text);
  margin-bottom: 6px;
}

.fm-subtitle {
  font-size: .85rem;
  color: var(--text3);
}

.fm-divider {
  height: 1px;
  background: var(--border);
  margin-bottom: 24px;
}

.fm-body {
  margin-bottom: 28px;
}

.fm-details {
  font-size: .88rem;
  color: var(--text2);
  line-height: 1.8;
  text-align: center;
}

.fm-btn {
  display: block;
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  color: #fff;
  border: none;
  font-size: .82rem;
  font-weight: 700;
  cursor: pointer;
  transition: all .3s;
  font-family: inherit;
  text-transform: uppercase;
  letter-spacing: .04em;
}

.fm-btn:hover {
  opacity: .9;
  transform: translateY(-1px);
}

.modal-fade-enter-active, .modal-fade-leave-active { transition: opacity .3s ease; }
.modal-fade-enter-from, .modal-fade-leave-to { opacity: 0; }

.modal-scale-enter-active { transition: all .35s ease; }
.modal-scale-leave-active { transition: all .25s ease; }
.modal-scale-enter-from { opacity: 0; transform: scale(.92) translateY(10px); }
.modal-scale-leave-to { opacity: 0; transform: scale(.95); }

@media (max-width: 480px) {
  .fm-card { padding: 28px 20px; }
  .fm-details { text-align: left; }
}
</style>