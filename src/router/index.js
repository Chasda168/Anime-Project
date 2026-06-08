import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'Home', component: () => import('@/views/HomePage.vue') },
  { path: '/cart', name: 'Cart', component: () => import('@/views/CartView.vue') },
  { path: '/wishlist', name: 'Wishlist', component: () => import('@/views/WishlistView.vue') },
  { path: '/orders', name: 'Orders', component: () => import('@/views/OrderHistoryView.vue') },
  { path: '/checkout', name: 'Checkout', component: () => import('@/views/CheckoutView.vue') },
  { path: '/product/:id', name: 'Product', component: () => import('@/views/ProductDetailView.vue') },
  { path: '/shipping', name: 'Shipping', component: () => import('@/views/ShippingInfo.vue') },
  { path: '/returns', name: 'Returns', component: () => import('@/views/Returns.vue') },
  { path: '/help', name: 'Help', component: () => import('@/views/HelpCenter.vue') },
  { path: '/contact', name: 'Contact', component: () => import('@/views/ContactUs.vue') },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0, behavior: 'smooth' }
  },
  routes
})

export default router