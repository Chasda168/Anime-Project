<template>
  <div class="wishlist-page">
    <div class="container-main">

      <!-- Header -->
      <div class="wl-header">
        <div class="wl-header-left">
          <h2><i class="bi bi-heart-fill" style="color: var(--pink);"></i> My Wishlist <span class="wl-count">({{ wishlistCount }})</span></h2>
        </div>
        <div class="wl-header-right">
          <button class="btn-back" @click="$router.push('/')">
            <i class="bi bi-arrow-left"></i> Back to Shop
          </button>
          <button v-if="wishlistCount > 0" class="btn-clear" @click="handleClearAll">
            <i class="bi bi-trash3"></i> Clear All
          </button>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="wishlistCount === 0" class="wl-empty">
        <i class="bi bi-heart"></i>
        <h3>Your wishlist is empty</h3>
        <p>Looks like you haven't saved any figures yet.</p>
        <button class="btn-back" style="margin: 0 auto; padding: 14px 32px;" @click="$router.push('/')">
          <i class="bi bi-shop"></i> Start Shopping
        </button>
      </div>

      <!-- Products Grid (Using Flexbox for perfect removal animation) -->
      <TransitionGroup name="wl-list" tag="div" class="wl-grid">
        <div v-for="product in wishlist" :key="product.id" class="wl-card">
          
          <div class="wl-card-img" @click="$router.push('/product/' + product.id)">
            <img :src="product.image" :alt="product.name" loading="lazy">
            <button class="wl-x-btn" @click.stop="handleRemove(product)" title="Remove">
              <i class="bi bi-x"></i>
            </button>
          </div>

          <div class="wl-card-body">
            <div class="wl-series">{{ product.series }}</div>
            <div class="wl-name">{{ product.name }}</div>
            
            <div class="wl-price-row">
              <span class="wl-price" :class="{ sale: product.oldPrice }">${{ product.price.toFixed(2) }}</span>
              <span class="wl-old-price" v-if="product.oldPrice">${{ product.oldPrice.toFixed(2) }}</span>
            </div>

            <div class="wl-actions">
              <button class="wl-btn-cart" @click="handleAddToCart(product)">
                <i class="bi bi-bag-plus"></i> Add to Cart
              </button>
              <button class="wl-btn-remove" @click="handleRemove(product)">
                <i class="bi bi-trash3"></i> Remove
              </button>
            </div>
          </div>

        </div>
      </TransitionGroup>

    </div>
  </div>
</template>

<script setup>
import { useWishlist } from '@/composables/useWishlist'
import { useCart } from '@/composables/useCart'
import { useToast } from '@/composables/useToast'

const { wishlist, wishlistCount, removeWish, clearWishlist } = useWishlist()
const { addToCart } = useCart()
const { showToast } = useToast()

function handleRemove(product) {
  removeWish(product) // Instantly sets wished=false, removing it from the list
}

function handleAddToCart(product) {
  addToCart(product)
  showToast({ type: 'success', msg: product.name + ' added to cart', title: 'Cart' })
}

function handleClearAll() {
  clearWishlist()
  showToast({ type: 'warning', msg: 'All items removed', title: 'Cleared' })
}
</script>

<style scoped>
.wishlist-page { min-height: 60vh; padding: 40px 0 80px; }

.wl-header {
  display: flex; align-items: center; justify-content: space-between;
  flex-wrap: wrap; gap: 16px; margin-bottom: 32px;
  border-bottom: 1px solid var(--border); padding-bottom: 20px;
}
.wl-header h2 {
  font-size: 1.4rem; font-weight: 800; text-transform: uppercase;
  letter-spacing: -.02em; display: flex; align-items: center; gap: 10px;
}
.wl-count { font-size: 1rem; font-weight: 600; color: var(--text3); }
.wl-header-right { display: flex; gap: 10px; }

.btn-back {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 10px 20px; border-radius: 8px; border: 1px solid var(--border);
  background: var(--bg); color: var(--text); font-size: .75rem; font-weight: 700;
  text-transform: uppercase; cursor: pointer; transition: all .25s; font-family: inherit;
}
.btn-back:hover { border-color: var(--indigo); color: var(--indigo); background: var(--indigo-ll); }

