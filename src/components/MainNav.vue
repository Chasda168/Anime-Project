<template>
  <nav class="main-nav" :class="{ scrolled: scrolled }">
    <div class="container-main">
      <div class="nav-inner">
        <a href="/" class="brand" @click.prevent="$router.push('/')">
          <div class="brand-ico"><i class="bi bi-box-seam-fill"></i></div>
          <div class="brand-txt">
            <div class="brand-name">FIGURE <span>VAULT</span></div>
            <div class="brand-sub">Premium Anime Figures</div>
          </div>
        </a>
        
        <div class="cat-nav hide-mobile">
          <button 
            v-for="c in navCategories" 
            :key="c.name" 
            class="cat-nav-btn" 
            :class="{ active: activeCat === c.name.toLowerCase() }" 
            @click="$emit('set-cat', c.name.toLowerCase())"
          >
            {{ c.name }}
            <span v-if="c.hot" class="hot-dot"></span>
          </button>
        </div>

        <div class="nav-tools hide-mobile">
          <div class="nav-search">
            <i class="bi bi-search"></i>
            <input 
              type="text" 
              placeholder="Search figures..." 
              :value="search" 
              @input="$emit('update:search', $event.target.value)"
            >
          </div>
          
          <button class="nav-btn" @click="$router.push('/orders')">
            <i class="bi bi-receipt-cutoff"></i>
            <span class="nav-badge order-badge" :class="{ show: orderCount > 0 }" v-if="orderCount > 0">{{ orderCount }}</span>
          </button>

          <button class="nav-btn" @click="$router.push('/wishlist')">
            <i :class="wishlistCount > 0 ? 'bi bi-heart-fill' : 'bi bi-heart'" :style="wishlistCount > 0 ? 'color: var(--pink)' : ''"></i>
            <span class="nav-badge wish-badge" :class="{ show: wishlistCount > 0 }" v-if="wishlistCount > 0">{{ wishlistCount }}</span>
          </button>

          <button class="nav-btn" @click="$router.push('/cart')">
            <i class="bi bi-bag-fill"></i>
            <span class="nav-badge" :class="{ show: cartCount > 0 }" v-if="cartCount > 0">{{ cartCount }}</span>
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useScroll } from '@/composables/useScroll'
import { useCart } from '@/composables/useCart'
import { useWishlist } from '@/composables/useWishlist'
import { useOrderHistory } from '@/composables/useOrderHistory'
import { navCategories } from '@/data/categories'

defineProps({
  search: { type: String, default: '' },
  activeCat: { type: String, default: 'all' }
})

defineEmits(['update:search', 'set-cat'])

const { scrolled } = useScroll()
const { cartCount } = useCart()
const { wishlistCount } = useWishlist()
const { orderCount } = useOrderHistory()
</script>

<style scoped>
.main-nav { 
  position: sticky; 
  top: 0; 
  z-index: 9990; 
  background: var(--bg); 
  border-bottom: 1px solid var(--border); 
  transition: box-shadow .3s; 
}
.main-nav.scrolled { box-shadow: var(--sh-lg); }
.nav-inner { display: flex; align-items: center; height: 68px; gap: 24px; }

.brand { display: flex; align-items: center; gap: 10px; text-decoration: none; flex-shrink: 0; }
.brand-ico { width: 44px; height: 44px; border-radius: 12px; background: var(--grad1); display: flex; align-items: center; justify-content: center; color: #fff; font-size: 1.2rem; box-shadow: 0 4px 16px rgba(79,70,229,.3); }
.brand-txt { line-height: 1.05; }
.brand-name { font-size: 1.05rem; font-weight: 900; letter-spacing: -.03em; text-transform: uppercase; color: var(--text); }
.brand-name span { background: var(--grad1); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
.brand-sub { font-size: .48rem; font-weight: 500; letter-spacing: .15em; text-transform: uppercase; color: var(--text3); }

.cat-nav { 
  display: flex; 
  gap: 4px; 
  flex: 1; 
  justify-content: center; 
}

.cat-nav-btn { 
  position: relative;
  color: var(--text2); 
  font-size: .75rem; 
  font-weight: 600; 
  padding: 8px 18px; 
  border: none; 
  background: none; 
  cursor: pointer; 
  font-family: inherit; 
  text-transform: uppercase; 
  letter-spacing: .03em; 
  transition: all .25s; 
  border-radius: 8px;
  white-space: nowrap; 
}

.cat-nav-btn:hover { 
  color: var(--indigo); 
  background: var(--indigo-ll); 
}

.cat-nav-btn.active { 
  color: var(--indigo); 
  background: var(--indigo-ll); 
}

.cat-nav-btn.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 20px;
  height: 2px;
  background: var(--indigo);
  border-radius: 2px;
}

.hot-dot { 
  position: absolute; 
  top: 5px; right: 5px; 
  width: 6px; height: 6px; 
  border-radius: 50%; 
  background: var(--red); 
  animation: hotPulse 2s ease-in-out infinite;
}

@keyframes hotPulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: .6; transform: scale(1.3); }
}

.nav-tools { 
  display: flex; 
  align-items: center; 
  gap: 8px; 
  flex-shrink: 0; 
}

.nav-search { 
  display: flex; 
  align-items: center; 
  gap: 8px; 
  background: var(--bg2); 
  border: 1px solid var(--border); 
  border-radius: 10px; 
  padding: 0 14px; 
  height: 40px; 
  width: 220px;
  transition: border-color .25s;
}

.nav-search:focus-within {
  border-color: var(--indigo);
}

.nav-search i { color: var(--text3); font-size: .9rem; }

.nav-search input { 
  background: none; 
  border: none; 
  outline: none; 
  color: var(--text); 
  font-size: .82rem; 
  font-family: inherit; 
  width: 100%; 
}

.nav-btn { 
  width: 40px; height: 40px; 
  border-radius: 10px; 
  border: 1px solid var(--border); 
  background: var(--bg); 
  color: var(--text2); 
  display: flex; 
  align-items: center; 
  justify-content: center; 
  font-size: 1rem; 
  cursor: pointer; 
  transition: all .25s; 
  position: relative; 
}

.nav-btn:hover { 
  border-color: var(--indigo); 
  color: var(--indigo); 
  background: var(--indigo-ll); 
}

.nav-badge { 
  position: absolute; 
  top: -5px; right: -5px; 
  min-width: 18px; height: 18px; 
  border-radius: 9px; 
  background: var(--indigo); 
  color: #fff; 
  font-size: .6rem; 
  font-weight: 800; 
  display: flex; 
  align-items: center; 
  justify-content: center; 
  padding: 0 5px; 
  opacity: 0; 
  transform: scale(.5); 
  transition: all .3s cubic-bezier(.4,0,.2,1); 
  border: 2px solid var(--bg); 
}

.nav-badge.show { opacity: 1; transform: scale(1); }
.wish-badge { background: var(--pink, #ec4899); }
.order-badge { background: var(--green, #10b981); }

@media (max-width: 991px) {
  .hide-mobile { display: none !important; }
  .nav-inner { justify-content: space-between; }
}
</style>