<template>
  <div class="cart-page">
    <div class="cart-page-inner">
      <div class="cart-page-header">
        <h2><i class="bi bi-bag" style="color:var(--indigo);"></i> Shopping Cart</h2>
        <p>{{ cartCount }} item{{ cartCount !== 1 ? 's' : '' }}</p>
      </div>

      <div v-if="cart.length === 0" class="cart-empty-page">
        <i class="bi bi-bag-x"></i>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added anything to your cart yet.</p>
        <button class="hb-p" style="margin:0 auto;" @click="goShopping">
          <span>Start Shopping</span> <i class="bi bi-arrow-right"></i>
        </button>
      </div>

      <div v-else class="cart-layout">
        <div>
          <table class="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th style="text-align:center;">Qty</th>
                <th style="text-align:right;">Total</th>
                <th style="width:50px;"></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in cart" :key="item.cid">
                <td>
                  <div style="display:flex;align-items:center;gap:14px;">
                    <div class="cpd-img"><img :src="item.image" :alt="item.name"></div>
                    <div class="cpd-info">
                      <div class="cpd-name">{{ item.name }}</div>
                      <div class="cpd-series">{{ item.series }}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span class="cpd-price">${{ item.price.toFixed(2) }}<span class="was" v-if="item.oldPrice">${{ item.oldPrice.toFixed(2) }}</span></span>
                </td>
                <td style="text-align:center;">
                  <div class="cpd-qty" style="margin:0 auto;">
                    <button @click="updateQty(item.cid, -1)"><i class="bi bi-dash"></i></button>
                    <span>{{ item.qty }}</span>
                    <button @click="updateQty(item.cid, 1)"><i class="bi bi-plus"></i></button>
                  </div>
                </td>
                <td><span class="cpd-total">${{ (item.price * item.qty).toFixed(2) }}</span></td>
                <td><button class="cpd-remove" @click="removeItem(item.cid)"><i class="bi bi-trash3"></i></button></td>
              </tr>
            </tbody>
          </table>
          <div style="margin-top:16px;display:flex;gap:12px;">
            <button class="btn-outline" style="width:fit-content;" @click="goShopping"><i class="bi bi-arrow-left"></i> Continue Shopping</button>
            <button class="btn-outline" style="width:fit-content;border-color:var(--red);color:var(--red);" @click="handleClear"><i class="bi bi-trash3"></i> Clear Cart</button>
          </div>
        </div>

        <div class="cart-page-summary">
          <div style="font-size:.85rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em;margin-bottom:16px;">Order Summary</div>
          <div class="cps-row"><span>Subtotal ({{ cartCount }} items)</span><span>${{ subtotal.toFixed(2) }}</span></div>
          <div class="cps-save"><span>Shipping</span><span style="color:var(--green);font-weight:600;">Free</span></div>
          <div class="cps-save" v-if="savedAmount > 0"><span>You Save</span><span style="color:var(--green);font-weight:600;">-${{ savedAmount.toFixed(2) }}</span></div>
          <div class="cps-total"><span>Total</span><span style="color:var(--indigo);font-weight:800;">${{ subtotal.toFixed(2) }}</span></div>
          <div style="margin-top:20px;display:flex;flex-direction:column;gap:10px;">
            <button class="btn-checkout" style="width:100%;background:var(--green);" @click="buyNow"><i class="bi bi-bag-check" style="font-size:1rem;"></i> Buy Now</button>
            <button class="btn-checkout" style="width:100%;" @click="handleCheckout"><i class="bi bi-lock-fill" style="font-size:1rem;"></i> Secure Checkout</button>
          </div>
          <div style="margin-top:16px;display:flex;justify-content:center;gap:6px;flex-wrap:wrap;">
            <span v-for="p in ['ABA', 'WING', 'ACLEDA', 'PAYPAL']" :key="p" class="pay-badge">{{ p }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useCart } from '@/composables/useCart'
import { useAuth } from '@/composables/useAuth'
import { useOrderHistory } from '@/composables/useOrderHistory'
// ✅ FIX 1: Changed to useToast
import { useToast } from '@/composables/useToast'

const router = useRouter()
const { cart, cartCount, subtotal, savedAmount, updateQty, removeItem, clearCart } = useCart()
const { loggedInUser, openAuth } = useAuth()
const { createOrder } = useOrderHistory()
// ✅ FIX 2: Changed to useToast
const { showToast } = useToast()

function goShopping() {
  router.push('/')
  setTimeout(() => { const el = document.getElementById('products'); if (el) el.scrollIntoView({ behavior: 'smooth' }) }, 300)
}

function handleClear() {
  clearCart()
  // ✅ FIX 3: Updated to object format
  showToast({
    type: 'error',
    msg: 'Cart cleared',
    title: 'Removed'
  })
}

function handleCheckout() {
  if (!loggedInUser.value) {
    // ✅ FIX 3: Updated to object format
    showToast({
      type: 'warning',
      msg: 'Please sign in to checkout',
      title: 'Sign In Required'
    })
    setTimeout(() => openAuth('login'), 300)
    return
  }
  router.push('/checkout')
}

