<template>
  <section class="hero-section">
    <div class="hero-bg">
      <!-- REPLACE: Hero background image — wide anime figure collage or dramatic single figure -->
      <img src="https://i.pinimg.com/736x/35/11/40/3511407df15923bbc85720e712cec44e.jpg" alt="Hero">
    </div>
    <div class="container-main">
      <div class="hero-content">
        <div class="reveal">
          <div class="hero-tag"><i class="bi bi-stars"></i> New Collection 2026</div>
        </div>
        <h1 class="reveal rd1 hero-title">
          Premium Anime<br>
          <span class="grad-text">Figures</span>
        </h1>
        <p class="reveal rd2 hero-desc">
          Authentic 1/7 and 1/8 scale figures from top manufacturers.
          Up to 30% off this week on selected items.
        </p>
        <div class="reveal rd3 hero-btns">
          <button class="hb-p" @click="$emit('shop-now')">
            <span>Shop Now</span> <i class="bi bi-arrow-right"></i>
          </button>
          <button class="hb-s" @click="$router.push('/cart')">
            <i class="bi bi-bag"></i> <span>View Cart</span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineEmits(['shop-now'])
</script>

<style scoped>
.hero-section {
  position: relative; overflow: hidden;
  min-height: 480px; display: flex; align-items: center;
}
.hero-bg { position: absolute; inset: 0; }
.hero-bg img {
  width: 100%; height: 100%; object-fit: cover; filter: brightness(.35);
}
.hero-content { position: relative; z-index: 1; padding: 60px 0; }
.hero-tag {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 6px 14px; background: var(--indigo); border-radius: 6px;
  font-size: .65rem; font-weight: 700; text-transform: uppercase;
  letter-spacing: .08em; color: #fff; margin-bottom: 16px;
}
.hero-tag i { font-size: .7rem; }
.hero-title {
  font-size: clamp(2rem, 4.5vw, 3.5rem); font-weight: 900;
  letter-spacing: -.03em; line-height: 1.05; margin-bottom: 14px;
  color: #fff; text-transform: uppercase;
}
.grad-text {
  background: var(--grad1);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-clip: text;
}
.hero-desc {
  font-size: 1rem; color: rgba(255,255,255,.7);
  max-width: 440px; line-height: 1.7; margin-bottom: 28px; font-weight: 300;
}
.hero-btns { display: flex; gap: 14px; flex-wrap: wrap; }
</style>