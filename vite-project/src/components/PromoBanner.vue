<template>
  <section class="sec" style="padding-top:0;">
    <div class="container-main">
      <div class="promo-grid">
        <div class="promo-card reveal" @click="handlePromo1">
          <!-- REPLACE: Demon Slayer collection promo banner image -->
          <img src="https://i.pinimg.com/736x/03/90/20/039020d7a368e23ffbfce73fd5adddbd.jpg" alt="Demon Slayer Collection">
          <div class="promo-content">
            <div class="hero-tag" style="background:var(--indigo);">
              <i class="bi bi-tag-fill"></i> Limited Time
            </div>
            <div class="promo-title">Demon Slayer Collection</div>
            <p class="promo-desc">Up to 40% off on all Demon Slayer figures.</p>
            <button class="hb-p" style="padding:10px 22px;font-size:.7rem;">
              Shop Now <i class="bi bi-arrow-right"></i>
            </button>
          </div>
        </div>
        <div class="promo-card reveal rd1" @click="handlePromo2">
          <!-- REPLACE: Premium statues promo banner image -->
          <img src="https://i.pinimg.com/736x/7f/50/1f/7f501fbd75c69b7e72d4bea09d9535cb.jpg" alt="Premium Statues">
          <div class="promo-content">
            <div class="hero-tag" style="background:var(--purple);">
              <i class="bi bi-gem"></i> Premium
            </div>
            <div class="promo-title">Museum-Quality Statues</div>
            <p class="promo-desc">Polystone and resin for serious collectors.</p>
            <button class="hb-p" style="padding:10px 22px;font-size:.7rem;">
              Explore <i class="bi bi-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const emit = defineEmits(['filter'])

function handlePromo1() {
  emit('filter', { search: 'Demon Slayer', cat: 'all' })
}

function handlePromo2() {
  emit('filter', { search: '', cat: 'statues' })
}
</script>

<style scoped>
.promo-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}
.promo-card {
  border-radius: var(--r-lg); overflow: hidden;
  position: relative; min-height: 200px; cursor: pointer;
  border: 1px solid var(--border); transition: all .4s; box-shadow: var(--sh);
}
.promo-card:hover { box-shadow: var(--sh-lg); border-color: var(--border2); }
.promo-card img {
  width: 100%; height: 100%; object-fit: cover;
  position: absolute; inset: 0; transition: transform .5s; filter: brightness(.4);
}
.promo-card:hover img { transform: scale(1.04); }
.promo-content {
  position: absolute; z-index: 1; padding: 28px;
  display: flex; flex-direction: column; justify-content: flex-end; height: 100%;
}
.promo-title {
  font-size: 1.3rem; font-weight: 800;
  text-transform: uppercase; color: #fff; margin-bottom: 6px;
}
.promo-desc {
  font-size: .8rem; color: rgba(255,255,255,.7); margin-bottom: 14px;
}
.hero-tag {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 6px 14px; border-radius: 6px;
  font-size: .65rem; font-weight: 700; text-transform: uppercase;
  letter-spacing: .08em; color: #fff; margin-bottom: 16px;
  width: fit-content;
}
@media (max-width: 991px) {
  .promo-grid { grid-template-columns: 1fr; }
}
</style>