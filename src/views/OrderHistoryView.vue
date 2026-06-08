<template>
  <div class="cart-page">
    <div class="cart-page-inner">

      <!-- Header -->
      <div class="page-header" data-idx="0" :class="{ show: visible.has(0) }">
        <div class="page-title-row">
          <div style="display:flex;align-items:center;gap:12px;">
            <button class="back-btn" @click="$router.push('/')">
              <i class="bi bi-arrow-left"></i>
            </button>
            <h2><i class="bi bi-receipt-cutoff"></i> Order History</h2>
          </div>
          <button v-if="orderCount > 0" class="clear-btn" @click="confirmClear = true">
            <i class="bi bi-trash3"></i> Clear All
          </button>
        </div>
        <div class="page-stats">
          <div class="stat">
            <span class="stat-num">{{ orderCount }}</span>
            <span class="stat-label">Orders</span>
          </div>
          <div class="stat-divider" />
          <div class="stat">
            <span class="stat-num">${{ totalSpent.toFixed(2) }}</span>
            <span class="stat-label">Total Spent</span>
          </div>
          <div class="stat-divider" />
          <div class="stat">
            <span class="stat-num saved">${{ totalSaved.toFixed(2) }}</span>
            <span class="stat-label">Total Saved</span>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="orderCount === 0" class="cart-empty-page" data-idx="1" :class="{ show: visible.has(1) }">
        <i class="bi bi-receipt"></i>
        <h3>No orders yet</h3>
        <p>Items you purchase will appear here.</p>
        <div class="empty-btns">
          <button class="btn-outline" @click="$router.push('/')">
            <i class="bi bi-arrow-left"></i> Back to Store
          </button>
          <button class="hb-p" @click="$router.push('/')">
            <span>Start Shopping</span> <i class="bi bi-arrow-right"></i>
          </button>
        </div>
      </div>

      <!-- Confirm Clear Modal -->
      <div v-if="confirmClear" class="confirm-overlay" @click.self="confirmClear = false">
        <div class="confirm-box">
          <i class="bi bi-exclamation-triangle" />
          <h4>Clear all order history?</h4>
          <p>This action cannot be undone.</p>
          <div class="confirm-actions">
            <button class="confirm-cancel" @click="confirmClear = false">Cancel</button>
            <button class="confirm-delete" @click="handleClear">Clear All</button>
          </div>
        </div>
      </div>

      <!-- Orders List -->
      <div v-else class="orders-list">
        <div
          v-for="(order, i) in orders"
          :key="order.orderId"
          class="order-card"
          :data-idx="i + 2"
          :class="{ show: visible.has(i + 2), expanded: expandedId === order.orderId }"
        >
          <!-- Order Header -->
          <div class="order-top" @click="toggleExpand(order.orderId)">
            <div class="order-left">
              <span class="order-id">{{ order.orderId }}</span>
              <span class="order-date">{{ formatDate(order.date) }}</span>
            </div>
            <div class="order-right">
              <span class="order-status" :class="statusCls(order)">
                <i :class="statusIcon(order)" />
                {{ statusLabel(order) }}
              </span>
              <span class="order-total">${{ order.total.toFixed(2) }}</span>
              <i class="bi order-chevron" :class="expandedId === order.orderId ? 'bi-chevron-up' : 'bi-chevron-down'" />
            </div>
          </div>

          <!-- Order Items (collapsed by default) -->
          <Transition name="expand">
            <div v-if="expandedId === order.orderId" class="order-details">

              <!-- Items Grid -->
              <div class="order-items">
                <div v-for="item in order.items" :key="item.id" class="order-item">
                  <div class="oi-img">
                    <img :src="item.image" :alt="item.name" />
                  </div>
                  <div class="oi-info">
                    <span class="oi-series">{{ item.series }}</span>
                    <span class="oi-name">{{ item.name }}</span>
                    <div class="oi-bottom">
                      <span class="oi-qty">Qty: {{ item.qty }}</span>
                      <div class="oi-price">
                        <span class="oi-pr">${{ item.price.toFixed(2) }}</span>
                        <span v-if="item.oldPrice" class="oi-was">${{ item.oldPrice.toFixed(2) }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Order Summary -->
              <div class="order-summary">
                <div class="os-row">
                  <span>Subtotal ({{ order.itemCount }} items)</span>
                  <span>${{ (order.total + order.saved).toFixed(2) }}</span>
                </div>
                <div v-if="order.saved > 0" class="os-row os-saving">
                  <span>Discount</span>
                  <span>-${{ order.saved.toFixed(2) }}</span>
                </div>
                <div class="os-row os-shipping">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div class="os-row os-total">
                  <span>Total</span>
                  <span>${{ order.total.toFixed(2) }}</span>
                </div>
                <div class="os-meta">
                  <span><i class="bi bi-credit-card" /> {{ order.paymentMethod }}</span>
                  <span><i class="bi bi-truck" /> Est. {{ formatDelivery(order.estimatedDelivery) }}</span>
                </div>
              </div>

              <!-- Reorder Button -->
              <button class="reorder-btn" @click.stop="handleReorder(order)">
                <i class="bi bi-arrow-repeat" />
                <span>Reorder All</span>
              </button>
            </div>
          </Transition>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useOrderHistory } from '@/composables/useOrderHistory'
