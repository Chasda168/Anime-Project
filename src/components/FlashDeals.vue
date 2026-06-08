<template>
  <section class="sec flash-sec">
    <div class="container-main">
      <div class="sec-head reveal">
        <div class="flash-head" style="display:flex;align-items:center;gap:24px;flex-wrap:wrap;">
          <div class="sec-title" style="margin-bottom:0;">
            <i class="bi bi-lightning-charge-fill" style="color:var(--red);"></i> Flash Deals
          </div>
          <div class="flash-timer" style="display:flex;align-items:center;gap:5px;">
            <div class="flash-tb">
              <div class="flash-tn">{{ timer.h }}</div>
              <div class="flash-tl">Hrs</div>
            </div>
            <span class="flash-ts">:</span>
            <div class="flash-tb">
              <div class="flash-tn">{{ timer.m }}</div>
              <div class="flash-tl">Min</div>
            </div>
            <span class="flash-ts">:</span>
            <div class="flash-tb">
              <div class="flash-tn">{{ timer.s }}</div>
              <div class="flash-tl">Sec</div>
            </div>
          </div>
        </div>
      </div>
      <div class="flash-grid">
        <div
          class="flash-card reveal"
          v-for="(p, i) in deals"
          :key="p.id"
          :class="'rd' + ((i % 4) + 1)"
          @click="$emit('quick-view', p)"
        >
          <div class="flash-card-img">
            <img :src="p.image" :alt="p.name">
            <div class="flash-disc">-{{ p.discountPercent }}%</div>
          </div>
          <div class="flash-card-info">
            <div class="flash-card-name">{{ p.name }}</div>
            <div class="flash-pr">
              <span class="flash-pr-now">${{ p.price.toFixed(2) }}</span>
              <span class="flash-pr-was" v-if="p.oldPrice">${{ p.oldPrice.toFixed(2) }}</span>
            </div>
            <div class="flash-bar">
              <div class="flash-bar-in" :style="{ width: p.soldPercent + '%' }"></div>
            </div>
            <div class="flash-sold">{{ p.soldPercent }}% sold</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useTimer } from '@/composables/useTimer'

const props = defineProps({
  products: { type: Array, required: true }
})

defineEmits(['quick-view'])

const { timer } = useTimer()

const deals = computed(() =>
  props.products
    .filter(p => p.oldPrice)
    .map(p => ({
      ...p,
      discountPercent: Math.round((1 - p.price / p.oldPrice) * 100),
      soldPercent: Math.floor(Math.random() * 40) + 50
    }))
)
</script>

<style scoped>
.flash-sec {
  background: var(--bg2);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}
.flash-tb {
  background: var(--bg); border: 1px solid var(--border);
  border-radius: 6px; padding: 5px 8px; text-align: center;
  min-width: 42px; box-shadow: var(--sh);
}
.flash-tn { font-size: 1.05rem; font-weight: 800; color: var(--red); line-height: 1; }
.flash-tl { font-size: .45rem; color: var(--text3); text-transform: uppercase; letter-spacing: .06em; }
.flash-ts {
  font-size: .95rem; font-weight: 800; color: var(--text3);
  animation: blink 1s step-end infinite;
}
.flash-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 18px;
}
.flash-card {
  background: var(--bg); border: 1px solid var(--border);
  border-radius: var(--r-lg); overflow: hidden;
  transition: all .4s; cursor: pointer; box-shadow: var(--sh);
}
.flash-card:hover {
  border-color: var(--border2);
  transform: translateY(-4px); box-shadow: var(--sh-lg);
}
.flash-card-img {
  aspect-ratio: 1/1; overflow: hidden;
  position: relative; background: var(--bg2);
}
.flash-card-img img {
  width: 100%; height: 100%; object-fit: cover; transition: transform .5s;
}
.flash-card:hover .flash-card-img img { transform: scale(1.06); }
.flash-disc {
  position: absolute; top: 10px; left: 10px;
  background: var(--red); color: #fff;
  font-size: .6rem; font-weight: 800;
  padding: 4px 8px; border-radius: 5px;
}
.flash-card-info { padding: 14px 16px; }
.flash-card-name { font-size: .82rem; font-weight: 700; margin-bottom: 6px; line-height: 1.3; }
.flash-pr { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
.flash-pr-now { font-size: .95rem; font-weight: 800; color: var(--red); }
.flash-pr-was { font-size: .75rem; color: var(--text3); text-decoration: line-through; }
.flash-bar { height: 5px; background: var(--bg3); border-radius: 3px; overflow: hidden; }
.flash-bar-in { height: 100%; background: var(--grad1); border-radius: 3px; }
.flash-sold { font-size: .6rem; color: var(--text3); margin-top: 4px; }
</style>