<template>
  <div class="checkout-page">
    <div class="checkout-inner">

      <!-- Header -->
      <div class="checkout-header">
        <button class="back-btn" @click="$router.push('/cart')">
          <i class="bi bi-arrow-left"></i>
        </button>
        <h2><i class="bi bi-lock-fill"></i> Secure Checkout</h2>
        <div class="step-badge">Step {{ step }} of {{ totalSteps }}</div>
      </div>

      <!-- Empty Cart -->
      <div v-if="cart.length === 0" class="checkout-empty">
        <i class="bi bi-bag-x"></i>
        <h3>Your cart is empty</h3>
        <p>Add some items before checking out.</p>
        <button class="btn-primary" @click="$router.push('/')">
          <span>Browse Figures</span> <i class="bi bi-arrow-right"></i>
        </button>
      </div>

      <template v-else>
        <!-- Step Indicator -->
        <StepIndicator
          :step="step"
          :total-steps="totalSteps"
          :progress="progress"
          @go-to-step="goToStep"
        />

        <div class="checkout-layout">

          <!-- Left: Steps -->
          <div class="checkout-main">

            <!-- STEP 1: Shipping -->
            <div v-show="step === 1" class="step-panel">
              <h3 class="panel-title"><i class="bi bi-truck"></i> Shipping Information</h3>

              <div class="form-grid">
                <div class="form-group full">
                  <label>Full Name</label>
                  <input v-model="shipping.fullName" type="text" placeholder="John Doe" :class="{ error: showErrors && hasError('Full name') }">
                </div>
                <div class="form-group">
                  <label>Email Address</label>
                  <input v-model="shipping.email" type="email" placeholder="john@example.com" :class="{ error: showErrors && hasError('Email') }">
                </div>
                <div class="form-group">
                  <label>Phone Number</label>
                  <input v-model="shipping.phone" type="tel" placeholder="012 345 678" :class="{ error: showErrors && hasError('Phone') }">
                </div>
                <div class="form-group full">
                  <label>Street Address</label>
                  <input v-model="shipping.address" type="text" placeholder="123 Street Name" :class="{ error: showErrors && hasError('Address') }">
                </div>
                <div class="form-group">
                  <label>City</label>
                  <input v-model="shipping.city" type="text" placeholder="Phnom Penh" :class="{ error: showErrors && hasError('City') }">
                </div>
                <div class="form-group">
                  <label>Province / State</label>
                  <input v-model="shipping.province" type="text" placeholder="Phnom Penh">
                </div>
                <div class="form-group">
                  <label>Zip / Postal Code</label>
                  <input v-model="shipping.zipCode" type="text" placeholder="12000" :class="{ error: showErrors && hasError('Zip') }">
                </div>
                <div class="form-group">
                  <label>Country</label>
                  <select v-model="shipping.country">
                    <option value="Cambodia">Cambodia</option>
                    <option value="Thailand">Thailand</option>
                    <option value="Vietnam">Vietnam</option>
                    <option value="United States">United States</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <h4 class="sub-title">Shipping Method</h4>
              <div class="shipping-methods">
                <div
                  v-for="m in shippingMethods"
                  :key="m.id"
                  class="ship-method"
                  :class="{ active: selectedShipping === m.id }"
                  @click="selectedShipping = m.id"
                >
                  <div class="ship-radio"><div class="ship-radio-inner"></div></div>
                  <div class="ship-info">
                    <div class="ship-name">{{ m.name }}</div>
                    <div class="ship-desc">{{ m.desc }}</div>
                  </div>
                  <div class="ship-price">{{ m.price === 0 ? 'Free' : '$' + m.price.toFixed(2) }}</div>
                </div>
              </div>

              <!-- Errors -->
              <div v-if="showErrors && shippingErrors.length" class="error-box">
                <i class="bi bi-exclamation-circle"></i>
                <span>Please fix: {{ shippingErrors[0] }}</span>
              </div>

              <button class="btn-primary btn-full" @click="handleStep1">
                <span>Continue to Payment</span> <i class="bi bi-arrow-right"></i>
              </button>
            </div>

            <!-- STEP 2: Payment -->
            <div v-show="step === 2" class="step-panel">
              <h3 class="panel-title"><i class="bi bi-credit-card-2-front"></i> Payment Method</h3>

              <div class="payment-methods">
                <div
                  v-for="m in paymentMethods"
                  :key="m.id"
                  class="pay-method"
                  :class="{ active: payment.method === m.id }"
                  @click="payment.method = m.id"
                >
                  <div class="pay-radio"><div class="ship-radio-inner"></div></div>
                  <i :class="m.icon" class="pay-icon"></i>
                  <div class="pay-info">
                    <div class="pay-name">{{ m.name }}</div>
                    <div class="pay-desc">{{ m.desc }}</div>
                  </div>
                </div>
              </div>

              <!-- Card Form -->
              <div v-if="payment.method === 'card'" class="card-form">
                <h4 class="sub-title">Card Details</h4>
                <div class="form-grid">
                  <div class="form-group full">
                    <label>Card Number</label>
                    <input
                      :value="payment.cardNumber"
                      @input="payment.cardNumber = formatCardNumber($event.target.value)"
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      maxlength="19"
                      :class="{ error: showPayErrors && hasPayError('Card') }"
                    >
                  </div>
                  <div class="form-group full">
                    <label>Cardholder Name</label>
                    <input v-model="payment.cardName" type="text" placeholder="John Doe" :class="{ error: showPayErrors && hasPayError('Cardholder') }">
                  </div>
                  <div class="form-group">
                    <label>Expiry Date</label>
                    <input
                      :value="payment.expiry"
                      @input="payment.expiry = formatExpiry($event.target.value)"
                      type="text"
                      placeholder="MM/YY"
                      maxlength="5"
                      :class="{ error: showPayErrors && hasPayError('Expiry') }"
                    >
                  </div>
                  <div class="form-group">
                    <label>CVV</label>
                    <input v-model="payment.cvv" type="password" placeholder="123" maxlength="4" :class="{ error: showPayErrors && hasPayError('CVV') }">
                  </div>
                </div>
              </div>

              <div class="security-note">
                <i class="bi bi-shield-lock"></i>
                <span>Your payment information is encrypted and secure. We never store your card details.</span>
              </div>

              <!-- Errors -->
              <div v-if="showPayErrors && paymentErrors.length" class="error-box">
                <i class="bi bi-exclamation-circle"></i>
                <span>{{ paymentErrors[0] }}</span>
              </div>

              <div class="step-actions">
                <button class="btn-outline" @click="prevStep">
                  <i class="bi bi-arrow-left"></i> Back
                </button>
                <button class="btn-primary" @click="handleStep2">
                  <span>Review Order</span> <i class="bi bi-arrow-right"></i>
                </button>
              </div>
            </div>

            <!-- STEP 3: Review -->
            <div v-show="step === 3" class="step-panel">
              <h3 class="panel-title"><i class="bi bi-clipboard-check"></i> Review Your Order</h3>

              <!-- Shipping Summary -->
              <div class="review-block">
                <div class="review-block-head">
                  <span class="review-label"><i class="bi bi-truck"></i> Shipping To</span>
                  <button class="edit-link" @click="goToStep(1)">Edit</button>
                </div>
                <div class="review-content">
                  <div class="review-name">{{ shipping.fullName }}</div>
                  <div class="review-detail">{{ shipping.address }}, {{ shipping.city }} {{ shipping.province }} {{ shipping.zipCode }}</div>
                  <div class="review-detail">{{ shipping.country }} · {{ shipping.phone }}</div>
                  <div class="review-detail">{{ shipping.email }}</div>
                </div>
              </div>

              <!-- Payment Summary -->
              <div class="review-block">
                <div class="review-block-head">
                  <span class="review-label"><i class="bi bi-credit-card-2-front"></i> Payment</span>
                  <button class="edit-link" @click="goToStep(2)">Edit</button>
                </div>
                <div class="review-content">
                  <div class="review-name">{{ activePaymentName }}</div>
                  <div v-if="payment.method === 'card' && payment.cardNumber" class="review-detail">
                    **** **** **** {{ payment.cardNumber.slice(-4) }}
                  </div>
                </div>
              </div>

              <!-- Items -->
              <div class="review-block">
                <div class="review-block-head">
                  <span class="review-label"><i class="bi bi-bag"></i> Items ({{ cartCount }})</span>
                  <button class="edit-link" @click="$router.push('/cart')">Edit Cart</button>
                </div>
                <div class="review-items">
                  <div v-for="item in cart" :key="item.cid" class="review-item">
                    <div class="ri-img"><img :src="item.image" :alt="item.name"></div>
                    <div class="ri-info">
                      <span class="ri-name">{{ item.name }}</span>
                      <span class="ri-series">{{ item.series }}</span>
                    </div>
                    <div class="ri-qty">×{{ item.qty }}</div>
                    <div class="ri-price">${{ (item.price * item.qty).toFixed(2) }}</div>
                  </div>
                </div>
              </div>

              <!-- Errors -->
              <div v-if="showErrors && shippingErrors.length" class="error-box" style="margin-bottom:16px;">
                <i class="bi bi-exclamation-circle"></i>
                <span>Please go back and fix: {{ shippingErrors[0] }}</span>
              </div>

              <div class="step-actions">
                <button class="btn-outline" @click="prevStep">
                  <i class="bi bi-arrow-left"></i> Back
                </button>
                <button class="btn-place" :class="{ loading: placing }" @click="handlePlaceOrder">
                  <div v-if="placing" class="btn-spinner"></div>
                  <i v-else class="bi bi-bag-check"></i>
                  <span>{{ placing ? 'Placing Order...' : 'Place Order — $' + orderTotal.toFixed(2) }}</span>
                </button>
              </div>
            </div>

          </div>

          <!-- Right: Order Summary Sidebar -->
          <div class="checkout-sidebar">
            <div class="sidebar-title">Order Summary</div>

            <div class="sidebar-items">
              <div v-for="item in cart" :key="item.cid" class="sidebar-item">
                <div class="si-img"><img :src="item.image" :alt="item.name"></div>
                <div class="si-info">
                  <span class="si-name">{{ item.name }}</span>
                  <span class="si-qty">Qty: {{ item.qty }}</span>
                </div>
                <div class="si-price">${{ (item.price * item.qty).toFixed(2) }}</div>
              </div>
            </div>

            <div class="sidebar-divider" />

            <div class="sidebar-row">
              <span>Subtotal ({{ cartCount }} items)</span>
              <span>${{ subtotal.toFixed(2) }}</span>
            </div>
            <div v-if="savedAmount > 0" class="sidebar-row saving">
              <span>You Save</span>
              <span>-${{ savedAmount.toFixed(2) }}</span>
            </div>
            <div class="sidebar-row">
              <span>Shipping</span>
              <span :class="{ free: shippingCost === 0 }">{{ shippingCost === 0 ? 'Free' : '$' + shippingCost.toFixed(2) }}</span>
            </div>

            <div class="sidebar-divider" />

            <div class="sidebar-total">
              <span>Total</span>
              <span>${{ orderTotal.toFixed(2) }}</span>
            </div>

            <!-- Trust badges -->
            <div class="trust-badges">
              <div class="trust-item"><i class="bi bi-shield-check"></i> Secure Checkout</div>
              <div class="trust-item"><i class="bi bi-arrow-repeat"></i> 30-Day Return</div>
              <div class="trust-item"><i class="bi bi-lock"></i> Encrypted</div>
            </div>
          </div>

        </div>
      </template>

    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCart } from '@/composables/useCart'
