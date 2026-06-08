<template>
  <div>
    <HeroSection @shop-now="shopNow" />
    <Categories @select="selectCategory" @view-all="resetAndGo" />
    <FlashDeals :products="products" @quick-view="openQV" />
    <ProductGrid
      :products="products"
      :search="search"
      :active-cat="activeCat"
      :active-tab="activeTab"
      :sort="sort"
      @update:search="search = $event"
      @update:activeTab="activeTab = $event"
      @update:sort="sort = $event"
      @quick-view="openQV"
      @reset="resetFilters"
    />
    <PromoBanner @filter="handlePromoFilter" />
    <SeriesSection @select-series="selectSeries" />
    <Testimonials />
    <BrandStrip />
    <FeatureStrip @open-detail="openFeatureDetail" />
    <Newsletter />
    <FeatureModal :feature="activeFeature" @close="activeFeature = null" />
  </div>
</template>

<script setup>
import { ref, watch, onMounted, nextTick, inject, reactive } from 'vue'
import { useRoute } from 'vue-router'
import { useReveal } from '@/composables/useReveal'
import { products as rawData } from '@/data/products'
import HeroSection from '@/components/HeroSection.vue'
import Categories from '@/components/Categories.vue'
import FlashDeals from '@/components/FlashDeals.vue'
import ProductGrid from '@/components/ProductGrid.vue'
import PromoBanner from '@/components/PromoBanner.vue'
import SeriesSection from '@/components/SeriesSection.vue'
import Testimonials from '@/components/Testimonials.vue'
import BrandStrip from '@/components/BrandStrip.vue'
import FeatureStrip from '@/components/FeatureStrip.vue'
import Newsletter from '@/components/Newsletter.vue'
import FeatureModal from '@/components/FeatureModal.vue'

const products = reactive(rawData)
const route = useRoute()
const { refresh: refreshReveal } = useReveal()
const openQV = inject('openQV')

const search = ref('')
const activeCat = ref('all')
const sort = ref('featured')
const activeTab = ref('all')
const activeFeature = ref(null)

onMounted(() => {
  if (route.query.cat) activeCat.value = route.query.cat
  if (route.query.search) search.value = route.query.search
  if (route.hash === '#products') {
    nextTick(() => {
      setTimeout(() => {
        const el = document.getElementById('products')
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 300)
    })
  }
})

watch(() => route.query, (q) => {
  if (q.cat) activeCat.value = q.cat
  if (q.search) search.value = q.search
})

function shopNow() { activeCat.value = 'scale figures'; scrollToProducts() }
function selectCategory(name) { activeCat.value = name.toLowerCase(); scrollToProducts() }
function selectSeries(name) { search.value = name; activeCat.value = 'all'; scrollToProducts() }
function handlePromoFilter({ search: s, cat }) { if (s) search.value = s; if (cat) activeCat.value = cat; scrollToProducts() }
function resetAndGo() { activeCat.value = 'all'; scrollToProducts() }
function resetFilters() { search.value = ''; activeCat.value = 'all'; activeTab.value = 'all' }
function openFeatureDetail(feature) { activeFeature.value = feature }

function scrollToProducts() {
  nextTick(() => {
    setTimeout(() => {
      const el = document.getElementById('products')
      if (el) el.scrollIntoView({ behavior: 'smooth' })
      refreshReveal()
    }, 100)
  })
}
</script>