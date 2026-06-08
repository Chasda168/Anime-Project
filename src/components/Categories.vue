<template>
  <section class="sec">
    <div class="container-main">
      <div class="sec-head reveal">
        <div class="sec-title"><i class="bi bi-grid-3x3-gap-fill"></i> Browse Categories</div>
        <button class="sec-more" @click="$emit('view-all')">
          View All <i class="bi bi-arrow-right"></i>
        </button>
      </div>
      <div class="cat-grid">
        <div
          v-for="(c, i) in circleCategories"
          :key="c.name"
          class="cat-item reveal"
          :class="'rd' + ((i % 5) + 1)"
          @click="$emit('select', c.name)"
        >
          <div class="cat-item-img">
            <img :src="c.image" :alt="c.name">
          </div>
          <div class="cat-item-name">{{ c.name }}</div>
          <div class="cat-item-count">{{ c.count }} items</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { circleCategories } from '@/data/categories'

defineEmits(['select', 'view-all'])
</script>

<style scoped>
.cat-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
  gap: 16px;
  justify-items: center;
}
.cat-item { text-align: center; cursor: pointer; transition: transform .3s; }
.cat-item:hover { transform: translateY(-5px); }
.cat-item-img {
  width: 96px; height: 96px; border-radius: 50%; overflow: hidden;
  border: 2px solid var(--border); margin: 0 auto 10px;
  transition: all .35s; box-shadow: var(--sh);
}
.cat-item:hover .cat-item-img {
  border-color: var(--indigo);
  box-shadow: 0 8px 24px rgba(79,70,229,.15);
}
.cat-item-img img {
  width: 100%; height: 100%; object-fit: cover; transition: transform .4s;
}
.cat-item:hover .cat-item-img img { transform: scale(1.12); }
.cat-item-name {
  font-size: .78rem; font-weight: 700; color: var(--text2);
  text-transform: uppercase; letter-spacing: .02em; transition: color .3s;
}
.cat-item:hover .cat-item-name { color: var(--indigo); }
.cat-item-count { font-size: .64rem; color: var(--text3); margin-top: 2px; }
</style>