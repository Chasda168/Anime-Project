<template>
  <div class="p-card" @click="$emit('quick-view', product)">
    <div class="p-card-img">
      <img :src="product.image" :alt="product.name" loading="lazy">
      <span v-if="product.badge" class="p-badge" :class="product.badge">{{ badgeText(product.badge) }}</span>
      
      <button class="p-wish" :class="{ wished: product.wished }" @click.stop="handleWish(product)">
        <i :class="product.wished ? 'bi bi-heart-fill' : 'bi bi-heart'"></i>
      </button>

      <div class="p-card-acts">
        <button class="p-act add" @click.stop="$emit('add-to-cart', product)"><i class="bi bi-bag-plus"></i> Add</button>
        <button class="p-act view" @click.stop="$emit('quick-view', product)"><i class="bi bi-eye"></i></button>
      </div>
    </div>
    <div class="p-card-info">
      <div class="p-card-series">{{ product.series }}</div>
      <router-link :to="'/product/' + product.id" class="p-card-name" @click.stop>{{ product.name }}</router-link>
      <div class="p-card-price">
        <span class="p-card-pr" :class="{ sale: product.oldPrice }">${{ product.price.toFixed(2) }}</span>
        <span class="p-card-pr-was" v-if="product.oldPrice">${{ product.oldPrice.toFixed(2) }}</span>
      </div>
      <div class="p-card-meta">
        <span><i class="bi bi-star-fill" style="color:#f59e0b;"></i> {{ product.rating }}</span>
        <span><i class="bi bi-rulers"></i> {{ product.height }}</span>
      </div>
      <div class="p-card-stock" :class="product.stockClass">
        <i :class="product.stockClass === 'in' ? 'bi bi-check-circle-fill' : product.stockClass === 'low' ? 'bi bi-exclamation-circle-fill' : 'bi bi-clock-fill'" style="font-size:.55rem;"></i>
        {{ product.stockText }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { useWishlist } from '@/composables/useWishlist'

const props = defineProps({
  product: { type: Object, required: true }
})

defineEmits(['add-to-cart', 'quick-view'])

const { toggleWish } = useWishlist()

// toggleWish inside useWishlist already fires the toast
// so we just call it here, nothing else needed
function handleWish(product) {
  toggleWish(product)
}

function badgeText(b) {
  return { new: 'New', preorder: 'Pre-Order', limited: 'Limited', sale: 'Sale' }[b] || b
}
</script>

<style scoped>
.p-card {
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  overflow: hidden;
  transition: all .4s;
  cursor: pointer;
  box-shadow: var(--sh);
}
.p-card:hover {
  border-color: var(--border2);
  transform: translateY(-4px);
  box-shadow: var(--sh-lg);
}
.p-card-img {
  position: relative;
  overflow: hidden;
  aspect-ratio: 1/1.15;
  background: var(--bg2);
}
.p-card-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 15%;
  transition: transform .5s;
}
.p-card:hover .p-card-img img {
  transform: scale(1.06);
}
.p-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 3px 10px;
  border-radius: 5px;
  font-size: .58rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .04em;
}
.p-badge.new { background: var(--indigo); color: #fff; }
.p-badge.limited { background: var(--yellow); color: #000; }
.p-badge.sale { background: var(--red); color: #fff; }
.p-badge.preorder { background: var(--purple); color: #fff; }
.p-wish {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: rgba(255,255,255,.92);
  backdrop-filter: blur(6px);
  border: 1px solid var(--border);
  color: var(--text3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: .85rem;
  cursor: pointer;
  transition: all .3s;
  opacity: 0;
  transform: scale(.8);
  box-shadow: var(--sh);
}
.p-card:hover .p-wish {
  opacity: 1;
  transform: scale(1);
}
.p-wish:hover { color: var(--pink); border-color: var(--pink); }
.p-wish.wished {
  color: var(--pink);
  opacity: 1;
  transform: scale(1);
  background: var(--pink-ll);
  border-color: var(--pink);
}
.p-card-acts {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 10px;
  display: flex;
  gap: 8px;
  transform: translateY(100%);
  transition: transform .35s;
  background: linear-gradient(to top, rgba(255,255,255,.95) 60%, transparent);
}
.p-card:hover .p-card-acts {
  transform: translateY(0);
}
.p-act {
  flex: 1;
  padding: 9px;
  border-radius: 7px;
  border: none;
  font-size: .68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .03em;
  cursor: pointer;
  transition: all .25s;
  font-family: inherit;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  box-shadow: var(--sh);
}
.p-act.add { background: var(--indigo); color: #fff; }
.p-act.add:hover { background: var(--indigo-l); }
.p-act.view { background: var(--bg); color: var(--text); border: 1px solid var(--border); }
.p-act.view:hover { border-color: var(--indigo); color: var(--indigo); }
.p-card-info {
  padding: 16px;
}
.p-card-series {
  font-size: .6rem;
  color: var(--indigo);
  text-transform: uppercase;
  letter-spacing: .1em;
  font-weight: 600;
  margin-bottom: 3px;
}
.p-card-name {
  font-size: .85rem;
  font-weight: 700;
  margin-bottom: 6px;
  line-height: 1.35;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-decoration: none;
  color: var(--text);
  transition: color .2s;
}
a.p-card-name:hover {
  color: var(--indigo);
}
.p-card-price {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}
.p-card-pr {
  font-size: .95rem;
  font-weight: 800;
}
.p-card-pr.sale { color: var(--red); }
.p-card-pr-was {
  font-size: .78rem;
  color: var(--text3);
  text-decoration: line-through;
}
.p-card-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: .66rem;
  color: var(--text3);
}
.p-card-meta i {
  font-size: .58rem;
}
.p-card-stock {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: .6rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: .04em;
  margin-top: 8px;
  padding: 3px 10px;
  border-radius: 4px;
}
.p-card-stock.in { color: var(--green); background: var(--green-ll); }
.p-card-stock.low { color: var(--yellow); background: var(--yellow-ll); }
.p-card-stock.pre { color: var(--purple); background: var(--purple-ll); }

@media (max-width: 767px) {
  .p-card-img {
    aspect-ratio: 1/1;
  }
  .p-card-name {
    -webkit-line-clamp: 1;
  }
}
</style>