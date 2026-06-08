<template>
  <div id="app-root">
    <div class="preloader" :class="{ hide: !loading }">
      <div class="pre-spinner"></div>
    </div>
    <TopBar />
    <MainNav
      :search="homeSearch"
      :active-cat="homeCat"
      @update:search="homeSearch = $event"
      @set-cat="handleNavCat"
    />
    <router-view v-slot="{ Component }">
      <transition name="page" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
    <AppFooter />
    <AuthModal />
    <QuickView ref="qvRef" />
    <ToastNotification />
    <BackToTop />
  </div>
</template>

<script setup>
import { ref, onMounted, provide } from 'vue'
import { useRouter } from 'vue-router'
import { useCart } from '@/composables/useCart'
import { useWishlist } from '@/composables/useWishlist'
import TopBar from '@/components/TopBar.vue'
import MainNav from '@/components/MainNav.vue'
import AppFooter from '@/components/AppFooter.vue'
import AuthModal from '@/components/AuthModal.vue'
import QuickView from '@/components/QuickView.vue'
import ToastNotification from '@/components/ToastNotification.vue'
import BackToTop from '@/components/BackToTop.vue'

const loading = ref(true)
const homeSearch = ref('')
const homeCat = ref('all')
const qvRef = ref(null)
const router = useRouter()

const { cartCount } = useCart()
const { wishlistCount } = useWishlist()

provide('openQV', (product) => {
  if (qvRef.value) qvRef.value.open(product)
})
provide('cartCount', cartCount)
provide('wishlistCount', wishlistCount)
provide('homeSearch', homeSearch)
provide('homeCat', homeCat)

function handleNavCat(cat) {
  homeCat.value = cat
  router.push({ path: '/', query: { cat: cat } })
  setTimeout(() => {
    const el = document.getElementById('products')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, 200)
}

onMounted(() => {
  setTimeout(() => { loading.value = false }, 600)
})
</script>