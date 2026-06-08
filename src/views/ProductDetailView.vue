<template>
  <div class="pdp-page">
    <div class="pdp-inner">
      <div class="breadcrumbs">
        <button @click="$router.push('/')">Home</button>
        <i class="bi bi-chevron-right"></i>
        <button @click="goBack">Products</button>
        <i class="bi bi-chevron-right"></i>
        <span v-if="product">{{ product.name }}</span>
      </div>

      <button class="back-btn" @click="goBack">
        <i class="bi bi-arrow-left"></i>
        <span>Back to Products</span>
      </button>

      <div v-if="!product && !notFound" class="pdp-center">
        <div class="loading-spinner"></div>
      </div>

      <div v-else-if="notFound" class="pdp-center">
        <i class="bi bi-box-seam"></i>
        <h3>Product Not Found</h3>
        <p>This product may have been removed.</p>
        <button class="btn-primary" @click="$router.push('/')">Browse Figures</button>
      </div>

      <template v-else>
        <div class="pdp-layout">
          <div class="pdp-gallery">
            <div class="gallery-main">
              <img :src="activeImage" :alt="product.name" />
              <span v-if="product.badge" class="gallery-badge" :class="product.badge">{{ badgeText(product.badge) }}</span>
            </div>
            <div class="gallery-thumbs">
              <div
                v-for="(img, i) in images"
                :key="i"
                class="thumb"
                :class="{ active: activeImageIdx === i }"
                @click="activeImageIdx = i"
              >
                <img :src="img" :alt="product.name" />
              </div>
            </div>
          </div>

          <div class="pdp-info">
            <div class="pdp-series">{{ product.series }}</div>
            <h1 class="pdp-name">{{ product.name }}</h1>
            <div class="pdp-rating">
              <div class="stars">
                <i class="bi bi-star-fill" v-for="n in 5" :key="n" :class="{ empty: n > Math.round(product.rating) }"></i>
              </div>
              <span class="rating-num">{{ product.rating }}</span>
              <span class="rating-meta">
                <i class="bi bi-rulers"></i> {{ product.height }}
                <span class="meta-dot"></span>
                <i class="bi bi-box-seam"></i> PVC Figure
              </span>
            </div>

            <div class="pdp-price-block">
              <span class="pdp-price" :class="{ sale: product.oldPrice }">${{ product.price.toFixed(2) }}</span>
              <span v-if="product.oldPrice" class="pdp-old-price">${{ product.oldPrice.toFixed(2) }}</span>
              <div v-if="product.oldPrice" class="pdp-discount">Save {{ Math.round((1 - product.price / product.oldPrice) * 100) }}%</div>
            </div>

            <div class="pdp-stock" :class="product.stockClass">
              <i :class="stockIcon(product.stockClass)"></i>
              {{ product.stockText }}
              <span v-if="product.stockClass === 'low'" class="stock-warn">— Only a few left!</span>
            </div>

            <div class="pdp-divider"></div>

            <div class="pdp-qty-row">
              <span class="qty-label">Quantity</span>
              <div class="qty-selector">
                <button @click="qty = Math.max(1, qty - 1)" :class="{ disabled: qty <= 1 }"><i class="bi bi-dash"></i></button>
                <span class="qty-num">{{ qty }}</span>
                <button @click="qty++"><i class="bi bi-plus"></i></button>
              </div>
            </div>

            <div class="pdp-actions">
              <button class="btn-cart" @click="handleAddToCart">
                <i class="bi bi-bag-plus"></i>
                <span>Add to Cart</span>
              </button>
              <button class="btn-wish" :class="{ wished: product.wished }" @click="toggleWish(product)">
                <i :class="product.wished ? 'bi bi-heart-fill' : 'bi bi-heart'"></i>
                <span>{{ product.wished ? 'Saved' : 'Wishlist' }}</span>
              </button>
              <button class="btn-share" @click="handleShare">
                <i :class="copied ? 'bi bi-check-lg' : 'bi bi-share'"></i>
                <span>{{ copied ? 'Copied!' : 'Share' }}</span>
              </button>
            </div>

            <div class="pdp-trust">
              <div class="trust-item"><i class="bi bi-patch-check-fill"></i><span>100% Authentic</span></div>
              <div class="trust-item"><i class="bi bi-truck"></i><span>Free Shipping</span></div>
              <div class="trust-item"><i class="bi bi-arrow-repeat"></i><span>30-Day Return</span></div>
            </div>
          </div>
        </div>

        <!-- Tabs -->
        <div class="pdp-tabs-container">
          <div class="tabs-nav">
            <button v-for="t in tabs" :key="t" class="tab-btn" :class="{ active: activeTab === t }" @click="activeTab = t">{{ t }}</button>
          </div>
          <div class="tab-content">
            <div v-show="activeTab === 'Description'" class="tab-panel">
              <p>{{ product.description || product.name + ' — Premium quality ' + product.series + ' collectible figure. Made with high-grade PVC material, meticulously painted with attention to detail. Perfect for display and collection.' }}</p>
            </div>
            <div v-show="activeTab === 'Specifications'" class="tab-panel">
              <div class="specs-grid">
                <div class="spec-row"><span>Series</span><span>{{ product.series }}</span></div>
                <div class="spec-row"><span>Character</span><span>{{ product.name }}</span></div>
                <div class="spec-row"><span>Material</span><span>PVC / ABS</span></div>
                <div class="spec-row"><span>Height</span><span>{{ product.height }}</span></div>
                <div class="spec-row"><span>Rating</span><span>{{ product.rating }} / 5.0</span></div>
                <div class="spec-row"><span>Condition</span><span>Brand New</span></div>
              </div>
            </div>
            <div v-show="activeTab === 'Reviews'" class="tab-panel">
              <div class="reviews-summary-card">
                <div class="rev-big-rating">{{ product.rating }}</div>
                <div class="rev-stars-wrap">
                  <div class="stars lg"><i class="bi bi-star-fill" v-for="n in 5" :key="n" :class="{ empty: n > Math.round(product.rating) }"></i></div>
                  <p class="rev-desc">Based on verified buyers. This figure is highly rated by collectors.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Related Products -->
        <div v-if="relatedProducts.length" class="pdp-related">
          <div class="related-head">
            <h3><i class="bi bi-grid-3x3-gap"></i> You May Also Like</h3>
            <button class="view-all" @click="goBack">View All <i class="bi bi-arrow-right"></i></button>
          </div>
          <div class="related-grid">
            <div v-for="p in relatedProducts" :key="p.id" class="related-card" @click="viewProduct(p.id)">
              <div class="rc-img"><img :src="p.image" :alt="p.name" loading="lazy"></div>
              <div class="rc-info">
                <span class="rc-series">{{ p.series }}</span>
                <span class="rc-name">{{ p.name }}</span>
                <div class="rc-bottom">
                  <span class="rc-price">${{ p.price.toFixed(2) }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Recently Viewed -->
        <div v-if="recentProducts.length > 1" class="pdp-related">
          <div class="related-head">
            <h3><i class="bi bi-clock-history"></i> Recently Viewed</h3>
          </div>
          <div class="related-grid">
            <div v-for="p in recentProducts" :key="p.id" class="related-card" @click="viewProduct(p.id)">
              <div class="rc-img"><img :src="p.image" :alt="p.name" loading="lazy"></div>
              <div class="rc-info">
                <span class="rc-series">{{ p.series }}</span>
                <span class="rc-name">{{ p.name }}</span>
                <div class="rc-bottom">
                  <span class="rc-price">${{ p.price.toFixed(2) }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </template>

    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { products } from '@/data/products'
import { useCart } from '@/composables/useCart'
import { useWishlist } from '@/composables/useWishlist'
import { useToast } from '@/composables/useToast'
import {use}

const route = useRoute()
const router = useRouter()

const { addToCart } = useCart()
const { toggleWish } = useWishlist()
const { showAddToast, showToast } = useSharedToast()
const { recentProducts, addViewed } = useRecentlyViewed()

const qty = ref(1)
const activeImageIdx = ref(0)
const activeTab = ref('Description')
const notFound = ref(false)
const copied = ref(false)

const product = computed(() => {
  const id = Number(route.params.id)
  const p = products.find(p => p.id === id)
  if (!p && route.params.id) notFound.value = true
  else notFound.value = false
  return p
})

watch(product, (p) => {
  if (p) addViewed(p)
}, { immediate: true })

watch(() => route.params.id, () => {
  qty.value = 1
  activeImageIdx.value = 0
  activeTab.value = 'Description'
  window.scrollTo({ top: 0, behavior: 'smooth' })
})

const images = computed(() => {
  if (!product.value) return []
  const base = product.value.image
  return [base, base, base]
})

const activeImage = computed(() => images.value[activeImageIdx.value] || '')

const relatedProducts = computed(() => {
  if (!product.value) return []
  return products.filter(p => p.series === product.value.series && p.id !== product.value.id).slice(0, 4)
})

function badgeText(b) {
  return { new: 'New', preorder: 'Pre-Order', limited: 'Limited', sale: 'Sale' }[b] || b
}

function stockIcon(cls) {
  return { 'in': 'bi bi-check-circle-fill', 'low': 'bi bi-exclamation-circle-fill', 'pre': 'bi bi-clock-fill' }[cls] || 'bi bi-clock-fill'
}

function handleAddToCart() {
  for (let i = 0; i < qty.value; i++) addToCart(product.value)
  showAddToast(`${qty.value}x ${product.value.name} added to cart`)
}

function handleShare() {
  navigator.clipboard.writeText(window.location.href).then(() => {
    copied.value = true
    showToast('Link copied to clipboard!', 'bi bi-clipboard-check', 'var(--green)')
    setTimeout(() => copied.value = false, 2000)
  })
}

function viewProduct(id) {
  router.push(`/product/${id}`)
}

function goBack() {
  router.push('/')
  setTimeout(() => {
    const el = document.getElementById('products')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, 200)
}
</script>

<style scoped>
.pdp-page { background: var(--bg2); min-height: 70vh; padding: 40px 0 80px; }
.pdp-inner { max-width: 1200px; margin: 0 auto; padding: 0 20px; }

.breadcrumbs { display: flex; align-items: center; gap: 8px; margin-bottom: 14px; font-size: .72rem; color: var(--text3); }
.breadcrumbs button { background: none; border: none; color: var(--text3); font-size: .72rem; cursor: pointer; font-family: inherit; transition: color .2s; padding: 0; }
.breadcrumbs button:hover { color: var(--indigo); }
.breadcrumbs i { font-size: .45rem; }
.breadcrumbs span:last-child { color: var(--text); font-weight: 600; }

.back-btn { display: inline-flex; align-items: center; gap: 8px; padding: 10px 20px; border-radius: 10px; border: 1px solid var(--border); background: var(--bg); color: var(--text2); font-size: .78rem; font-weight: 600; cursor: pointer; transition: all .25s; font-family: inherit; margin-bottom: 28px; }
.back-btn:hover { border-color: var(--indigo); color: var(--indigo); background: var(--indigo-ll); }

.pdp-center { text-align: center; padding: 80px 20px; }
.pdp-center i { font-size: 3.5rem; color: var(--text3); opacity: .15; display: block; margin-bottom: 16px; }
.pdp-center h3 { font-size: 1.2rem; font-weight: 700; margin-bottom: 8px; }
.pdp-center p { color: var(--text3); margin-bottom: 24px; }
.loading-spinner { width: 40px; height: 40px; border: 3px solid var(--border); border-top-color: var(--indigo); border-radius: 50%; animation: spin .6s linear infinite; margin: 0 auto; }
@keyframes spin { to { transform: rotate(360deg); } }

.pdp-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-bottom: 50px; }

.pdp-gallery {}
.gallery-main {
  position: relative; aspect-ratio: 1/1; border-radius: 16px; overflow: hidden;
  background: var(--bg); border: 1px solid var(--border); margin-bottom: 16px;
}
.gallery-main img { width: 100%; height: 100%; object-fit: cover; object-position: center 15%; }
.gallery-badge {
  position: absolute; top: 16px; left: 16px; padding: 5px 14px; border-radius: 6px;
  font-size: .62rem; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; z-index: 2;
}
.gallery-badge.new { background: var(--indigo); color: #fff; }
.gallery-badge.limited { background: var(--yellow); color: #000; }
.gallery-badge.sale { background: var(--red); color: #fff; }
.gallery-badge.preorder { background: var(--purple); color: #fff; }
.gallery-thumbs { display: flex; gap: 10px; }
.thumb {
  width: 72px; height: 72px; border-radius: 10px; overflow: hidden; cursor: pointer;
  border: 2px solid var(--border); transition: all .25s; background: var(--bg);
}
.thumb img { width: 100%; height: 100%; object-fit: cover; }
.thumb:hover { border-color: var(--text3); }
.thumb.active { border-color: var(--indigo); box-shadow: 0 0 0 2px var(--indigo-ll); }

.pdp-info {}
.pdp-series { font-size: .65rem; color: var(--indigo); text-transform: uppercase; letter-spacing: .12em; font-weight: 600; margin-bottom: 8px; }
.pdp-name { font-size: 1.8rem; font-weight: 800; letter-spacing: -.02em; line-height: 1.2; margin-bottom: 14px; }

.pdp-rating { display: flex; align-items: center; gap: 10px; margin-bottom: 18px; flex-wrap: wrap; }
.stars { display: flex; gap: 2px; font-size: .82rem; }
.stars i { color: #f59e0b; }
.stars i.empty { color: var(--border); }
.stars.lg { font-size: 1.1rem; }
.rating-num { font-size: .88rem; font-weight: 700; }
.rating-meta { display: flex; align-items: center; gap: 6px; font-size: .7rem; color: var(--text3); }
.rating-meta i { font-size: .6rem; }
.meta-dot { width: 3px; height: 3px; border-radius: 50%; background: var(--text3); display: inline-block; }

.pdp-price-block { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; flex-wrap: wrap; }
.pdp-price { font-size: 1.6rem; font-weight: 800; }
.pdp-price.sale { color: var(--red); }
.pdp-old-price { font-size: 1rem; color: var(--text3); text-decoration: line-through; }
.pdp-discount {
  padding: 4px 10px; border-radius: 6px; background: rgba(239,68,68,.1);
  border: 1px solid rgba(239,68,68,.2); color: var(--red); font-size: .68rem;
  font-weight: 700; text-transform: uppercase;
}

.pdp-stock {
  display: inline-flex; align-items: center; gap: 6px; font-size: .72rem; font-weight: 600;
  text-transform: uppercase; letter-spacing: .04em; padding: 6px 14px; border-radius: 6px; margin-bottom: 4px;
}
.pdp-stock.in { color: var(--green); background: var(--green-ll); }
.pdp-stock.low { color: var(--yellow); background: var(--yellow-ll); }
.pdp-stock.pre { color: var(--purple); background: var(--purple-ll); }
.pdp-stock i { font-size: .65rem; }
.stock-warn { font-weight: 400; text-transform: none; opacity: .7; }

.pdp-divider { height: 1px; background: var(--border); margin: 20px 0; }

.pdp-qty-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 20px; }
.qty-label { font-size: .78rem; font-weight: 600; color: var(--text2); }
.qty-selector {
  display: flex; border: 1px solid var(--border); border-radius: 10px; overflow: hidden; background: var(--bg);
}
.qty-selector button {
  width: 40px; height: 40px; background: none; border: none; color: var(--text2); cursor: pointer;
  font-size: .85rem; transition: all .2s; display: flex; align-items: center; justify-content: center;
}
.qty-selector button:hover { background: var(--indigo-ll); color: var(--indigo); }
.qty-selector button.disabled { opacity: .3; pointer-events: none; }
.qty-num {
  width: 48px; text-align: center; font-size: .9rem; font-weight: 700;
  border-left: 1px solid var(--border); border-right: 1px solid var(--border); line-height: 40px;
}

.pdp-actions { display: flex; gap: 10px; margin-bottom: 24px; flex-wrap: wrap; }
.btn-cart {
  flex: 1; padding: 14px 28px; border-radius: 12px; background: var(--indigo); color: #fff;
  border: none; font-size: .82rem; font-weight: 700; text-transform: uppercase; letter-spacing: .03em;
  cursor: pointer; transition: all .25s; font-family: inherit;
  display: flex; align-items: center; justify-content: center; gap: 8px;
}
.btn-cart:hover { background: var(--indigo-l); }
.btn-wish, .btn-share {
  padding: 14px 16px; border-radius: 12px; border: 1px solid var(--border); background: var(--bg);
  color: var(--text2); font-size: .78rem; font-weight: 700; text-transform: uppercase;
  letter-spacing: .03em; cursor: pointer; transition: all .25s; font-family: inherit;
  display: flex; align-items: center; gap: 6px; white-space: nowrap;
}
.btn-wish:hover { border-color: var(--pink); color: var(--pink); }
.btn-wish.wished { border-color: var(--pink); background: rgba(236,72,153,.08); color: var(--pink); }
.btn-share:hover { border-color: var(--text); color: var(--text); }

.pdp-trust {
  display: flex; gap: 16px; flex-wrap: wrap; padding: 16px;
  border-radius: 12px; background: rgba(255,255,255,.02); border: 1px solid var(--border);
}
.trust-item {
  display: flex; align-items: center; gap: 6px; font-size: .68rem; font-weight: 600;
  color: var(--text3); text-transform: uppercase; letter-spacing: .04em;
}
.trust-item i { color: var(--green); font-size: .75rem; }

/* Tabs */
.pdp-tabs-container {
  margin-bottom: 50px; background: var(--bg); border: 1px solid var(--border);
  border-radius: 16px; overflow: hidden;
}
.tabs-nav {
  display: flex; border-bottom: 1px solid var(--border);
}
.tab-btn {
  padding: 16px 24px; background: none; border: none;
  border-bottom: 2px solid transparent; color: var(--text3);
  font-size: .82rem; font-weight: 600; cursor: pointer;
  transition: all .2s; font-family: inherit; margin-bottom: -1px;
}
.tab-btn:hover { color: var(--text); }
.tab-btn.active { color: var(--indigo); border-bottom-color: var(--indigo); }
.tab-content { padding: 24px; font-size: .88rem; color: var(--text2); line-height: 1.7; }

.specs-grid { display: grid; grid-template-columns: 160px 1fr; gap: 0; }
.spec-row {
  padding: 12px 16px; border-bottom: 1px solid var(--border);
}
.spec-row:last-child { border-bottom: none; }
.spec-row span:first-child { font-weight: 600; color: var(--text); font-size: .82rem; }
.spec-row span:last-child { color: var(--text3); font-size: .82rem; }

.reviews-summary-card {
  display: flex; align-items: center; gap: 32px; padding: 20px;
  background: var(--bg2); border: 1px solid var(--border); border-radius: 12px;
}
.rev-big-rating { font-size: 3rem; font-weight: 800; color: var(--indigo); line-height: 1; }
.rev-desc { color: var(--text3); font-size: .82rem; margin-top: 8px; }

/* Related & Recent */
.pdp-related { padding-top: 40px; border-top: 1px solid var(--border); margin-bottom: 40px; }
.related-head {
  display: flex; align-items: center; justify-content: space-between; margin-bottom: 24px;
}
.related-head h3 {
  font-size: 1.2rem; font-weight: 700; display: flex; align-items: center; gap: 10px;
}
.related-head h3 i { color: var(--indigo); font-size: 1.1rem; }
.view-all {
  background: none; border: none; color: var(--indigo); font-size: .78rem; font-weight: 600;
  cursor: pointer; font-family: inherit; display: flex; align-items: center; gap: 6px; padding: 0;
}
.view-all:hover { text-decoration: underline; }

.related-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px;
}
.related-card {
  background: var(--bg); border: 1px solid var(--border); border-radius: 12px;
  overflow: hidden; cursor: pointer; transition: all .3s;
}
.related-card:hover {
  border-color: var(--border2); transform: translateY(-3px); box-shadow: var(--sh-lg);
}
.rc-img { aspect-ratio: 1/1; overflow: hidden; background: var(--bg2); }
.rc-img img {
  width: 100%; height: 100%; object-fit: cover; transition: transform .4s;
}
.related-card:hover .rc-img img { transform: scale(1.05); }
.rc-info { padding: 12px; }
.rc-series {
  font-size: .55rem; color: var(--indigo); text-transform: uppercase;
  letter-spacing: .08em; font-weight: 600;
}
.rc-name {
  font-size: .78rem; font-weight: 700; margin: 2px 0 6px;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; display: block;
}
.rc-bottom { display: flex; align-items: center; justify-content: space-between; }
.rc-price { font-size: .82rem; font-weight: 700; }
.rc-price.sale { color: var(--red); }

.btn-primary {
  padding: 12px 24px; border-radius: 10px; background: var(--indigo); color: #fff;
  border: none; font-size: .78rem; font-weight: 700; cursor: pointer;
  transition: all .25s; font-family: inherit;
  display: inline-flex; align-items: center; gap: 8px;
}
.btn-primary:hover { background: var(--indigo-l); }

@media (max-width: 768px) {
  .pdp-layout { grid-template-columns: 1fr; gap: 28px; }
  .pdp-name { font-size: 1.4rem; }
  .pdp-price { font-size: 1.3rem; }
  .pdp-actions { flex-direction: column; }
  .btn-cart { width: 100%; justify-content: center; }
  .pdp-trust { flex-direction: column; gap: 10px; }
  .related-grid { grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; }
  .reviews-summary-card {
    flex-direction: column; align-items: flex-start; gap: 16px;
  }
}
</style>