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
        <div class="cat-nav hide-mobile" style="display:flex;gap:2px;flex:1;justify-content:center;">
          <button v-for="c in navCategories" :key="c.name" class="cat-nav-btn" :class="{ active: activeCat === c.name.toLowerCase() }" @click="$emit('set-cat', c.name.toLowerCase())">
            {{ c.name }}
            <span v-if="c.hot" class="hot-dot"></span>
          </button>
        </div>
        <div class="nav-tools" style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
          <div class="nav-search hide-mobile" style="display:flex;align-items:center;gap:8px;background:var(--bg2);border:1px solid var(--border);border-radius:10px;padding:0 14px;height:40px;width:220px;">
            <i class="bi bi-search" style="color:var(--text3);font-size:.9rem;"></i>
            <input type="text" placeholder="Search figures..." :value="search" @input="$emit('update:search', $event.target.value)" style="background:none;border:none;outline:none;color:var(--text);font-size:.82rem;font-family:inherit;width:100%;">
          </div>
          <button class="nav-btn" @click="$router.push('/wishlist')"><i class="bi bi-heart"></i></button>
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
import { navCategories } from '@/data/categories'

defineProps({
  search: { type: String, default: '' },
  activeCat: { type: String, default: 'all' }
})

defineEmits(['update:search', 'set-cat'])

const { scrolled } = useScroll()
const { cartCount } = useCart()
</script>

<style scoped>
.main-nav { position: sticky; top: 0; z-index: 9990; background: var(--bg); border-bottom: 1px solid var(--border); transition: box-shadow .3s; }
.main-nav.scrolled { box-shadow: var(--sh-lg); }
.nav-inner { display: flex; align-items: center; height: 68px; gap: 20px; }
.brand { display: flex; align-items: center; gap: 10px; text-decoration: none; flex-shrink: 0; }
.brand-ico { width: 44px; height: 44px; border-radius: 12px; background: var(--grad1); display: flex; align-items: center; justify-content: center; color: #fff; font-size: 1.2rem; box-shadow: 0 4px 16px rgba(79,70,229,.3); }
.brand-txt { line-height: 1.05; }
.brand-name { font-size: 1.05rem; font-weight: 900; letter-spacing: -.03em; text-transform: uppercase; color: var(--text); }
.brand-name span { background: var(--grad1); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
.brand-sub { font-size: .48rem; font-weight: 500; letter-spacing: .15em; text-transform: uppercase; color: var(--text3); }
.cat-nav-btn { color: var(--text2) !important; font-size: .75rem; font-weight: 600; padding: 8px 16px !important; border: none; background: none; cursor: pointer; font-family: inherit; text-transform: uppercase; letter-spacing: .02em; transition: all .2s; border-radius: 6px; position: relative; white-space: nowrap; }
.cat-nav-btn:hover, .cat-nav-btn.active { color: var(--indigo) !important; background: var(--indigo-ll); }
.hot-dot { position: absolute; top: 6px; right: 6px; width: 6px; height: 6px; border-radius: 50%; background: var(--red); }
.nav-btn { width: 40px; height: 40px; border-radius: 10px; border: 1px solid var(--border); background: var(--bg); color: var(--text2); display: flex; align-items: center; justify-content: center; font-size: 1rem; cursor: pointer; transition: all .25s; position: relative; }
.nav-btn:hover { border-color: var(--indigo); color: var(--indigo); background: var(--indigo-ll); }
.nav-badge { position: absolute; top: -5px; right: -5px; min-width: 18px; height: 18px; border-radius: 9px; background: var(--indigo); color: #fff; font-size: .6rem; font-weight: 800; display: flex; align-items: center; justify-content: center; padding: 0 5px; opacity: 0; transform: scale(.5); transition: all .3s; }
.nav-badge.show { opacity: 1; transform: scale(1); }
</style>