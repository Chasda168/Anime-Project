
<template>
  <section id="products" class="sec">
    <div class="container-main">
      <div class="welcome-banner reveal" v-if="loggedInUser">
        <div class="welcome-banner-left" style="display:flex;align-items:center;gap:12px;">
          <div class="welcome-ava">{{ loggedInUser.name.charAt(0).toUpperCase() }}</div>
          <div class="welcome-txt">Welcome back, <span>{{ loggedInUser.name }}</span>! Ready to find your next figure?</div>
        </div>
        <button class="fg-link" @click="openAuth('profile')">My Account <i class="bi bi-arrow-right"></i></button>
      </div>
      <div class="sec-head reveal">
        <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;">
          <div class="sec-title"><i class="bi bi-shop"></i> Our Products</div>
          <div class="p-tabs" style="display:flex;gap:4px;flex-wrap:wrap;">
            <button v-for="t in tabs" :key="t" class="p-tab" :class="{ active: activeTab === t }" @click="$emit('update:activeTab', t)">{{ tabLabel(t) }}</button>
          </div>
        </div>
        <select :value="sort" @change="$emit('update:sort', $event.target.value)" class="sort-select">
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
      <div class="p-grid" v-if="filteredProducts.length">
        <ProductCard v-for="(p, i) in filteredProducts" :key="p.id" :product="p" class="reveal" :class="'rd' + ((i % 5) + 1)" @add-to-cart="handleAdd" @toggle-wish="handleWish" @quick-view="$emit('quick-view', $event)" />
      </div>
      <div v-else class="empty-state reveal">
        <i class="bi bi-search"></i>
        <p>No products found matching your criteria.</p>
        <button class="btn-outline" style="display:inline-flex;margin-top:12px;" @click="$emit('reset')"><i class="bi bi-arrow-counterclockwise"></i> Reset Filters</button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useAuth } from '@/composables/useAuth'
import { useCart } from '@/composables/useCart'
import { useToast } from '@/composables/useToast'
import ProductCard from './ProductCard.vue'

const props = defineProps({
  products: { type: Array, required: true },
  search: { type: String, default: '' },
  activeCat: { type: String, default: 'all' },
  activeTab: { type: String, default: 'all' },
  sort: { type: String, default: 'featured' }
})

defineEmits(['update:activeTab', 'update:sort', 'quick-view', 'reset'])

const { loggedInUser, openAuth } = useAuth()
const { addToCart } = useCart()
const { showAddToast, showToast } = useToast()

const tabs = ['all', 'new', 'best-sellers', 'on-sale']

function tabLabel(t) {
  return { all: 'All', new: 'New', 'best-sellers': 'Best Sellers', 'on-sale': 'On Sale' }[t] || t
}

const filteredProducts = computed(() => {
  let list = [...props.products]
  if (props.activeCat !== 'all') list = list.filter(p => p.category.toLowerCase() === props.activeCat)
  if (props.search.trim()) {
    const q = props.search.toLowerCase()
    list = list.filter(p => p.name.toLowerCase().includes(q) || p.series.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
  }
  if (props.activeTab === 'new') list = list.filter(p => p.badge === 'new')
  else if (props.activeTab === 'best-sellers') list = list.filter(p => p.bestSeller)
  else if (props.activeTab === 'on-sale') list = list.filter(p => p.oldPrice)
  switch (props.sort) {
    case 'price-asc': list.sort((a, b) => a.price - b.price); break
    case 'price-desc': list.sort((a, b) => b.price - a.price); break
    case 'rating': list.sort((a, b) => b.rating - a.rating); break
  }
  return list
})

function handleAdd(product) {
  const msg = addToCart(product)
  showAddToast(msg)
}

function handleWish(product) {
  product.wished = !product.wished
  showToast(product.wished ? 'Added to wishlist' : 'Removed from wishlist', 'bi bi-heart-fill', product.wished ? 'var(--pink)' : 'var(--text3)')
}
</script>

<style scoped>
.p-tabs { display: flex; gap: 4px; flex-wrap: wrap; }
.p-tab { padding: 8px 22px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text2); font-size: .74rem; font-weight: 600; cursor: pointer; transition: all .25s; font-family: inherit; text-transform: uppercase; letter-spacing: .02em; }
.p-tab:hover { border-color: var(--indigo); color: var(--indigo); }
.p-tab.active { background: var(--indigo); color: #fff; border-color: var(--indigo); }
.sort-select { background: var(--bg); border: 1px solid var(--border); border-radius: 8px; padding: 8px 14px; color: var(--text); font-size: .72rem; font-family: inherit; outline: none; cursor: pointer; }
.p-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(255px, 1fr)); gap: 18px; }
.empty-state { text-align: center; padding: 60px 20px; }
.empty-state i { font-size: 2.5rem; color: var(--text3); opacity: .3; display: block; margin-bottom: 12px; }
.empty-state p { color: var(--text3); font-size: .95rem; }
.welcome-banner { background: var(--indigo-ll); border: 1px solid rgba(79,70,229,.15); border-radius: var(--r-lg); padding: 16px 24px; display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 20px; animation: fadeUp .4s ease; }
.welcome-ava { width: 42px; height: 42px; border-radius: 50%; background: var(--grad1); display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 800; font-size: .9rem; flex-shrink: 0; }
.welcome-txt { font-size: .88rem; color: var(--text); font-weight: 600; }
.welcome-txt span { color: var(--indigo); }
.fg-link { font-size: .78rem; color: var(--indigo); text-decoration: none; font-weight: 600; cursor: pointer; background: none; border: none; font-family: inherit; padding: 0; white-space: nowrap; }
.fg-link:hover { text-decoration: underline; }
@keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
</style>
