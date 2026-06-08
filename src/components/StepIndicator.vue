<template>
  <div class="step-bar">
    <div class="step-progress" :style="{ width: progress + '%' }"></div>
    <div
      v-for="s in totalSteps"
      :key="s"
      class="step-item"
      :class="{ active: step >= s, current: step === s }"
      @click="step > s ? $emit('go-to-step', s) : null"
    >
      <div class="step-circle">
        <i v-if="step > s" class="bi bi-check-lg"></i>
        <span v-else>{{ s }}</span>
      </div>
      <span class="step-label">{{ stepLabel(s) }}</span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  step: { type: Number, required: true },
  totalSteps: { type: Number, default: 3 },
  progress: { type: Number, default: 0 }
})
defineEmits(['go-to-step'])

function stepLabel(s) {
  return { 1: 'Shipping', 2: 'Payment', 3: 'Review' }[s] || ''
}
</script>

<style scoped>
.step-bar { display: flex; align-items: center; justify-content: center; gap: 0; position: relative; padding: 0 20px; margin-bottom: 36px; }
.step-progress {
  position: absolute; top: 18px; left: calc(16.66% + 20px); right: calc(16.66% + 20px);
  height: 2px; background: var(--indigo); transition: width .5s cubic-bezier(.2,.8,.2,1); z-index: 0;
}
.step-item {
  flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8px; z-index: 1; cursor: default;
}
.step-item.active { cursor: pointer; }
.step-circle {
  width: 36px; height: 36px; border-radius: 50%; border: 2px solid var(--border);
  background: var(--bg); display: flex; align-items: center; justify-content: center;
  font-size: .78rem; font-weight: 700; color: var(--text3); transition: all .35s;
}
.step-item.active .step-circle {
  border-color: var(--indigo); color: #fff; background: var(--indigo);
  box-shadow: 0 4px 16px rgba(99,102,241,.35);
}
.step-item.current .step-circle {
  box-shadow: 0 0 0 4px rgba(99,102,241,.15), 0 4px 16px rgba(99,102,241,.35);
}
.step-label {
  font-size: .68rem; font-weight: 600; text-transform: uppercase; letter-spacing: .06em;
  color: var(--text3); transition: color .35s;
}
.step-item.active .step-label { color: var(--indigo); }

@media (max-width: 480px) {
  .step-label { font-size: .58rem; letter-spacing: .03em; }
  .step-circle { width: 30px; height: 30px; font-size: .7rem; }
  .step-progress { top: 15px; }
}
</style>