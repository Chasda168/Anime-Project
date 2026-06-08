<template>
  <section class="sec" style="padding:36px 0;">
    <div class="container" style="max-width:1380px;">
      <p class="text-center mb-3 reveal" style="font-size:.65rem;text-transform:uppercase;letter-spacing:.18em;color:var(--text3);font-weight:600;">
        Trusted Brands and Partners
      </p>
      <div class="d-flex justify-content-center align-items-center flex-wrap reveal rd1">
        <div class="logo-item" v-for="(logo, i) in brandImages" :key="i">
          <img :src="logo" :alt="'Brand ' + (i + 1)">
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { images } from '../data/images'

const brandImages = [
  images.brand1,
  images.brand2,
  images.brand3,
  images.brand4,
  images.brand5,
  images.brand6,
]
</script>