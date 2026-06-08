<template>
  <section class="sec" style="background:var(--bg2);">
    <div class="container-main">
      <div class="sec-head reveal">
        <div class="sec-title"><i class="bi bi-collection-fill"></i> Shop by Series</div>
      </div>
      <div class="series-grid">
        <div
          class="series-card reveal"
          v-for="(s, i) in seriesCards"
          :key="s.name"
          :class="'rd' + ((i % 4) + 1)"
          @click="$emit('searchAndGo', s.name)"
        >
          <img :src="s.image" :alt="s.name" loading="lazy">
          <div class="series-content">
            <div class="series-count">{{ s.count }} Figures</div>
            <div class="series-name">{{ s.name }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { seriesCards } from '@/data/series'

defineEmits(['searchAndGo'])
</script>

<style scoped>
.series-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}
.series-card {
  border-radius: var(--r-lg);
  overflow: hidden;
  position: relative;
  height: 240px;
  cursor: pointer;
  border: 1px solid var(--border);
  transition: all .4s;
  box-shadow: var(--sh);
}
.series-card:hover {
  box-shadow: var(--sh-lg);
  transform: translateY(-4px);
}
.series-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
  transition: transform .6s;
}
.series-card:hover img {
  transform: scale(1.08);
}
.series-content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 40px 20px 20px;
  background: linear-gradient(to top, rgba(0,0,0,.7) 0%, rgba(0,0,0,.3) 60%, transparent 100%);
  z-index: 2;
}
.series-count {
  font-size: .6rem;
  color: rgba(255,255,255,.6);
  text-transform: uppercase;
  letter-spacing: .12em;
  font-weight: 600;
  margin-bottom: 4px;
}
.series-name {
  font-size: 1.15rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: -.02em;
  color: #fff;
  text-shadow: 0 2px 12px rgba(0,0,0,.5);
}
@media (max-width: 991px) {
  .series-grid {
    grid-template-columns: 1fr 1fr;
  }
}
@media (max-width: 600px) {
  .series-grid {
    grid-template-columns: 1fr;
  }
  .series-card {
    height: 200px;
  }
}
</style>