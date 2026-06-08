import { reactive } from 'vue'

export const badgeTexts = { new: 'New', preorder: 'Pre-Order', limited: 'Limited', sale: 'Sale' }
export const navCats = [{ name: 'All' }, { name: 'Scale Figures', hot: true }]
export const circleCats = [{ name: 'Scale Figures', count: 16, img: '/images/p01.jpg' }]
export const tabs = ['all', 'new', 'best-sellers', 'on-sale']
export const tabLabels = { all: 'All', new: 'New', 'best-sellers': 'Best Sellers', 'on-sale': 'On Sale' }
export const sortOptions = [{ value: 'featured', label: 'Featured' }]
export const seriesList = ['Demon Slayer']
export const socials = ['bi bi-twitter-x']
export const seriesCards = [{ name: 'Demon Slayer', count: 42, img: '/images/p01.jpg' }]
export const features = [{ icon: 'bi bi-patch-check-fill', title: '100% Authentic', desc: 'Verified', cls: 'i1' }]
export const testimonials = [{ name: 'Yuki T.', role: 'Collector', text: 'Great figure!', avatar: 'https://ui-avatars.com/api/?name=Yuki&background=4f46e5&color=fff&size=100' }]
export const payments = ['VISA']

export function makeProducts() {
  return reactive([
    { id:1, name:'Tanjiro', series:'Demon Slayer', price:189.99, oldPrice:null, rating:4.9, reviews:234, category:'Scale Figures', badge:'new', wished:false, height:'28cm', material:'PVC', maker:'Good Smile', stockText:'In Stock', stockClass:'in', image:'/images/p01.jpg', description:'Test product', bestSeller:true }
  ])
}