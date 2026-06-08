<template>
  <div class="cart-page">
    <div class="cart-page-inner">
      <div class="cart-page-header">
        <h2><i class="bi bi-heart-fill" style="color:var(--pink);"></i> My Wishlist</h2>
        <p>{{ wishlist.length }} item{{ wishlist.length !== 1 ? 's' : '' }}</p>
      </div>

      <div v-if="wishlist.length === 0" class="cart-empty-page">
        <i class="bi bi-heart"></i>
        <h3>Your wishlist is empty</h3>
        <p>Click the heart icon on any product to save it here.</p>
        <button class="hb-p" style="margin:0 auto;" @click="$router.push('/')">
          <span>Browse Figures</span> <i class="bi bi-arrow-right"></i>
        </button>
      </div>

      <div v-else class="p-grid">
        <div class="p-card" v-for="p in wishlist" :key="p.id">
          <div class="p-card-img">
            <img :src="p.image" :alt="p.name">
            <span v-if="p.badge" class="p-badge" :class="p.badge">{{ badgeText(p.badge) }}</span>
            <button class="p-wish wished" @click="removeWish(p)"><i class="bi bi-heart-fill"></i></button>
          </div>
          <div class="p-card-info">
            <div class="p-card-series">{{ p.series }}</div>
            <div class="p-card-name">{{ p.name }}</div>
            <div class="p-card-price">
              <span class="p-card-pr" :class="{ sale: p.oldPrice }">${{ p.price.toFixed(2) }}</span>
              <span class="p-card-pr-was" v-if="p.oldPrice">${{ p.oldPrice.toFixed(2) }}</span>
            </div>
            <div class="p-card-meta">
              <span><i class="bi bi-star-fill" style="color:#f59e0b;"></i> {{ p.rating }}</span>
              <span><i class="bi bi-rulers"></i> {{ p.height }}</span>
            </div>
            <div class="p-card-stock" :class="p.stockClass">
              <i :class="p.stockClass === 'in' ? 'bi bi-check-circle-fill' : p.stockClass === 'low' ? 'bi bi-exclamation-circle-fill' : 'bi bi-clock-fill'" style="font-size:.55rem;"></i>
              {{ p.stockText }}
            </div>
            <button class="add-btn" @click="handleAddToCart(p)"><i class="bi bi-bag-plus"></i> Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { products } from '@/data/products'
import { useCart } from '@/composables/useCart'
import { useToast } from '@/composables/useToast'

const { addToCart } = useCart()
const { showAddToast, showToast } = useToast()

const wishlist = computed(() => products.filter(p => p.wished))

function removeWish(product) {
  product.wished = false
  showToast('Removed from wishlist', 'bi bi-heart', 'var(--text3)')
}

function handleAddToCart(product) {
  const msg = addToCart(product)
  showAddToast(msg)
}

function badgeText(b) {
  return { new: 'New', preorder: 'Pre-Order', limited: 'Limited', sale: 'Sale' }[b] || b
}
</script>

<style scoped>
.cart-page { background: var(--bg2); min-height: 60vh; padding: 40px 0; }
.cart-page-inner { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
.cart-page-header { margin-bottom: 32px; }
.cart-page-header h2 { font-size: 1.6rem; font-weight: 800; text-transform: uppercase; letter-spacing: -.02em; }
.cart-page-header p { color: var(--text3); font-size: .88rem; margin-top: 4px; }
.cart-empty-page { text-align: center; padding: 60px 20px; }
.cart-empty-page i { font-size: 4rem; color: var(--text3); opacity: .2; display: block; margin-bottom: 16px; }
.cart-empty-page h3 { font-size: 1.2rem; font-weight: 700; margin-bottom: 8px; }
.cart-empty-page p { color: var(--text3); margin-bottom: 24px; }
.p-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(255px, 1fr)); gap: 18px; }
.p-card { background: var(--bg); border: 1px solid var(--border); border-radius: var(--r-lg); overflow: hidden; transition: all .4s; box-shadow: var(--sh); }
.p-card:hover { border-color: var(--border2); transform: translateY(-4px); box-shadow: var(--sh-lg); }
.p-card-img { position: relative; overflow: hidden; aspect-ratio: 1/1; background: var(--bg2); }
.p-card-img img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s; }
.p-card:hover .p-card-img img { transform: scale(1.06); }
.p-badge { position: absolute; top: 10px; left: 10px; padding: 3px 10px; border-radius: 5px; font-size: .58rem; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; }
.p-badge.new { background: var(--indigo); color: #fff; }
.p-badge.limited { background: var(--yellow); color: #000; }
.p-badge.sale { background: var(--red); color: #fff; }
.p-badge.preorder { background: var(--purple); color: #fff; }
.p-wish { position: absolute; top: 10px; right: 10px; width: 34px; height: 34px; border-radius: 50%; background: rgba(255,255,255,.92); backdrop-filter: blur(6px); border: 1px solid var(--border); color: var(--text3); display: flex; align-items: center; justify-content: center; font-size: .85rem; cursor: pointer; transition: all .3s; box-shadow: var(--sh); }
.p-wish.wished { color: var(--pink); opacity: 1; transform: scale(1); background: var(--pink-ll); border-color: var(--pink); }
.p-wish:hover { transform: scale(1.1); }
.p-card-info { padding: 16px; }
.p-card-series { font-size: .6rem; color: var(--indigo); text-transform: uppercase; letter-spacing: .1em; font-weight: 600; margin-bottom: 3px; }
.p-card-name { font-size: .85rem; font-weight: 700; margin-bottom: 6px; line-height: 1.35; }
.p-card-price { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; }
.p-card-pr { font-size: .95rem; font-weight: 800; }
.p-card-pr.sale { color: var(--red); }
.p-card-pr-was { font-size: .78rem; color: var(--text3); text-decoration: line-through; }
.p-card-meta { display: flex; align-items: center; gap: 10px; font-size: .66rem; color: var(--text3); margin-bottom: 6px; }
.p-card-meta i { font-size: .58rem; }
.p-card-stock { display: inline-flex; align-items: center; gap: 4px; font-size: .6rem; font-weight: 600; text-transform: uppercase; letter-spacing: .04em; padding: 2px 8px; border-radius: 4px; margin-bottom: 10px; }
.p-card-stock.in { color: var(--green); background: var(--green-ll); }
.p-card-stock.low { color: var(--yellow); background: var(--yellow-ll); }
.p-card-stock.pre { color: var(--purple); background: var(--purple-ll); }
.add-btn { width: 100%; padding: 10px; border-radius: 8px; background: var(--indigo); color: #fff; border: none; font-size: .72rem; font-weight: 700; text-transform: uppercase; letter-spacing: .03em; cursor: pointer; transition: all .3s; font-family: inherit; display: flex; align-items: center; justify-content: center; gap: 6px; margin-top: 8px; }
.add-btn:hover { background: var(--indigo-l); }
</style>