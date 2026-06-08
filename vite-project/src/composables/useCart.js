import { reactive, computed } from 'vue'

const cart = reactive([])
let nextId = 0

export function useCart() {
  const cartCount = computed(() => cart.reduce((s, i) => s + i.qty, 0))
  const subtotal = computed(() => cart.reduce((s, i) => s + i.price * i.qty, 0))
  const savedAmount = computed(() =>
    cart.reduce((s, i) => s + ((i.oldPrice ? i.oldPrice - i.price : 0) * i.qty), 0)
  )

  function addToCart(product) {
    const existing = cart.find(i => i.id === product.id)
    if (existing) {
      existing.qty++
    } else {
      cart.push({
        cid: ++nextId,
        id: product.id,
        name: product.name,
        series: product.series,
        price: product.price,
        oldPrice: product.oldPrice || null,
        image: product.image,
        qty: 1
      })
    }
    return product.name + ' added to cart'
  }

  function updateQty(cid, delta) {
    const item = cart.find(i => i.cid === cid)
    if (item) {
      item.qty += delta
      if (item.qty <= 0) removeItem(cid)
    }
  }

  function removeItem(cid) {
    const idx = cart.findIndex(i => i.cid === cid)
    if (idx > -1) cart.splice(idx, 1)
  }

  function clearCart() {
    cart.splice(0, cart.length)
  }

  return { cart, cartCount, subtotal, savedAmount, addToCart, updateQty, removeItem, clearCart }
}