import { useOrderHistory } from '@/composables/useOrderHistory'
// ✅ FIX 1: Changed useSharedToast to useToast
import { useToast } from '@/composables/useToast'
import { useCheckout } from '@/composables/useCheckout'
import StepIndicator from '@/components/StepIndicator.vue'

const router = useRouter()
const { cart, cartCount, subtotal, savedAmount, clearCart } = useCart()
const { createOrder } = useOrderHistory()
// ✅ FIX 2: Changed destructuring
const { showToast } = useToast()

const {
  step, totalSteps, placing, progress,
  shipping, payment, shippingMethods, selectedShipping, paymentMethods,
  shippingErrors, shippingValid, paymentErrors, paymentValid, shippingCost,
  nextStep, prevStep, goToStep, resetCheckout, formatCardNumber, formatExpiry
} = useCheckout()

const showErrors = ref(false)
const showPayErrors = ref(false)

const orderTotal = computed(() => subtotal.value + shippingCost.value)

const activePaymentName = computed(() => {
  const m = paymentMethods.find(p => p.id === payment.method)
  return m ? m.name : 'Cash on Delivery'
})

function hasError(keyword) {
  if (!showErrors.value) return false
  return shippingErrors.value.some(e => e.toLowerCase().includes(keyword.toLowerCase()))
}

