import { computed, reactive } from 'vue'
// Import as rawProducts
import { products as rawProducts } from '@/data/products'
import { useToast } from '@/composables/useToast'

// ✅ MAGIC FIX: Wrap the data in reactive()
// Now Vue WILL track the 'wished' property even if it was missing in products.js!
const products = reactive(rawProducts)

export function useWishlist() {
  const { showToast } = useToast()

  const wishlist = computed(() => products.filter(p => p.wished))
  const wishlistCount = computed(() => wishlist.value.length)

  function addWish(product) {
    if (!product.wished) {
      product.wished = true
    }
    try {
      showToast({
        type: 'info',
        msg: (product.name || 'Item') + ' added to wishlist',
        title: 'Wishlist'
      })
    } catch (e) {}
  }

  function removeWish(product) {
    if (product.wished) {
      product.wished = false
    }
    try {
      showToast({
        type: 'warning',
        msg: (product.name || 'Item') + ' removed',
        title: 'Removed'
      })
    } catch (e) {}
  }

  function toggleWish(product) {
    if (product.wished) {
      removeWish(product)
    } else {
      addWish(product)
    }
  }

  function isWished(productId) {
    return products.some(p => p.id === productId && p.wished)
  }

  function clearWishlist() {
    products.forEach(p => { p.wished = false })
  }

  return { wishlist, wishlistCount, addWish, removeWish, toggleWish, isWished, clearWishlist }
}