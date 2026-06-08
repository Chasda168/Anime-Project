import { reactive } from 'vue'

// Store recently viewed products (keeps the last 10)
const recentProducts = reactive([])

export function useRecentlyViewed() {
  function addRecentlyViewed(product) {
    // Remove it if it already exists so it moves to the top
    const index = recentProducts.findIndex(p => p.id === product.id)
    if (index > -1) {
      recentProducts.splice(index, 1)
    }
    
    // Add to the beginning
    recentProducts.unshift(product)

    // Keep only the last 10 items
    if (recentProducts.length > 10) {
      recentProducts.pop()
    }
  }

  return {
    recentProducts,
    addRecentlyViewed
  }
}