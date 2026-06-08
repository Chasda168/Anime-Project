<template>
  <Teleport to="body">
    <Transition name="qv-fade">
      <div v-if="visible" class="qv-overlay" @click.self="close">
        <Transition name="qv-scale">
          <div v-if="visible" class="qv-modal">
            
            <button class="qv-close" @click="close">
              <i class="bi bi-x"></i>
            </button>

            <div class="qv-inner">
              <!-- Left: Full Space Image -->
              <div class="qv-image-box">
                <img :src="product.image" :alt="product.name" class="qv-img">
                <span v-if="product.badge" class="qv-badge" :class="product.badge">
                  {{ product.badge === 'new' ? 'New' : product.badge === 'sale' ? 'Sale' : product.badge }}
                </span>
              </div>

              <!-- Right: Details -->
              <div class="qv-details">
                <div class="qv-series">{{ product.series }}</div>
                <h2 class="qv-name">{{ product.name }}</h2>
                
                <div class="qv-rating">
                  <i class="bi bi-star-fill" style="color:#f59e0b;"></i>
                  <span>{{ product.rating }}</span>
                  <span class="qv-divider">|</span>
                  <i class="bi bi-rulers"></i>
                  <span>{{ product.height }}</span>
                </div>

                <div class="qv-price-row">
                  <span class="qv-price" :class="{ sale: product.oldPrice }">${{ product.price.toFixed(2) }}</span>
                  <span v-if="product.oldPrice" class="qv-old">${{ product.oldPrice.toFixed(2) }}</span>
                  <span v-if="product.oldPrice" class="qv-save-badge">Save ${{ (product.oldPrice - product.price).toFixed(2) }}</span>
                </div>

                <div class="qv-stock" :class="product.stockClass">
                  <i :class="product.stockClass === 'in' ? 'bi bi-check-circle-fill' : 'bi bi-exclamation-circle-fill'"></i>
                  {{ product.stockText }}
                </div>

                <p class="qv-desc">{{ product.description || 'Premium quality anime figure with incredible details. Perfect for collectors and fans.' }}</p>

                <div class="qv-actions">
                  <button class="qv-btn-cart" @click="handleAddToCart">
                    <i class="bi bi-bag-plus"></i> Add to Cart
                  </button>
                  <button class="qv-btn-wish" :class="{ wished: product.wished }" @click="handleToggleWish">
                    <i :class="product.wished ? 'bi bi-heart-fill' : 'bi bi-heart'"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref } from 'vue'
import { useCart } from '@/composables/useCart'
import { useWishlist } from '@/composables/useWishlist'
import { useToast } from '@/composables/useToast'

const { addToCart } = useCart()
const { toggleWish } = useWishlist()
const { showToast } = useToast()

const visible = ref(false)
const product = ref({})

function open(p) {
  product.value = p
  visible.value = true
  document.body.style.overflow = 'hidden'
}

function close() {
  visible.value = false
  document.body.style.overflow = ''
}

function handleAddToCart() {
  addToCart(product.value)
  showToast({
    type: 'success',
    msg: product.value.name + ' added to cart',
    title: 'Added to Cart',
    action: 'cart'
  })
}

function handleToggleWish() {
  toggleWish(product.value)
  product.value.wished = !product.value.wished 
}

defineExpose({ open })
</script>

<style scoped>
.qv-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(10px);
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 30px;
}

