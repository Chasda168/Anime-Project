<script setup>
import { useToast } from '@/composables/useToast'
const { showToast } = useToast()
import { ref } from 'vue'
const props = defineProps({
  cartVisible: Boolean,
  cart: Array,
  cartCount: Number,
  subtotal: Number,
  savedAmount: Number,
  scrollTo: Function,
  updateQty: Function,
  removeCart: Function,
  clearCart: Function,
  loggedInUser: Object,
  openAuth: Function,
  showToast: Function
})

const emits = defineEmits(['update:cartVisible'])

const checkingOut = ref(false)
const orderDone = ref(false)
const orderNum = ref('')

function checkout() {
  if (!props.loggedInUser) {
    props.openAuth('login')
    props.showToast('Please sign in to checkout', 'bi bi-info-circle', 'var(--yellow)')
    return
  }
  checkingOut.value = true
  setTimeout(() => {
    checkingOut.value = false
    orderNum.value = 'FV-' + Date.now().toString(36).toUpperCase().slice(-8)
    orderDone.value = true
  }, 2000)
}

function backToShop() {
  orderDone.value = false
  props.clearCart()
  emits('update:cartVisible', false)
  props.scrollTo('products')
}
</script>

<template>
  <section id="cart-page" class="cart-page" v-if="cartVisible">
    <div class="cart-page-inner">

      <!-- ═══ CHECKOUT SUCCESS ═══ -->
      <div v-if="orderDone" class="order-success">
        <div class="os-icon"><i class="bi bi-check-lg"></i></div>
        <h2>Order Confirmed!</h2>
        <p class="os-num">Order #{{ orderNum }}</p>
        <p class="os-text">Thank you, <strong>{{ loggedInUser?.name || 'Customer' }}</strong>! Your order of <strong>${{ subtotal.toFixed(2) }}</strong> has been placed successfully.</p>
        <div class="os-details">
          <div class="os-row"><span>Items</span><span>{{ cartCount }}</span></div>
          <div class="os-row"><span>Subtotal</span><span>${{ subtotal.toFixed(2) }}</span></div>
          <div class="os-row"><span>Shipping</span><span style="color:var(--green);font-weight:600">Free</span></div>
          <div class="os-row total"><span>Total Charged</span><span>${{ subtotal.toFixed(2) }}</span></div>
        </div>
        <p class="os-note"><i class="bi bi-envelope"></i> Confirmation email sent to <strong>{{ loggedInUser?.email || 'your email' }}</strong></p>
        <div class="os-actions">
          <button class="hb-p" @click="backToShop"><i class="bi bi-arrow-right"></i> Continue Shopping</button>
          <button class="btn-outline" @click="backToShop"><i class="bi bi-house"></i> Back to Home</button>
        </div>
      </div>

      <!-- ═══ LOADING ═══ -->
      <div v-else-if="checkingOut" class="checkout-loading">
        <div class="cl-spinner"></div>
        <p>Processing your order...</p>
        <p class="cl-sub">Please do not close this page</p>
      </div>

      <!-- ═══ CART ═══ -->
      <template v-else>
        <div class="cart-page-header">
          <h2><i class="bi bi-bag" style="color:var(--indigo)"></i> Shopping Cart</h2>
          <p>{{ cartCount }} item{{ cartCount !== 1 ? 's' : '' }}</p>
        </div>

        <div v-if="!cart.length" class="cart-empty">
          <i class="bi bi-bag-x"></i>
          <h3>Your cart is empty</h3>
          <p>Looks like you haven't added anything yet.</p>
          <button class="hb-p" @click="emits('update:cartVisible', false); scrollTo('products')">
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
                  <th style="text-align:center">Qty</th>
                  <th style="text-align:right">Total</th>
                  <th style="width:50px"></th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in cart" :key="item.cid">
                  <td>
                    <div style="display:flex;align-items:center;gap:14px">
                      <div class="cpd-img"><img :src="item.image" :alt="item.name"></div>
                      <div>
                        <div class="cpd-name">{{ item.name }}</div>
                        <div class="cpd-series">{{ item.series }}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span class="cpd-price">${{ item.price.toFixed(2) }}<span class="was" v-if="item.oldPrice">${{ item.oldPrice.toFixed(2) }}</span></span>
                  </td>
                  <td style="text-align:center">
                    <div class="cpd-qty" style="margin:0 auto">
                      <button @click="updateQty(item, -1)"><i class="bi bi-dash"></i></button>
                      <span>{{ item.qty }}</span>
                      <button @click="updateQty(item, 1)"><i class="bi bi-plus"></i></button>
                    </div>
                  </td>
                  <td style="text-align:right">
                    <span style="font-size:.95rem;font-weight:800">${{ (item.price * item.qty).toFixed(2) }}</span>
                  </td>
                  <td>
                    <button class="cpd-remove" @click="removeCart(item.cid)"><i class="bi bi-trash3"></i></button>
                  </td>
                </tr>
              </tbody>
            </table>
            <div style="margin-top:16px;display:flex;gap:12px">
              <button class="btn-outline" style="width:fit-content" @click="emits('update:cartVisible', false); scrollTo('products')">
                <i class="bi bi-arrow-left"></i> Continue Shopping
              </button>
              <button class="btn-outline" style="width:fit-content;border-color:var(--red);color:var(--red)" @click="clearCart">
                <i class="bi bi-trash3"></i> Clear Cart
              </button>
            </div>
          </div>

          <div class="cart-page-summary">
            <div style="font-size:.85rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em;margin-bottom:16px">Order Summary</div>
            <div class="cps-row"><span>Subtotal ({{ cartCount }} items)</span><span>${{ subtotal.toFixed(2) }}</span></div>
            <div class="cps-row"><span>Shipping</span><span style="color:var(--green);font-weight:600">Free</span></div>
            <div class="cps-row" v-if="savedAmount > 0"><span>You Save</span><span style="color:var(--green);font-weight:600">-${{ savedAmount.toFixed(2) }}</span></div>
            <div class="cps-total"><span>Total</span><span>${{ subtotal.toFixed(2) }}</span></div>

            <div style="margin-top:20px;display:flex;flex-direction:column;gap:10px">
              <button
                class="btn-checkout"
                style="width:100%"
                :disabled="!cart.length"
                @click="checkout"
              >
                <template v-if="!loggedInUser">
                  <i class="bi bi-box-arrow-in-right"></i> Sign In to Checkout
                </template>
                <template v-else>
                  <i class="bi bi-lock-fill" style="font-size:1rem"></i> Secure Checkout
                </template>
              </button>
              <p v-if="!loggedInUser" style="font-size:.7rem;color:var(--text3);text-align:center;margin-top:-4px">
                <i class="bi bi-info-circle"></i> You need an account to place orders
              </p>
            </div>

            <div style="margin-top:20px;padding:14px;background:var(--green-ll);border:1px solid rgba(22,163,74,.15);border-radius:10px;display:flex;align-items:center;gap:10px">
              <i class="bi bi-shield-check" style="color:var(--green);font-size:1.1rem"></i>
              <div>
                <div style="font-size:.78rem;font-weight:700;color:var(--green)">Secure Payment</div>
                <div style="font-size:.68rem;color:var(--text3)">256-bit SSL encrypted checkout</div>
              </div>
            </div>

            <div style="margin-top:16px;display:flex;justify-content:center;gap:6px;flex-wrap:wrap">
              <span v-for="p in ['VISA','MC','AMEX','PAYPAL']" :key="p" style="padding:4px 10px;background:var(--bg2);border:1px solid var(--border);border-radius:4px;font-size:.55rem;font-weight:600;color:var(--text3)">{{ p }}</span>
            </div>
          </div>
        </div>
      </template>

    </div>
  </section>