function buyNow() {
  if (!loggedInUser.value) {
    // ✅ FIX 3: Updated to object format
    showToast({
      type: 'warning',
      msg: 'Please sign in to purchase',
      title: 'Sign In Required'
    })
    setTimeout(() => openAuth('login'), 300)
    return
  }

  // Save order to history before clearing cart
  const order = createOrder(
    [...cart],
    subtotal.value,
    savedAmount.value,
    'Credit Card'
  )

  if (order) {
    clearCart()
    // ✅ FIX 3: Updated to object format
    showToast({
      type: 'success',
      msg: 'Order placed successfully!',
      title: 'Success'
    })
    setTimeout(() => router.push('/orders'), 1500)
  }
}
</script>

<style scoped>
.cart-page { background: var(--bg2); min-height: 60vh; padding: 40px 0; }
.cart-page-inner { max-width: 1100px; margin: 0 auto; padding: 0 20px; }
.cart-page-header { margin-bottom: 32px; }
.cart-page-header h2 { font-size: 1.6rem; font-weight: 800; text-transform: uppercase; letter-spacing: -.02em; }
.cart-page-header p { color: var(--text3); font-size: .88rem; margin-top: 4px; }
.cart-empty-page { text-align: center; padding: 60px 20px; }
.cart-empty-page i { font-size: 4rem; color: var(--text3); opacity: .2; display: block; margin-bottom: 16px; }
.cart-empty-page h3 { font-size: 1.2rem; font-weight: 700; margin-bottom: 8px; }
.cart-empty-page p { color: var(--text3); margin-bottom: 24px; }
.cart-layout { display: grid; grid-template-columns: 1fr 340px; gap: 28px; align-items: start; }
.cart-table { width: 100%; border-collapse: separate; border-spacing: 0; background: var(--bg); border: 1px solid var(--border); border-radius: var(--r-lg); overflow: hidden; box-shadow: var(--sh); }
.cart-table thead th { background: var(--bg3); padding: 14px 16px; font-size: .7rem; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: var(--text3); text-align: left; border-bottom: 1px solid var(--border); }
.cart-table th:last-child, .cart-table td:last-child { text-align: right; }
.cart-table td { padding: 16px; vertical-align: middle; border-bottom: 1px solid var(--border); }
.cart-table tbody tr { transition: background .2s; }
.cart-table tbody tr:hover { background: var(--bg2); }
.cart-table tbody tr:last-child td { border-bottom: none; }
.cpd-img { width: 80px; height: 80px; border-radius: 10px; overflow: hidden; border: 1px solid var(--border); flex-shrink: 0; background: var(--bg2); }
.cpd-img img { width: 100%; height: 100%; object-fit: cover; }
.cpd-info { flex: 1; min-width: 0; }
.cpd-name { font-size: .88rem; font-weight: 700; margin-bottom: 2px; }
.cpd-series { font-size: .68rem; color: var(--text3); }
.cpd-price { font-size: .95rem; font-weight: 800; }
.cpd-price .was { font-size: .78rem; color: var(--text3); text-decoration: line-through; font-weight: 400; margin-left: 8px; }
.cpd-total { font-size: .95rem; font-weight: 800; text-align: right; white-space: nowrap; }
.cpd-qty { display: flex; align-items: center; gap: 0; border: 1px solid var(--border); border-radius: 8px; overflow: hidden; background: var(--bg); width: fit-content; }
.cpd-qty button { width: 32px; height: 32px; background: transparent; border: none; color: var(--text2); cursor: pointer; font-size: .85rem; transition: all .2s; display: flex; align-items: center; justify-content: center; }
.cpd-qty button:hover { background: var(--indigo-ll); color: var(--indigo); }
.cpd-qty span { width: 36px; text-align: center; font-size: .82rem; font-weight: 700; border-left: 1px solid var(--border); border-right: 1px solid var(--border); line-height: 32px; }
.cpd-remove { background: none; border: none; color: var(--text3); cursor: pointer; font-size: .85rem; transition: color .2s; padding: 8px; }
.cpd-remove:hover { color: var(--red); }
.cart-page-summary { background: var(--bg); border: 1px solid var(--border); border-radius: var(--r-lg); padding: 28px; box-shadow: var(--sh); height: fit-content; position: sticky; top: 90px; }
.cps-row { display: flex; justify-content: space-between; margin-bottom: 10px; font-size: .88rem; color: var(--text2); }
.cps-total { display: flex; justify-content: space-between; padding-top: 14px; border-top: 1px solid var(--border); margin-top: 10px; font-size: 1.15rem; font-weight: 800; }
.cps-save { display: flex; justify-content: space-between; margin-bottom: 10px; font-size: .84rem; color: var(--text3); }
.pay-badge { padding: 4px 10px; background: var(--bg2); border: 1px solid var(--border); border-radius: 4px; font-size: .55rem; font-weight: 600; color: var(--text3); }
@media (max-width: 991px) { .cart-layout { grid-template-columns: 1fr; } .cart-page-summary { position: static; } .cart-table { font-size: .78rem; } .cart-table th, .cart-table td { padding: 12px 10px; } .cpd-img { width: 60px; height: 60px; } }
</style>