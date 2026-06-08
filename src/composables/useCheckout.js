import { ref, reactive, computed } from 'vue'

export function useCheckout() {
  const step = ref(1)
  const totalSteps = 3
  const placing = ref(false)

  const shipping = reactive({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    province: '',
    zipCode: '',
    country: 'Cambodia'
  })

  const payment = reactive({
    method: 'cod',
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: ''
  })

  const shippingMethods = [
    { id: 'free', name: 'Free Shipping', desc: '7-14 business days', price: 0 },
    { id: 'express', name: 'Express', desc: '3-5 business days', price: 5.99 },
    { id: 'overnight', name: 'Overnight', desc: '1-2 business days', price: 14.99 }
  ]

  const selectedShipping = ref('free')

  const paymentMethods = [
    { id: 'cod', name: 'Cash on Delivery', icon: 'bi bi-cash-stack', desc: 'Pay when you receive' },
    { id: 'aba', name: 'ABA Pay', icon: 'bi bi-bank', desc: 'ABA Bank Transfer' },
    { id: 'wing', name: 'Wing Pay', icon: 'bi bi-wallet2', desc: 'Wing Money Transfer' },
    { id: 'card', name: 'Credit / Debit Card', icon: 'bi bi-credit-card-2-front', desc: 'Visa, Mastercard' }
  ]

  const progress = computed(() => ((step.value - 1) / (totalSteps - 1)) * 100)

  const shippingErrors = computed(() => {
    const errors = []
    if (!shipping.fullName.trim()) errors.push('Full name is required')
    if (!shipping.email.trim()) errors.push('Email is required')
    else if (!/\S+@\S+\.\S+/.test(shipping.email)) errors.push('Invalid email format')
    if (!shipping.phone.trim()) errors.push('Phone number is required')
    else if (shipping.phone.length < 8) errors.push('Phone number too short')
    if (!shipping.address.trim()) errors.push('Address is required')
    if (!shipping.city.trim()) errors.push('City is required')
    if (!shipping.zipCode.trim()) errors.push('Zip code is required')
    return errors
  })

  const shippingValid = computed(() => shippingErrors.value.length === 0)

  const paymentErrors = computed(() => {
    if (payment.method !== 'card') return []
    const errors = []
    if (!payment.cardNumber.trim()) errors.push('Card number is required')
    else if (payment.cardNumber.replace(/\s/g, '').length < 13) errors.push('Card number too short')
    if (!payment.cardName.trim()) errors.push('Cardholder name is required')
    if (!payment.expiry.trim()) errors.push('Expiry date is required')
    if (!payment.cvv.trim()) errors.push('CVV is required')
    else if (payment.cvv.length < 3) errors.push('CVV too short')
    return errors
  })

  const paymentValid = computed(() => paymentErrors.value.length === 0)

  const shippingCost = computed(() => {
    const m = shippingMethods.find(s => s.id === selectedShipping.value)
    return m ? m.price : 0
  })

  function nextStep() { if (step.value < totalSteps) step.value++ }
  function prevStep() { if (step.value > 1) step.value-- }
  function goToStep(n) { if (n >= 1 && n <= totalSteps) step.value = n }

  function resetCheckout() {
    step.value = 1
    placing.value = false
    Object.keys(shipping).forEach(k => shipping[k] = '')
    shipping.country = 'Cambodia'
    selectedShipping.value = 'free'
    payment.method = 'cod'
    payment.cardNumber = ''
    payment.cardName = ''
    payment.expiry = ''
    payment.cvv = ''
  }

  function formatCardNumber(val) {
    const digits = val.replace(/\D/g, '').slice(0, 16)
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ')
  }

  function formatExpiry(val) {
    const digits = val.replace(/\D/g, '').slice(0, 4)
    if (digits.length >= 3) return digits.slice(0, 2) + '/' + digits.slice(2)
    return digits
  }

  return {
    step, totalSteps, placing, progress,
    shipping, payment, shippingMethods, selectedShipping, paymentMethods,
    shippingErrors, shippingValid, paymentErrors, paymentValid, shippingCost,
    nextStep, prevStep, goToStep, resetCheckout, formatCardNumber, formatExpiry
  }
}