function hasPayError(keyword) {
  if (!showPayErrors.value) return false
  return paymentErrors.value.some(e => e.toLowerCase().includes(keyword.toLowerCase()))
}

function handleStep1() {
  showErrors.value = true
  if (shippingValid.value) {
    showErrors.value = false
    nextStep()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

function handleStep2() {
  showPayErrors.value = true
  if (paymentValid.value) {
    showPayErrors.value = false
    nextStep()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

function handlePlaceOrder() {
  if (!shippingValid.value) {
    showErrors.value = true
    return
  }

  placing.value = true

  setTimeout(() => {
    const order = createOrder(
      [...cart],
      orderTotal.value,
      savedAmount.value,
      activePaymentName.value
    )

    if (order) {
      clearCart()
      resetCheckout()
      // ✅ FIX 3: Updated to new object format
      showToast({
        type: 'success',
        msg: 'Order placed successfully!',
        title: 'Success'
      })
      setTimeout(() => router.push('/orders'), 800)
    }

    placing.value = false
  }, 2000)
}
</script>

<style scoped>
.checkout-page { background: var(--bg2); min-height: 80vh; padding: 40px 0 60px; }
.checkout-inner { max-width: 1100px; margin: 0 auto; padding: 0 20px; }

.checkout-header { display: flex; align-items: center; gap: 14px; margin-bottom: 28px; flex-wrap: wrap; }
.back-btn { width: 40px; height: 40px; border-radius: 10px; border: 1px solid var(--border); background: var(--bg); color: var(--text2); display: flex; align-items: center; justify-content: center; font-size: .9rem; cursor: pointer; transition: all .25s; flex-shrink: 0; }
.back-btn:hover { border-color: var(--indigo); color: var(--indigo); background: var(--indigo-ll); }
.checkout-header h2 { font-size: 1.4rem; font-weight: 800; text-transform: uppercase; letter-spacing: -.02em; display: flex; align-items: center; gap: 10px; flex: 1; }
.checkout-header h2 i { color: var(--green); font-size: 1rem; }
.step-badge { padding: 5px 14px; border-radius: 100px; background: var(--indigo-ll); border: 1px solid rgba(99,102,241,.15); font-size: .65rem; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: var(--indigo); }

.checkout-empty { text-align: center; padding: 80px 20px; }
.checkout-empty i { font-size: 3.5rem; color: var(--text3); opacity: .15; display: block; margin-bottom: 16px; }
.checkout-empty h3 { font-size: 1.2rem; font-weight: 700; margin-bottom: 8px; }
.checkout-empty p { color: var(--text3); margin-bottom: 24px; }

.checkout-layout { display: grid; grid-template-columns: 1fr 360px; gap: 28px; align-items: start; }

.step-panel { animation: stepIn .4s ease; }
@keyframes stepIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }

.panel-title { font-size: 1.1rem; font-weight: 700; margin-bottom: 20px; display: flex; align-items: center; gap: 10px; }
.panel-title i { color: var(--indigo); font-size: 1.1rem; }
.sub-title { font-size: .82rem; font-weight: 700; margin: 24px 0 12px; text-transform: uppercase; letter-spacing: .04em; color: var(--text2); }

.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.form-group { display: flex; flex-direction: column; gap: 6px; }
.form-group.full { grid-column: 1 / -1; }
.form-group label { font-size: .7rem; font-weight: 600; text-transform: uppercase; letter-spacing: .06em; color: var(--text3); }
.form-group input, .form-group select { padding: 11px 14px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: .84rem; font-family: inherit; outline: none; transition: all .25s; }
.form-group input:focus, .form-group select:focus { border-color: var(--indigo); box-shadow: 0 0 0 3px rgba(99,102,241,.1); }
.form-group input.error, .form-group select.error { border-color: var(--red); box-shadow: 0 0 0 3px rgba(239,68,68,.1); }
.form-group input::placeholder { color: var(--text3); opacity: .5; }

.shipping-methods { display: flex; flex-direction: column; gap: 8px; }
.ship-method { display: flex; align-items: center; gap: 14px; padding: 14px 16px; border: 1px solid var(--border); border-radius: 10px; background: var(--bg); cursor: pointer; transition: all .25s; }
.ship-method:hover { border-color: var(--border2); }
.ship-method.active { border-color: var(--indigo); background: var(--indigo-ll); box-shadow: 0 0 0 1px var(--indigo); }
.ship-radio { width: 18px; height: 18px; border-radius: 50%; border: 2px solid var(--border); display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: all .25s; }
.ship-method.active .ship-radio { border-color: var(--indigo); }
.ship-radio-inner { width: 10px; height: 10px; border-radius: 50%; background: var(--indigo); transform: scale(0); transition: transform .25s; }
.ship-method.active .ship-radio-inner { transform: scale(1); }
.ship-info { flex: 1; }
.ship-name { font-size: .82rem; font-weight: 600; }
.ship-desc { font-size: .68rem; color: var(--text3); }
.ship-price { font-size: .82rem; font-weight: 700; color: var(--text); }
.ship-price.free { color: var(--green); }

.payment-methods { display: flex; flex-direction: column; gap: 8px; margin-bottom: 4px; }
.pay-method { display: flex; align-items: center; gap: 14px; padding: 14px 16px; border: 1px solid var(--border); border-radius: 10px; background: var(--bg); cursor: pointer; transition: all .25s; }
.pay-method:hover { border-color: var(--border2); }
.pay-method.active { border-color: var(--indigo); background: var(--indigo-ll); box-shadow: 0 0 0 1px var(--indigo); }
.pay-icon { font-size: 1.2rem; color: var(--indigo); width: 24px; text-align: center; }
.pay-name { font-size: .82rem; font-weight: 600; }
.pay-desc { font-size: .68rem; color: var(--text3); }

.card-form { margin-top: 16px; overflow: hidden; }
.expand-enter-active, .expand-leave-active { transition: all .3s ease; overflow: hidden; }
.expand-enter-from, .expand-leave-to { opacity: 0; max-height: 0; margin-top: 0; }
.expand-enter-to, .expand-leave-from { opacity: 1; max-height: 400px; }

.security-note { display: flex; align-items: flex-start; gap: 10px; margin-top: 20px; padding: 14px; border-radius: 10px; background: rgba(16,185,129,.06); border: 1px solid rgba(16,185,129,.12); }
.security-note i { color: var(--green); font-size: 1rem; margin-top: 1px; flex-shrink: 0; }
.security-note span { font-size: .76rem; color: var(--text3); line-height: 1.5; }

.error-box { display: flex; align-items: center; gap: 8px; margin-top: 16px; padding: 12px 16px; border-radius: 8px; background: rgba(239,68,68,.08); border: 1px solid rgba(239,68,68,.15); }
.error-box i { color: var(--red); font-size: .85rem; }
.error-box span { font-size: .78rem; color: var(--red); font-weight: 500; }

.review-block { border: 1px solid var(--border); border-radius: 10px; padding: 16px; margin-bottom: 16px; background: var(--bg); }
.review-block-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; padding-bottom: 10px; border-bottom: 1px solid var(--border); }
.review-label { font-size: .78rem; font-weight: 700; color: var(--text2); display: flex; align-items: center; gap: 6px; }
.review-label i { color: var(--indigo); }
.edit-link { background: none; border: none; color: var(--indigo); font-size: .72rem; font-weight: 600; cursor: pointer; font-family: inherit; }
.edit-link:hover { text-decoration: underline; }
.review-name { font-size: .88rem; font-weight: 700; margin-bottom: 4px; }
.review-detail { font-size: .78rem; color: var(--text3); line-height: 1.6; }
.review-items { display: flex; flex-direction: column; gap: 10px; }
.review-item { display: flex; align-items: center; gap: 12px; padding: 8px 0; border-bottom: 1px solid var(--border); }
.review-item:last-child { border-bottom: none; }
.ri-img { width: 48px; height: 48px; border-radius: 8px; overflow: hidden; flex-shrink: 0; background: var(--bg2); }
.ri-img img { width: 100%; height: 100%; object-fit: cover; }
.ri-info { flex: 1; min-width: 0; }
.ri-name { font-size: .8rem; font-weight: 600; display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ri-series { font-size: .66rem; color: var(--text3); }
.ri-qty { font-size: .72rem; color: var(--text3); font-weight: 600; flex-shrink: 0; }
.ri-price { font-size: .82rem; font-weight: 700; flex-shrink: 0; }

.btn-primary { padding: 12px 28px; border-radius: 10px; background: var(--indigo); color: #fff; border: none; font-size: .78rem; font-weight: 700; text-transform: uppercase; letter-spacing: .03em; cursor: pointer; transition: all .25s; font-family: inherit; display: inline-flex; align-items: center; gap: 8px; }
.btn-primary:hover { background: var(--indigo-l); }
.btn-full { width: 100%; justify-content: center; margin-top: 24px; }

.btn-outline { padding: 12px 22px; border-radius: 10px; border: 1px solid var(--border); background: none; color: var(--text); font-size: .78rem; font-weight: 700; text-transform: uppercase; letter-spacing: .03em; cursor: pointer; transition: all .25s; font-family: inherit; display: inline-flex; align-items: center; gap: 6px; }
.btn-outline:hover { border-color: var(--indigo); color: var(--indigo); }

.btn-place { padding: 14px 32px; border-radius: 10px; background: var(--green); color: #fff; border: none; font-size: .82rem; font-weight: 800; text-transform: uppercase; letter-spacing: .03em; cursor: pointer; transition: all .25s; font-family: inherit; display: inline-flex; align-items: center; gap: 8px; min-width: 220px; justify-content: center; }
.btn-place:hover { filter: brightness(1.08); }
.btn-place.loading { opacity: .8; pointer-events: none; }

.btn-spinner { width: 18px; height: 18px; border: 2px solid rgba(255,255,255,.3); border-top-color: #fff; border-radius: 50%; animation: spin .6s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

.step-actions { display: flex; align-items: center; gap: 12px; margin-top: 24px; }

.checkout-sidebar { background: var(--bg); border: 1px solid var(--border); border-radius: 16px; padding: 24px; box-shadow: var(--sh); position: sticky; top: 90px; }
.sidebar-title { font-size: .82rem; font-weight: 700; text-transform: uppercase; letter-spacing: .06em; margin-bottom: 16px; }
.sidebar-items { display: flex; flex-direction: column; gap: 12px; }
.sidebar-item { display: flex; align-items: center; gap: 12px; padding-bottom: 12px; border-bottom: 1px solid var(--border); }
.sidebar-item:last-child { border-bottom: none; padding-bottom: 0; }
.si-img { width: 44px; height: 44px; border-radius: 8px; overflow: hidden; flex-shrink: 0; background: var(--bg2); }
.si-img img { width: 100%; height: 100%; object-fit: cover; }
.si-info { flex: 1; min-width: 0; }
.si-name { font-size: .76rem; font-weight: 600; display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.si-qty { font-size: .62rem; color: var(--text3); }
.si-price { font-size: .78rem; font-weight: 700; flex-shrink: 0; }

.sidebar-divider { height: 1px; background: var(--border); margin: 14px 0; }
.sidebar-row { display: flex; justify-content: space-between; font-size: .78rem; color: var(--text3); margin-bottom: 8px; }
.sidebar-row.free { color: var(--green); font-weight: 600; }
.sidebar-row.saving span:last-child { color: var(--green); }
.sidebar-total { display: flex; justify-content: space-between; font-size: 1.1rem; font-weight: 800; margin-top: 4px; }

.trust-badges { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 20px; padding-top: 16px; border-top: 1px solid var(--border); }
.trust-item { display: flex; align-items: center; gap: 5px; font-size: .6rem; font-weight: 600; color: var(--text3); text-transform: uppercase; letter-spacing: .04em; }
.trust-item i { font-size: .7rem; color: var(--green); }

@media (max-width: 991px) { .checkout-layout { grid-template-columns: 1fr; } .checkout-sidebar { position: static; order: -1; } }
@media (max-width: 600px) { .form-grid { grid-template-columns: 1fr; } .step-actions { flex-direction: column; } .step-actions .btn-outline, .step-actions .btn-place { width: 100%; justify-content: center; } .checkout-header h2 { font-size: 1.1rem; } }
</style>