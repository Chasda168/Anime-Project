<template>
  <section class="sec">
    <div class="container-main">
      <div class="fs-grid">
        <div 
          class="fs-card reveal" 
          v-for="f in features" 
          :key="f.title"
          @click="$emit('open-detail', f)"
        >
          <div class="fs-icon" :style="{ background: f.bgLight, color: f.color }">
            <i :class="f.icon"></i>
          </div>
          <div class="fs-content">
            <h3 class="fs-title">{{ f.title }}</h3>
            <p class="fs-desc">{{ f.desc }}</p>
          </div>
          <div class="fs-arrow" :style="{ color: f.color }">
            <i class="bi bi-arrow-right"></i>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const features = [
  {
    icon: 'bi bi-patch-check-fill',
    title: '100% Authentic',
    desc: 'Verified with authenticity cards',
    details: 'Every figure we sell comes with a verified authenticity card and holographic seal. We work directly with licensed distributors to guarantee you receive 100% genuine products, absolutely no bootlegs.',
    color: '#6366f1',
    bgLight: 'rgba(99, 102, 241, 0.1)'
  },
  {
    icon: 'bi bi-box-seam-fill',
    title: 'Safe Packaging',
    desc: 'Double-boxed with foam protection',
    details: 'We take shipping seriously. Every item is wrapped in bubble wrap, placed in a custom foam insert, and double-boxed to ensure your figure arrives in pristine condition.',
    color: '#a855f7',
    bgLight: 'rgba(168, 85, 247, 0.1)'
  },
  {
    icon: 'bi bi-globe-americas',
    title: 'Worldwide Shipping',
    desc: 'Free on orders over $150',
    details: 'We ship to over 50 countries worldwide with tracked insurance. Orders over $150 qualify for free standard shipping. Express options are also available at checkout.',
    color: '#06b6d4',
    bgLight: 'rgba(6, 182, 212, 0.1)'
  },
  {
    icon: 'bi bi-arrow-repeat',
    title: 'Easy Returns',
    desc: '30-day hassle-free returns',
    details: 'Not satisfied? No problem. We offer a 30-day return policy. If your figure arrives damaged or doesn\'t meet your expectations, our support team will arrange a hassle-free return or replacement immediately.',
    color: '#10b981',
    bgLight: 'rgba(16, 185, 129, 0.1)'
  }
]

defineEmits(['open-detail'])
</script>

<style scoped>
.fs-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.fs-card {
  position: relative;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 28px 24px;
  overflow: hidden;
  display: flex;
  align-items: flex-start;
  gap: 18px;
  transition: all .4s;
  cursor: pointer;
}

.fs-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--sh-lg);
}

.fs-icon {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.35rem;
  flex-shrink: 0;
  transition: all .4s;
}

.fs-card:hover .fs-icon {
  filter: brightness(1.1);
  transform: scale(1.05);
  box-shadow: 0 4px 16px rgba(0,0,0,.15);
}

.fs-content {
  flex: 1;
  padding-top: 2px;
}

.fs-title {
  font-size: .92rem;
  font-weight: 800;
  color: var(--text);
  margin-bottom: 4px;
}

.fs-desc {
  font-size: .78rem;
  color: var(--text3);
  line-height: 1.5;
}

.fs-arrow {
  position: absolute;
  top: 28px;
  right: 20px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: rgba(255,255,255,.05);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: .75rem;
  opacity: 0;
  transform: translateX(-8px);
  transition: all .35s;
}

.fs-card:hover .fs-arrow {
  opacity: 1;
  transform: translateX(0);
}

@media (max-width: 991px) { .fs-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 600px) { .fs-grid { grid-template-columns: 1fr; gap: 14px; } }
</style>