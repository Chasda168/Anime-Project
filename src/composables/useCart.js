import { reactive, computed } from 'vue'

const cart = reactive([])

export function useCart() {
  const cartCount = computed(() => cart.reduce((sum, item) => sum + item.qty, 0))

  const subtotal = computed(() => cart.reduce((sum, item) => sum + (item.price * item.qty), 0))

  const savedAmount = computed(() => 
    cart.reduce((sum, item) => {
      if (item.oldPrice) return sum + ((item.oldPrice - item.price) * item.qty)
      return sum
    }, 0)
  )

  function addToCart(product) {
    const existing = cart.find(item => item.id === product.id)
    
    if (existing) {
      existing.qty++
    } else {
      cart.push({
        cid: Date.now(),
        id: product.id,
        name: product.name,
        series: product.series,
        price: product.price,
        oldPrice: product.oldPrice || null,
        image: product.image,
        qty: 1
      })
    }
    
    // Returns the message string for your ProductList.vue to use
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
    const index = cart.findIndex(i => i.cid === cid)
    if (index > -1) cart.splice(index, 1)
  }

  function clearCart() {
    cart.splice(0, cart.length)
  }

  return {
    cart,
    cartCount,
    subtotal,
    savedAmount,
    addToCart,
    updateQty,
    removeItem,
    clearCart
  }
}