</template>

<style scoped>
.cart-page{background:var(--bg2);min-height:60vh}
.cart-page-inner{max-width:1100px;margin:0 auto;padding:40px 20px}
.cart-page-header h2{font-size:1.6rem;font-weight:800;text-transform:uppercase;letter-spacing:-.02em}
.cart-page-header p{color:var(--text3);font-size:.88rem;margin-top:4px}

/* Empty */
.cart-empty{text-align:center;padding:60px 20px}
.cart-empty i{font-size:4rem;color:var(--text3);opacity:.2;display:block;margin-bottom:16px}
.cart-empty h3{font-size:1.2rem;font-weight:700;margin-bottom:8px}
.cart-empty p{color:var(--text3);margin-bottom:24px}

/* Layout */
.cart-layout{display:grid;grid-template-columns:1fr 340px;gap:28px;align-items:start}

/* Table */
.cart-table{width:100%;border-collapse:separate;border-spacing:0;background:var(--bg);border:1px solid var(--border);border-radius:var(--r-lg);overflow:hidden;box-shadow:var(--sh)}
.cart-table thead th{background:var(--bg3);padding:14px 16px;font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--text3);text-align:left;border-bottom:1px solid var(--border)}
.cart-table th:last-child,.cart-table td:last-child{text-align:right}
.cart-table td{padding:16px;vertical-align:middle;border-bottom:1px solid var(--border)}
.cart-table tbody tr{transition:background .2s}.cart-table tbody tr:hover{background:var(--bg2)}
.cart-table tbody tr:last-child td{border-bottom:none}
.cpd-img{width:80px;height:80px;border-radius:10px;overflow:hidden;border:1px solid var(--border);flex-shrink:0;background:var(--bg2)}
.cpd-img img{width:100%;height:100%;object-fit:cover}
.cpd-name{font-size:.88rem;font-weight:700;margin-bottom:2px}.cpd-series{font-size:.68rem;color:var(--text3)}
.cpd-price{font-size:.95rem;font-weight:800}.cpd-price .was{font-size:.78rem;color:var(--text3);text-decoration:line-through;font-weight:400;margin-left:8px}
.cpd-qty{display:flex;align-items:center;border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);width:fit-content}
.cpd-qty button{width:32px;height:32px;background:transparent;border:none;color:var(--text2);cursor:pointer;font-size:.85rem;transition:all .2s;display:flex;align-items:center;justify-content:center}
.cpd-qty button:hover{background:var(--indigo-ll);color:var(--indigo)}
.cpd-qty span{width:36px;text-align:center;font-size:.82rem;font-weight:700;border-left:1px solid var(--border);border-right:1px solid var(--border);line-height:32px}
.cpd-remove{background:none;border:none;color:var(--text3);cursor:pointer;font-size:.85rem;transition:color .2s;padding:8px}.cpd-remove:hover{color:var(--red)}

