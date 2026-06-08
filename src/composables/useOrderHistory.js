import { reactive, computed } from "vue"
import { useToast } from "@/composables/useToast"

const orders = reactive([])

export function useOrderHistory() {
  const { showToast } = useToast()

  const orderCount = computed(() => orders.length)
  const totalSpent = computed(() => orders.reduce((sum, o) => sum + o.total, 0))
  const totalSaved = computed(() => orders.reduce((sum, o) => sum + o.saved, 0))

  function createOrder(cartItems, subtotal, savedAmount, paymentMethod = 'Credit Card') {
    if (cartItems.length === 0) return null

    const order = {
      orderId: 'ORD-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 5).toUpperCase(),
      date: new Date().toISOString(),
      items: cartItems.map(item => ({
        id: item.id,
        name: item.name,
        series: item.series,
        price: item.price,
        oldPrice: item.oldPrice || null,
        image: item.image,
        qty: item.qty
      })),
      itemCount: cartItems.reduce((s, i) => s + i.qty, 0),
      subtotal,
      saved: savedAmount,
      total: subtotal,
      status: 'Processing',
      paymentMethod,
      estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    }

    orders.unshift(order)

    showToast({
      type: 'success',
      msg: 'Order ' + order.orderId + ' placed successfully!',
      title: 'Order Placed'
    })

    return order
  }

  function getOrderStatus(dateStr) {
    const elapsed = Date.now() - new Date(dateStr).getTime()
    const days = elapsed / (1000 * 60 * 60 * 24)
    if (days < 1) return { label: 'Processing', icon: 'bi bi-clock-history', cls: 'processing' }
    if (days < 3) return { label: 'Shipped', icon: 'bi bi-truck', cls: 'shipped' }
    return { label: 'Delivered', icon: 'bi bi-check-circle', cls: 'delivered' }
  }

  function formatDate(isoStr) {
    return new Date(isoStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })
  }

  function formatDelivery(isoStr) {
    return new Date(isoStr).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
  }

  function clearHistory() {
    orders.splice(0, orders.length)
  }

  return { orders, orderCount, totalSpent, totalSaved, createOrder, getOrderStatus, formatDate, formatDelivery, clearHistory }
}