.btn-clear {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 10px 20px; border-radius: 8px; border: 1px solid transparent;
  background: none; color: var(--text3); font-size: .75rem; font-weight: 700;
  text-transform: uppercase; cursor: pointer; transition: all .25s; font-family: inherit;
}
.btn-clear:hover { color: var(--red); border-color: var(--red); }

.wl-empty { text-align: center; padding: 80px 20px; }
.wl-empty i { font-size: 4rem; color: var(--pink); opacity: .15; display: block; margin-bottom: 16px; }
.wl-empty h3 { font-size: 1.2rem; font-weight: 700; margin-bottom: 8px; }
.wl-empty p { color: var(--text3); margin-bottom: 28px; }

/* ✅ FLEXBOX GRID - Prevents layout jumping when an item is deleted */
.wl-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

/* Card widths for flex columns */
.wl-card {
  width: calc(25% - 18px);
  background: var(--bg); border: 1px solid var(--border);
  border-radius: var(--r-lg); overflow: hidden;
  transition: all .35s; box-shadow: var(--sh);
}
@media (max-width: 992px) { .wl-card { width: calc(33.333% - 16px); } }
@media (max-width: 600px) { 
  .wl-card { width: calc(50% - 12px); } 
  .wl-actions { flex-direction: column; }
}

.wl-card:hover { transform: translateY(-4px); box-shadow: var(--sh-lg); border-color: var(--border2); }

.wl-card-img {
  position: relative; aspect-ratio: 1/1.15; overflow: hidden;
  background: var(--bg2); cursor: pointer;
}
.wl-card-img img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s; }
.wl-card:hover .wl-card-img img { transform: scale(1.06); }

.wl-x-btn {
  position: absolute; top: 10px; right: 10px;
  width: 32px; height: 32px; border-radius: 50%;
  background: rgba(0,0,0,.6); backdrop-filter: blur(4px);
  border: 1px solid rgba(255,255,255,.1); color: #fff;
  display: flex; align-items: center; justify-content: center;
  font-size: .9rem; cursor: pointer; transition: all .2s;
  opacity: 0; transform: scale(.8);
}
.wl-card:hover .wl-x-btn { opacity: 1; transform: scale(1); }
.wl-x-btn:hover { background: var(--red); border-color: var(--red); }

.wl-card-body { padding: 16px; }
.wl-series { font-size: .6rem; color: var(--indigo); text-transform: uppercase; letter-spacing: .1em; font-weight: 600; margin-bottom: 4px; }
.wl-name { font-size: .9rem; font-weight: 700; margin-bottom: 10px; line-height: 1.3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.wl-price-row { display: flex; align-items: center; gap: 8px; margin-bottom: 16px; }
.wl-price { font-size: 1rem; font-weight: 800; }
.wl-price.sale { color: var(--red); }
.wl-old-price { font-size: .82rem; color: var(--text3); text-decoration: line-through; }

.wl-actions { display: flex; gap: 8px; }
.wl-btn-cart {
  flex: 1; padding: 10px; border-radius: 8px;
  background: var(--indigo); color: #fff; border: none;
  font-size: .72rem; font-weight: 700; text-transform: uppercase;
  cursor: pointer; transition: all .25s; font-family: inherit;
  display: flex; align-items: center; justify-content: center; gap: 6px;
}
.wl-btn-cart:hover { background: var(--indigo-l); }

.wl-btn-remove {
  padding: 10px 14px; border-radius: 8px;
  background: var(--bg2); color: var(--text3); border: 1px solid var(--border);
  font-size: .72rem; font-weight: 700; text-transform: uppercase;
  cursor: pointer; transition: all .25s; font-family: inherit;
  display: flex; align-items: center; justify-content: center; gap: 5px;
}
.wl-btn-remove:hover { color: var(--red); border-color: var(--red); background: rgba(239, 68, 68, .08); }

/* ✅ LIGHTNING FAST INSTANT REMOVE ANIMATION */
.wl-list-move {
  transition: transform 0.3s ease;
}
.wl-list-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
  position: absolute; /* Takes it out of flexbox flow so others slide together instantly */
}
.wl-list-leave-to {
  opacity: 0;
  transform: scale(0.8);
}
</style>