/* Summary */
.cart-page-summary{background:var(--bg);border:1px solid var(--border);border-radius:var(--r-lg);padding:28px;box-shadow:var(--sh);height:fit-content;position:sticky;top:90px}
.cps-row{display:flex;justify-content:space-between;margin-bottom:10px;font-size:.88rem;color:var(--text2)}
.cps-total{display:flex;justify-content:space-between;padding-top:14px;border-top:1px solid var(--border);margin-top:10px;font-size:1.15rem;font-weight:800}
.cps-total span:last-child{color:var(--indigo)}

/* Checkout Loading */
.checkout-loading{text-align:center;padding:80px 20px}
.cl-spinner{width:48px;height:48px;border:4px solid var(--border);border-top-color:var(--indigo);border-radius:50%;animation:spin .7s linear infinite;margin:0 auto 20px}
@keyframes spin{to{transform:rotate(360deg)}}
.checkout-loading p{font-size:1.1rem;font-weight:700;color:var(--text)}
.checkout-loading .cl-sub{font-size:.85rem;color:var(--text3);margin-top:6px}

/* Order Success */
.order-success{text-align:center;padding:60px 20px;max-width:500px;margin:0 auto;animation:fadeUp .5s ease}
@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
.os-icon{width:80px;height:80px;border-radius:50%;background:var(--green-ll);display:inline-flex;align-items:center;justify-content:center;color:var(--green);font-size:2.2rem;margin-bottom:20px;border:3px solid rgba(22,163,74,.2)}
.order-success h2{font-size:1.6rem;font-weight:800;text-transform:uppercase;letter-spacing:-.02em;margin-bottom:8px}
.os-num{font-size:.85rem;color:var(--indigo);font-weight:700;letter-spacing:.06em;margin-bottom:16px}
.os-text{font-size:.95rem;color:var(--text2);line-height:1.7;margin-bottom:24px}
.os-details{background:var(--bg);border:1px solid var(--border);border-radius:var(--r-lg);padding:20px;margin-bottom:20px;text-align:left}
.os-row{display:flex;justify-content:space-between;padding:8px 0;font-size:.88rem;color:var(--text2);border-bottom:1px solid var(--border)}
.os-row:last-child{border-bottom:none}
.os-row.total{font-size:1.1rem;font-weight:800;color:var(--text);padding-top:12px;margin-top:4px;border-top:2px solid var(--indigo);border-bottom:none}
.os-row.total span:last-child{color:var(--indigo)}
.os-note{font-size:.82rem;color:var(--text3);margin-bottom:28px;display:flex;align-items:center;justify-content:center;gap:8px}
.os-note i{color:var(--indigo)}
.os-actions{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}

@media(max-width:991px){
  .cart-layout{grid-template-columns:1fr!important}
  .cart-page-summary{position:static!important}
  .cart-table{font-size:.78rem}
  .cart-table th,.cart-table td{padding:12px 10px}
  .cpd-img{width:60px;height:60px}
}
</style>