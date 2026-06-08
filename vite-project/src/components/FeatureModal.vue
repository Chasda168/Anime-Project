<template>
  <div class="feat-ov" :class="{ open: feature }" @click.self="$emit('close')">
    <div class="feat-box" v-if="feature">
      <button class="feat-x" @click="$emit('close')">
        <i class="bi bi-x-lg"></i>
      </button>
      <div class="feat-modal-ico" :class="feature.cls">
        <i :class="feature.icon"></i>
      </div>
      <h2 class="feat-modal-title">{{ feature.detail.heading }}</h2>
      <p v-for="(para, i) in feature.detail.paragraphs" :key="i" class="feat-modal-para">
        {{ para }}
      </p>
      <ul class="feat-modal-list">
        <li v-for="(point, i) in feature.detail.bulletPoints" :key="i">
          <i class="bi bi-check-circle-fill"></i> {{ point }}
        </li>
      </ul>

      <!-- Action buttons based on feature type -->
      <div class="feat-modal-actions">
        <button
          v-if="feature.title === 'Worldwide Shipping'"
          class="hb-p"
          @click="goToPage('/shipping')"
        >
          <i class="bi bi-truck"></i> View Shipping Details
        </button>
        <button
          v-if="feature.title === 'Easy Returns'"
          class="hb-p"
          @click="goToPage('/returns')"
        >
          <i class="bi bi-arrow-counterclockwise"></i> View Return Policy
        </button>
        <button
          v-if="feature.title === '100% Authentic'"
          class="hb-p"
          @click="goToPage('/help')"
        >
          <i class="bi bi-patch-check-fill"></i> Verification Help
        </button>
        <button
          v-if="feature.title === 'Safe Packaging'"
          class="hb-p"
          @click="goToPage('/help')"
        >
          <i class="bi bi-box-seam-fill"></i> Packaging FAQ
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  feature: { type: Object, default: null }
})

const emit = defineEmits(['close'])
const router = useRouter()

function goToPage(path) {
  emit('close')
  router.push(path)
}
</script>

<style scoped>
.feat-ov {
  position: fixed; inset: 0; z-index: 9996;
  background: rgba(0,0,0,.45); backdrop-filter: blur(8px);
  display: flex; align-items: center; justify-content: center;
  padding: 20px; opacity: 0; visibility: hidden; transition: all .35s;
}
.feat-ov.open { opacity: 1; visibility: visible; }
.feat-box {
  background: var(--bg); border: 1px solid var(--border);
  border-radius: 20px; max-width: 520px; width: 100%;
  padding: 40px; position: relative;
  box-shadow: var(--sh-xl);
  transform: scale(.92) translateY(20px);
  transition: transform .4s cubic-bezier(.4,0,.2,1);
  max-height: 90vh; overflow-y: auto;
}
.feat-ov.open .feat-box { transform: scale(1) translateY(0); }
.feat-x {
  position: absolute; top: 14px; right: 14px;
  width: 36px; height: 36px; border-radius: 10px;
  border: 1px solid var(--border); background: var(--bg);
  color: var(--text3); cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  font-size: .9rem; transition: all .25s; z-index: 2;
}
.feat-x:hover { border-color: var(--red); color: var(--red); background: var(--red-ll); }
.feat-modal-ico {
  width: 64px; height: 64px; border-radius: 16px;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.6rem; margin-bottom: 20px;
}
.feat-modal-ico.i1 { background: var(--indigo-ll); color: var(--indigo); }
.feat-modal-ico.i2 { background: var(--purple-ll); color: var(--purple); }
.feat-modal-ico.i3 { background: var(--cyan-ll); color: var(--cyan); }
.feat-modal-ico.i4 { background: var(--green-ll); color: var(--green); }
.feat-modal-title {
  font-size: 1.3rem; font-weight: 800;
  text-transform: uppercase; letter-spacing: -.02em; margin-bottom: 16px;
}
.feat-modal-para {
  font-size: .9rem; color: var(--text2);
  line-height: 1.75; margin-bottom: 12px;
}
.feat-modal-list {
  list-style: none; padding: 0; margin: 20px 0;
  display: flex; flex-direction: column; gap: 10px;
}
.feat-modal-list li {
  display: flex; align-items: center; gap: 10px;
  font-size: .88rem; color: var(--text2);
}
.feat-modal-list li i { color: var(--green); font-size: .85rem; flex-shrink: 0; }
.feat-modal-actions { margin-top: 24px; display: flex; gap: 10px; flex-wrap: wrap; }
</style>