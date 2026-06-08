<template>
  <div class="qm-ov" :class="{ open: qvOpen }" @click.self="qvOpen = false">
    <div class="qm-box" v-if="qvProduct">
      <button class="qm-x" @click="qvOpen = false">
        <i class="bi bi-x-lg"></i>
      </button>
      <div class="qm-img">
        <img :src="qvProduct.image" :alt="qvProduct.name">
      </div>
      <div class="qm-det">
        <div class="qm-series">{{ qvProduct.series }}</div>
        <div class="qm-name">{{ qvProduct.name }}</div>
        <div class="qm-price">
          ${{ qvProduct.price.toFixed(2) }}
          <span class="was" v-if="qvProduct.oldPrice">
            ${{ qvProduct.oldPrice.toFixed(2) }}
          </span>
        </div>
        <p class="qm-desc">{{ qvProduct.description }}</p>
        <div class="qm-specs">
          <div class="spec-row">
            <span class="spec-label">Height</span>
            <span class="spec-value">{{ qvProduct.height }}</span>
          </div>
          <div class="spec-row">
            <span class="spec-label">Material</span>
            <span class="spec-value">{{ qvProduct.material }}</span>
          </div>
          <div class="spec-row">
            <span class="spec-label">Manufacturer</span>
            <span class="spec-value">{{ qvProduct.maker }}</span>
          </div>
          <div class="spec-row">
            <span class="spec-label">Rating</span>
            <span class="spec-value" style="color:#f59e0b;">
              <i class="bi bi-star-fill" style="font-size:.65rem;"></i>
              {{ qvProduct.rating }} ({{ qvProduct.reviews }})
            </span>
          </div>
          <div class="spec-row">
            <span class="spec-label">Availability</span>
            <span class="spec-value">
              <span class="p-card-stock" :class="qvProduct.stockClass" style="margin:0;">
                <i
                  :class="qvProduct.stockClass === 'in' ? 'bi bi-check-circle-fill' : qvProduct.stockClass === 'low' ? 'bi bi-exclamation-circle-fill' : 'bi bi-clock-fill'"
                  style="font-size:.55rem;"
                ></i>
                {{ qvProduct.stockText }}
              </span>
            </span>
          </div>
        </div>
        <div class="qm-acts">
          <button class="hb-p" @click="handleAdd">
            <i class="bi bi-bag-plus"></i> <span>Add to Cart</span>
          </button>
          <button
            class="hb-s"
            style="border-color:var(--border);color:var(--text);padding:14px 18px;"
            @click="handleWish"
          >
            <i
              :class="qvProduct.wished ? 'bi bi-heart-fill' : 'bi bi-heart'"
              :style="{ color: qvProduct.wished ? 'var(--pink)' : '' }"
            ></i>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useCart } from '@/composables/useCart'
import { useToast } from '@/composables/useToast'

const qvOpen = ref(false)
const qvProduct = ref(null)
const { addToCart } = useCart()
const { showAddToast, showToast } = useToast()

function open(product) {
  qvProduct.value = product
  qvOpen.value = true
}

function handleAdd() {
  if (!qvProduct.value) return
  const msg = addToCart(qvProduct.value)
  showAddToast(msg)
  qvOpen.value = false
}

function handleWish() {
  if (!qvProduct.value) return
  qvProduct.value.wished = !qvProduct.value.wished
  showToast(
    qvProduct.value.wished ? 'Added to wishlist' : 'Removed from wishlist',
    'bi bi-heart-fill',
    qvProduct.value.wished ? 'var(--pink)' : 'var(--text3)'
  )
}

defineExpose({ open })
</script>

<style scoped>
.qm-ov {
  position: fixed; inset: 0; z-index: 9997;
  background: rgba(0,0,0,.3); backdrop-filter: blur(6px);
  display: flex; align-items: center; justify-content: center;
  padding: 20px; opacity: 0; visibility: hidden; transition: all .3s;
}
.qm-ov.open { opacity: 1; visibility: visible; }
.qm-box {
  background: var(--bg); border: 1px solid var(--border);
  border-radius: 18px; max-width: 860px; width: 100%;
  max-height: 90vh; overflow-y: auto;
  display: flex; transform: scale(.95) translateY(20px);
  transition: transform .4s cubic-bezier(.4,0,.2,1);
  position: relative; box-shadow: var(--sh-xl);
}
.qm-ov.open .qm-box { transform: scale(1) translateY(0); }
.qm-img {
  width: 42%; min-height: 380px; overflow: hidden;
  flex-shrink: 0; background: var(--bg2);
}
.qm-img img { width: 100%; height: 100%; object-fit: cover; }
.qm-det {
  flex: 1; padding: 36px;
  display: flex; flex-direction: column;
}
.qm-series {
  font-size: .6rem; color: var(--indigo);
  text-transform: uppercase; letter-spacing: .12em;
  font-weight: 700; margin-bottom: 8px;
}
.qm-name {
  font-size: 1.35rem; font-weight: 800;
  letter-spacing: -.02em; margin-bottom: 12px;
}
.qm-price { font-size: 1.45rem; font-weight: 800; margin-bottom: 16px; }
.qm-price .was {
  font-size: .9rem; color: var(--text3);
  text-decoration: line-through; font-weight: 400; margin-left: 10px;
}
.qm-desc {
  font-size: .88rem; color: var(--text2);
  line-height: 1.75; margin-bottom: 20px;
}
.qm-specs { margin-bottom: 20px; }
.spec-row {
  display: flex; justify-content: space-between;
  padding: 8px 0; border-bottom: 1px solid var(--border); font-size: .8rem;
}
.spec-label {
  color: var(--text3); text-transform: uppercase;
  letter-spacing: .06em; font-weight: 500;
}
.spec-value { font-weight: 600; }
.qm-acts {
  display: flex; gap: 10px; margin-top: auto;
}
.qm-acts .hb-p { flex: 1; justify-content: center; }
.qm-x {
  position: absolute; top: 14px; right: 14px;
  width: 38px; height: 38px; border-radius: 10px;
  border: 1px solid var(--border);
  background: rgba(255,255,255,.92); backdrop-filter: blur(8px);
  color: var(--text); cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  font-size: 1rem; transition: all .25s; z-index: 2; box-shadow: var(--sh);
}
.qm-x:hover { border-color: var(--red); color: var(--red); }
.p-card-stock {
  display: inline-flex; align-items: center; gap: 4px;
  font-size: .6rem; font-weight: 600; text-transform: uppercase;
  letter-spacing: .04em; padding: 2px 8px; border-radius: 4px;
}
.p-card-stock.in { color: var(--green); background: var(--green-ll); }
.p-card-stock.low { color: var(--yellow); background: var(--yellow-ll); }
.p-card-stock.pre { color: var(--purple); background: var(--purple-ll); }
.hb-s {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 14px 32px; border-radius: 8px;
  background: transparent; color: #fff;
  font-size: .78rem; font-weight: 600;
  text-transform: uppercase; letter-spacing: .03em;
  border: 1px solid rgba(255,255,255,.3);
  cursor: pointer; transition: all .3s; font-family: inherit;
}
.hb-s:hover { background: rgba(255,255,255,.1); }

@media (max-width: 991px) {
  .qm-box { flex-direction: column; }
  .qm-img { width: 100%; min-height: 250px; }
}
</style>