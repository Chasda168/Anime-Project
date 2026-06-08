<template>
  <footer class="footer">
    <div class="container-main">
      <div class="footer-grid">
        <div class="footer-col footer-col-brand">
          <a href="/" class="footer-brand">
            <div class="footer-brand-ico"><i class="bi bi-box-seam-fill"></i></div>
            <div class="footer-brand-txt">FIGURE <span>VAULT</span></div>
          </a>
          <p class="footer-desc">Your trusted source for premium authentic anime figures. Shipping worldwide since 2019.</p>
          <div class="footer-social">
            <a href="#"><i class="bi bi-twitter-x"></i></a>
            <a href="#"><i class="bi bi-instagram"></i></a>
            <a href="#"><i class="bi bi-discord"></i></a>
            <a href="#"><i class="bi bi-youtube"></i></a>
            <a href="#"><i class="bi bi-tiktok"></i></a>
          </div>
        </div>

        <div class="footer-col">
          <div class="footer-title">Shop</div>
          <a href="#" class="footer-link" v-for="c in shopLinks" :key="c.name" @click.prevent="handleShopLink(c.name)">{{ c.name }}</a>
        </div>

        <div class="footer-col">
          <div class="footer-title">Series</div>
          <a href="#" class="footer-link" v-for="s in seriesList" :key="s" @click.prevent="handleSeriesLink(s)">{{ s }}</a>
        </div>

        <div class="footer-col">
          <div class="footer-title">Support</div>
          <router-link to="/help" class="footer-link">Help Center</router-link>
          <router-link to="/shipping" class="footer-link">Shipping Info</router-link>
          <router-link to="/returns" class="footer-link">Returns</router-link>
          <router-link to="/contact" class="footer-link">Contact Us</router-link>
        </div>

        <div class="footer-col">
          <div class="footer-title">We Accept</div>
          <div class="footer-pay">
            <span v-for="p in payments" :key="p">{{ p }}</span>
          </div>
          <div class="footer-title" style="margin-top:24px;">Newsletter</div>
          <form class="footer-nl" @submit.prevent="handleSub">
            <input type="email" v-model="nlEmail" placeholder="Your email" required>
            <button type="submit" class="footer-nl-btn"><i class="bi bi-send"></i></button>
          </form>
        </div>
      </div>

      <div class="footer-bottom">
        <span>&copy; 2025 Figure Vault. All rights reserved.</span>
        <div class="footer-bottom-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { navCategories } from '@/data/categories'
import { seriesList } from '@/data/series'
import { useToast } from '@/composables/useToast'

const router = useRouter()
const { showToast } = useToast()

const shopLinks = navCategories.filter(c => c.name !== 'All')
const payments = ['VISA', 'MASTERCARD', 'AMEX', 'PAYPAL', 'APPLE PAY']
const nlEmail = ref('')

function handleShopLink(name) {
  router.push({ path: '/', query: { cat: name.toLowerCase() } })
}

function handleSeriesLink(series) {
  router.push({ path: '/', query: { search: series } })
}

function handleSub() {
  showToast('Subscribed! Check email for 15% off code.', 'bi bi-envelope-check-fill', 'var(--indigo)')
  nlEmail.value = ''
}
</script>

<style scoped>
.footer {
  background: var(--text);
  padding: 64px 0 32px;
  color: rgba(255,255,255,.5);
}
.footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr 1.2fr;
  gap: 40px;
}
.footer-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
  text-decoration: none;
}
.footer-brand-ico {
  width: 36px;
  height: 36px;
  border-radius: 9px;
  background: var(--grad1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  color: #fff;
}
.footer-brand-txt {
  font-size: .95rem;
  font-weight: 900;
  letter-spacing: -.02em;
  text-transform: uppercase;
  color: #fff;
}
.footer-brand-txt span {
  background: var(--grad1);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.footer-desc {
  font-size: .8rem;
  color: rgba(255,255,255,.35);
  line-height: 1.7;
  margin-bottom: 20px;
}
.footer-social {
  display: flex;
  gap: 8px;
}
.footer-social a {
  width: 36px;
  height: 36px;
  border-radius: 9px;
  border: 1px solid rgba(255,255,255,.08);
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255,255,255,.35);
  text-decoration: none;
  transition: all .25s;
  font-size: .85rem;
}
.footer-social a:hover {
  border-color: var(--indigo-l);
  color: var(--indigo-l);
  background: rgba(79,70,229,.1);
}
.footer-title {
  font-size: .68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .15em;
  color: rgba(255,255,255,.45);
  margin-bottom: 18px;
}
.footer-link {
  display: block;
  color: rgba(255,255,255,.35);
  text-decoration: none;
  font-size: .8rem;
  padding: 5px 0;
  transition: all .25s;
}
.footer-link:hover {
  color: #fff;
  padding-left: 6px;
}
.footer-pay {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.footer-pay span {
  padding: 6px 14px;
  background: rgba(255,255,255,.05);
  border: 1px solid rgba(255,255,255,.06);
  border-radius: 6px;
  font-size: .6rem;
  font-weight: 600;
  color: rgba(255,255,255,.35);
}
.footer-nl {
  display: flex;
  gap: 6px;
  margin-top: 12px;
}
.footer-nl input {
  flex: 1;
  background: rgba(255,255,255,.05);
  border: 1px solid rgba(255,255,255,.1);
  border-radius: 8px;
  padding: 10px 14px;
  color: #fff;
  font-size: .78rem;
  font-family: inherit;
  outline: none;
  transition: border-color .25s;
}
.footer-nl input::placeholder { color: rgba(255,255,255,.25); }
.footer-nl input:focus { border-color: var(--indigo-l); }
.footer-nl-btn {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: var(--grad1);
  border: none;
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: .85rem;
  transition: all .25s;
  flex-shrink: 0;
}
.footer-nl-btn:hover { box-shadow: 0 4px 16px rgba(79,70,229,.4); }
.footer-bottom {
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid rgba(255,255,255,.06);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}
.footer-bottom span {
  font-size: .7rem;
  color: rgba(255,255,255,.25);
}
.footer-bottom-links {
  display: flex;
  gap: 16px;
}
.footer-bottom-links a {
  font-size: .7rem;
  color: rgba(255,255,255,.25);
  text-decoration: none;
  transition: color .25s;
}
.footer-bottom-links a:hover { color: rgba(255,255,255,.6); }
@media (max-width: 991px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr 1fr;
    gap: 32px;
  }
  .footer-col-brand {
    grid-column: 1 / -1;
  }
}
@media (max-width: 600px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
    gap: 28px;
  }
  .footer-col-brand {
    grid-column: 1 / -1;
  }
  .footer-bottom {
    flex-direction: column;
    text-align: center;
  }
}
</style>