import { useCart } from '@/composables/useCart'
// ✅ FIX 1: Changed to useToast
import { useToast } from '@/composables/useToast'

const router = useRouter()
const { orders, orderCount, totalSpent, totalSaved, getOrderStatus, formatDate, formatDelivery, clearHistory } = useOrderHistory()
const { addToCart } = useCart()
// ✅ FIX 2: Changed to useToast
const { showToast } = useToast()

const expandedId = ref(null)
const confirmClear = ref(false)
const visible = ref(new Set())

let observer = null

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const idx = Number(entry.target.dataset.idx ?? 0)
          setTimeout(() => visible.value.add(idx), idx * 80)
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
  )
  document.querySelectorAll('[data-idx]').forEach((el) => observer.observe(el))
})

onUnmounted(() => observer?.disconnect())

function toggleExpand(orderId) {
  expandedId.value = expandedId.value === orderId ? null : orderId
}

function statusLabel(order) {
  return getOrderStatus(order.date).label
}
function statusIcon(order) {
  return getOrderStatus(order.date).icon
}
function statusCls(order) {
  return getOrderStatus(order.date).cls
}

function handleReorder(order) {
  order.items.forEach(item => {
    addToCart({ ...item })
  })
  // ✅ FIX 3: Updated to object format
  showToast({
    type: 'success',
    msg: `Reordered ${order.itemCount} items`,
    title: 'Reordered'
  })
}

function handleClear() {
  clearHistory()
  confirmClear.value = false
  // ✅ FIX 3: Updated to object format
  showToast({
    type: 'error',
    msg: 'Order history cleared',
    title: 'Cleared'
  })
}
</script>

<style scoped>
/* ── Reveal ── */
[data-idx] {
  opacity: 0;
  transform: translateY(20px);
  filter: blur(4px);
  transition: opacity .6s cubic-bezier(.2,.8,.2,1),
              transform .6s cubic-bezier(.2,.8,.2,1),
              filter .6s cubic-bezier(.2,.8,.2,1);
}
[data-idx].show { opacity: 1; transform: translateY(0); filter: blur(0); }

/* ── Page ── */
.cart-page { background: var(--bg2); min-height: 60vh; padding: 40px 0; }
.cart-page-inner { max-width: 900px; margin: 0 auto; padding: 0 20px; }

/* ── Header ── */
.page-header { margin-bottom: 32px; }
.page-title-row { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-bottom: 20px; }
.page-title-row h2 { font-size: 1.5rem; font-weight: 800; text-transform: uppercase; letter-spacing: -.02em; display: flex; align-items: center; gap: 10px; }
.page-title-row h2 i { color: var(--indigo); }

/* Back button */
.back-btn {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--bg);
  color: var(--text2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: .9rem;
  cursor: pointer;
  transition: all .25s;
  flex-shrink: 0;
}
.back-btn:hover {
  border-color: var(--indigo);
  color: var(--indigo);
  background: var(--indigo-ll);
}

