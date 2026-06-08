<template>
  <section class="brand-sec">
    <div class="container-main">
      <div class="brand-header reveal">
        <div class="brand-icon"><i class="bi bi-award-fill"></i></div>
        <div>
          <div class="brand-label">Trusted Partners</div>
          <div class="brand-sub">Official brand authorization guaranteed</div>
        </div>
      </div>
      <div class="brand-strip reveal rd1">
        <div class="brand-item" v-for="(b, i) in brandLogos" :key="i">
          <img :src="b" :alt="'Partner ' + (i + 1)">
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { brandLogos } from '@/data/brands'
</script>

<style scoped>
.brand-sec {
  padding: 56px 0;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  background: var(--bg);
}
.brand-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 28px;
  justify-content: center;
}
.brand-icon {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: var(--indigo-ll);
  border: 1px solid rgba(79,70,229,.12);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--indigo);
  font-size: 1.2rem;
}
.brand-label {
  font-size: .85rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: .04em;
  color: var(--text);
}
.brand-sub {
  font-size: .78rem;
  color: var(--text3);
  margin-top: 2px;
}
.brand-strip {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}
.brand-item {
  width: 140px;
  height: 90px;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  transition: all .35s cubic-bezier(.4,0,.2,1);
  box-shadow: 0 2px 8px rgba(0,0,0,.04);
}
.brand-item:hover {
  border-color: var(--indigo);
  box-shadow: 0 8px 24px rgba(79,70,229,.12);
  transform: translateY(-4px);
}
.brand-item img {
  max-height: 56px;
  max-width: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  filter: grayscale(1) opacity(.4);
  transition: all .35s;
}
.brand-item:hover img {
  filter: grayscale(0) opacity(1);
}
@media (max-width: 767px) {
  .brand-strip {
    gap: 12px;
  }
  .brand-item {
    width: 110px;
    height: 76px;
  }
  .brand-item img {
    max-height: 44px;
  }
}
</style>