<template>
  <section class="sec" style="padding-top:0;">
    <div class="container" style="max-width:1380px;">
      <div class="promo-grid">
        <div
          class="promo-card reveal"
          @click="$emit('searchAndGo', 'Demon Slayer')"
        >
          <img :src="promo1Image" alt="Demon Slayer Collection">
          <div class="promo-content">
            <div class="hero-tag" style="background:var(--indigo);"><i class="bi bi-tag-fill"></i> Limited Time</div>
            <div style="font-size:1.3rem;font-weight:800;text-transform:uppercase;color:#fff;margin-bottom:6px;">Demon Slayer Collection</div>
            <p style="font-size:.8rem;color:rgba(255,255,255,.7);margin-bottom:14px;">Up to 40% off on all Demon Slayer figures.</p>
            <button class="hb-p" style="padding:10px 22px;font-size:.7rem;">Shop Now <i class="bi bi-arrow-right"></i></button>
          </div>
        </div>
        <div
          class="promo-card reveal rd1"
          @click="$emit('setCat', 'Statues'); $emit('scrollTo', 'products')"
        >
          <img :src="promo2Image" alt="Museum-Quality Statues">
          <div class="promo-content">
            <div class="hero-tag" style="background:var(--purple);"><i class="bi bi-gem"></i> Premium</div>
            <div style="font-size:1.3rem;font-weight:800;text-transform:uppercase;color:#fff;margin-bottom:6px;">Museum-Quality Statues</div>
            <p style="font-size:.8rem;color:rgba(255,255,255,.7);margin-bottom:14px;">Polystone and resin for serious collectors.</p>
            <button class="hb-p" style="padding:10px 22px;font-size:.7rem;">Explore <i class="bi bi-arrow-right"></i></button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { images } from '../data/images'

defineProps({
  promo1Image: { type: String, default: images.promo1 },
  promo2Image: { type: String, default: images.promo2 },
})

defineEmits(['searchAndGo', 'setCat', 'scrollTo'])
</script>