.qv-modal {
  background: var(--bg, #1a1a1a);
  border: 1px solid var(--border, #2a2a2a);
  border-radius: 20px;
  max-width: 1000px; 
  width: 100%;
  max-height: 85vh;
  overflow: hidden;
  position: relative;
  box-shadow: 0 25px 60px -12px rgba(0,0,0,.8);
  display: flex;
  flex-direction: column;
}

.qv-close {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 40px;
  height: 40px; 
  border-radius: 50%;
  background: rgba(0,0,0,.7);
  border: 1px solid rgba(255,255,255,.1);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all .2s;
  z-index: 10;
}
.qv-close:hover { background: var(--red); border-color: var(--red); }

.qv-inner {
  display: grid;
  grid-template-columns: 1.2fr 1fr; 
  height: 85vh; /* Forces the modal to take up vertical space */
}


.qv-image-box {
  position: relative;
  background: var(--bg2, #111); 
  overflow: hidden;
}

.qv-img {
  width: 100%;
  height: 100%;
  object-fit: cover !important; 
  object-position: center top !important; 
  transition: transform .5s;
}

.qv-image-box:hover .qv-img {
  transform: scale(1.05); 
}

.qv-badge {
  position: absolute;
  top: 20px;
  left: 20px;
  padding: 6px 14px;
  border-radius: 6px;
  font-size: .65rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: .05em;
  z-index: 2;
}
.qv-badge.new { background: var(--indigo, #6366f1); color: #fff; }
.qv-badge.sale { background: var(--red, #ef4444); color: #fff; }

.qv-details {
  padding: 40px 36px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow-y: auto; /* Allows text to scroll if it gets too long */
}
.qv-series { font-size: .65rem; color: var(--indigo, #6366f1); text-transform: uppercase; letter-spacing: .12em; font-weight: 700; }
.qv-name { font-size: 1.5rem; font-weight: 800; line-height: 1.2; text-transform: uppercase; letter-spacing: -.02em; color: var(--text, #fff); }
.qv-rating { display: flex; align-items: center; gap: 8px; font-size: .85rem; color: var(--text2, #aaa); font-weight: 600; }
.qv-rating i { font-size: .75rem; }
.qv-divider { color: var(--border, #333); }

.qv-price-row { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.qv-price { font-size: 1.8rem; font-weight: 900; color: var(--text, #fff); }
.qv-price.sale { color: var(--red, #ef4444); }
.qv-old { font-size: 1rem; color: var(--text3, #666); text-decoration: line-through; }
.qv-save-badge { padding: 4px 10px; border-radius: 6px; background: rgba(16,185,129,.15); color: var(--green, #10b981); font-size: .7rem; font-weight: 700; }

.qv-stock { display: inline-flex; align-items: center; gap: 6px; font-size: .75rem; font-weight: 700; text-transform: uppercase; width: fit-content; padding: 6px 12px; border-radius: 6px; }
.qv-stock.in { color: var(--green, #10b981); background: rgba(16,185,129,.1); }
.qv-stock.low { color: var(--yellow, #f59e0b); background: rgba(245,158,11,.1); }

.qv-desc { font-size: .85rem; color: var(--text3, #888); line-height: 1.6; }

.qv-actions { display: flex; gap: 10px; margin-top: auto; }
.qv-btn-cart { flex: 1; padding: 16px; border-radius: 12px; border: none; background: var(--indigo, #6366f1); color: #fff; font-size: .85rem; font-weight: 800; text-transform: uppercase; cursor: pointer; transition: all .25s; font-family: inherit; display: flex; align-items: center; justify-content: center; gap: 8px; }
.qv-btn-cart:hover { background: var(--indigo-l, #818cf8); }

.qv-btn-wish { width: 54px; height: 54px; border-radius: 12px; border: 1px solid var(--border, #333); background: var(--bg2, #111); color: var(--text3, #888); display: flex; align-items: center; justify-content: center; font-size: 1.1rem; cursor: pointer; transition: all .25s; }
.qv-btn-wish:hover { border-color: var(--pink, #ec4899); color: var(--pink, #ec4899); }
.qv-btn-wish.wished { background: var(--pink, #ec4899); color: #fff; border-color: var(--pink, #ec4899); }

.qv-fade-enter-active, .qv-fade-leave-active { transition: opacity .3s ease; }
.qv-fade-enter-from, .qv-fade-leave-to { opacity: 0; }
.qv-scale-enter-active { transition: all .35s cubic-bezier(.2,.8,.2,1); }
.qv-scale-leave-active { transition: all .25s cubic-bezier(.6,0,.8,.2); }
.qv-scale-enter-from, .qv-scale-leave-to { opacity: 0; transform: scale(.9) translateY(20px); }

@media (max-width: 768px) {
  .qv-overlay { padding: 15px; }
  .qv-inner { grid-template-columns: 1fr; height: auto; }
  .qv-image-box { height: 350px; } 
  .qv-details { padding: 24px 20px; }
  .qv-name { font-size: 1.2rem; }
  .qv-price { font-size: 1.4rem; }
}
</style>