.clear-btn {
  background: none; border: 1px solid var(--border); color: var(--text3);
  font-size: .7rem; font-weight: 600; text-transform: uppercase; letter-spacing: .04em;
  padding: 7px 16px; border-radius: 8px; cursor: pointer; transition: all .25s;
  display: flex; align-items: center; gap: 6px; font-family: inherit;
}
.clear-btn:hover { border-color: var(--red); color: var(--red); }

/* Stats row */
.page-stats { display: flex; align-items: center; gap: 20px; flex-wrap: wrap; }
.stat { display: flex; flex-direction: column; gap: 2px; }
.stat-num { font-size: 1.25rem; font-weight: 700; }
.stat-num.saved { color: var(--green); }
.stat-label { font-size: .68rem; color: var(--text3); text-transform: uppercase; letter-spacing: .06em; }
.stat-divider { width: 1px; height: 32px; background: var(--border); }

/* ── Empty State ── */
.cart-empty-page { text-align: center; padding: 60px 20px; }
.cart-empty-page i { font-size: 3.5rem; color: var(--text3); opacity: .15; display: block; margin-bottom: 16px; }
.cart-empty-page h3 { font-size: 1.15rem; font-weight: 700; margin-bottom: 8px; }
.cart-empty-page p { color: var(--text3); margin-bottom: 24px; font-size: .88rem; }

/* Empty state buttons */
.empty-btns {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}
.btn-outline {
  padding: 10px 22px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: none;
  color: var(--text);
  font-size: .72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .03em;
  cursor: pointer;
  transition: all .25s;
  font-family: inherit;
  display: flex;
  align-items: center;
  gap: 6px;
}
.btn-outline:hover {
  border-color: var(--indigo);
  color: var(--indigo);
}

/* ── Confirm Modal ── */
.confirm-overlay {
  position: fixed; inset: 0; background: rgba(0,0,0,.6); backdrop-filter: blur(4px);
  z-index: 9000; display: flex; align-items: center; justify-content: center; padding: 20px;
}
.confirm-box {
  background: var(--bg); border: 1px solid var(--border); border-radius: var(--r-lg);
  padding: 32px; max-width: 380px; width: 100%; text-align: center;
  box-shadow: var(--sh-lg);
}
.confirm-box i { font-size: 2rem; color: var(--yellow); margin-bottom: 12px; display: block; }
.confirm-box h4 { font-size: 1rem; font-weight: 700; margin-bottom: 6px; }
.confirm-box p { font-size: .82rem; color: var(--text3); margin-bottom: 20px; }
.confirm-actions { display: flex; gap: 10px; }
.confirm-cancel, .confirm-delete {
  flex: 1; padding: 10px; border-radius: 8px; font-size: .72rem; font-weight: 700;
  text-transform: uppercase; letter-spacing: .03em; cursor: pointer; transition: all .25s;
  border: none; font-family: inherit;
}
.confirm-cancel { background: var(--bg2); color: var(--text); border: 1px solid var(--border); }
.confirm-cancel:hover { border-color: var(--text3); }
.confirm-delete { background: var(--red); color: #fff; }
.confirm-delete:hover { opacity: .85; }

/* ── Orders List ── */
.orders-list { display: flex; flex-direction: column; gap: 14px; }

/* ── Order Card ── */
.order-card {
  background: var(--bg); border: 1px solid var(--border); border-radius: var(--r-lg);
  overflow: hidden; transition: all .35s; box-shadow: var(--sh);
}
.order-card:hover { border-color: var(--border2); }
.order-card.expanded { border-color: var(--indigo); box-shadow: 0 0 0 1px var(--indigo), var(--sh-lg); }

/* Order top bar */
.order-top {
  display: flex; align-items: center; justify-content: space-between;
  padding: 16px 20px; cursor: pointer; gap: 12px; flex-wrap: wrap;
}
.order-left { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.order-id { font-size: .82rem; font-weight: 700; font-family: 'Courier New', monospace; letter-spacing: .02em; }
.order-date { font-size: .72rem; color: var(--text3); }
.order-right { display: flex; align-items: center; gap: 12px; }
.order-status {
  display: inline-flex; align-items: center; gap: 5px; padding: 4px 12px;
  border-radius: 100px; font-size: .62rem; font-weight: 700; text-transform: uppercase; letter-spacing: .05em;
}
.order-status i { font-size: .6rem; }
.order-status.processing { background: rgba(245,158,11,.1); color: #f59e0b; }
.order-status.shipped { background: rgba(56,189,248,.1); color: #38bdf8; }
.order-status.delivered { background: rgba(16,185,129,.1); color: #10b981; }
.order-total { font-size: .92rem; font-weight: 800; }
.order-chevron { color: var(--text3); font-size: .75rem; transition: transform .3s; }

/* ── Order Details (expandable) ── */
.order-details {
  border-top: 1px solid var(--border);
  padding: 20px;
}

/* Expand transition */
.expand-enter-active, .expand-leave-active {
  transition: all .35s cubic-bezier(.2,.8,.2,1);
  overflow: hidden;
}
.expand-enter-from, .expand-leave-to {
  opacity: 0;
  max-height: 0;
  padding-top: 0;
  padding-bottom: 0;
}
.expand-enter-to, .expand-leave-from {
  opacity: 1;
  max-height: 1000px;
}

/* Items */
.order-items { display: flex; flex-direction: column; gap: 12px; margin-bottom: 20px; }
.order-item {
  display: flex; align-items: center; gap: 14px; padding: 10px;
  background: var(--bg2); border-radius: var(--r-md); border: 1px solid var(--border);
}
.oi-img { width: 56px; height: 56px; border-radius: var(--r-sm); overflow: hidden; flex-shrink: 0; background: var(--bg); }
.oi-img img { width: 100%; height: 100%; object-fit: cover; }
.oi-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.oi-series { font-size: .58rem; color: var(--indigo); text-transform: uppercase; letter-spacing: .08em; font-weight: 600; }
.oi-name { font-size: .8rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.oi-bottom { display: flex; align-items: center; justify-content: space-between; margin-top: 4px; }
.oi-qty { font-size: .65rem; color: var(--text3); }
.oi-price { display: flex; align-items: center; gap: 6px; }
.oi-pr { font-size: .78rem; font-weight: 700; }
.oi-was { font-size: .68rem; color: var(--text3); text-decoration: line-through; }

/* Summary */
.order-summary {
  background: var(--bg2); border: 1px solid var(--border); border-radius: var(--r-md);
  padding: 16px; margin-bottom: 16px;
}
.os-row {
  display: flex; justify-content: space-between; align-items: center;
  padding: 6px 0; font-size: .78rem; color: var(--text2);
}
.os-row + .os-row { border-top: 1px solid var(--border); }
.os-saving span:last-child { color: var(--green); font-weight: 600; }
.os-shipping span:last-child { color: var(--green); font-weight: 600; }
.os-total { border-top: 1px solid var(--border) !important; padding-top: 10px !important; margin-top: 2px; }
.os-total span { font-size: .92rem; font-weight: 800; color: var(--text); }
.os-meta {
  display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap;
  gap: 8px; margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--border);
}
.os-meta span { font-size: .68rem; color: var(--text3); display: flex; align-items: center; gap: 5px; }
.os-meta i { font-size: .65rem; }

/* Reorder button */
.reorder-btn {
  width: 100%; padding: 12px; border-radius: 8px;
  background: var(--indigo); color: #fff; border: none;
  font-size: .72rem; font-weight: 700; text-transform: uppercase; letter-spacing: .03em;
  cursor: pointer; transition: all .25s; font-family: inherit;
  display: flex; align-items: center; justify-content: center; gap: 8px;
}
.reorder-btn:hover { background: var(--indigo-l); }

/* ── Responsive ── */
@media (max-width: 600px) {
  .order-top { flex-direction: column; align-items: flex-start; gap: 8px; }
  .order-right { width: 100%; justify-content: space-between; }
  .page-stats { gap: 14px; }
  .order-item { padding: 8px; }
  .oi-img { width: 44px; height: 44px; }
}
</style>