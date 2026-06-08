<template>
  <footer class="footer">
    <div class="container-main">
      <div class="footer-grid">
        
        <!-- Brand Column -->
        <div class="footer-brand">
          <a href="/" class="footer-logo" @click.prevent="$router.push('/')">
            <div class="f-logo-ico"><i class="bi bi-box-seam-fill"></i></div>
            <div>
              <div class="f-logo-name">FIGURE <span>VAULT</span></div>
              <div class="f-logo-sub">Premium Anime Figures</div>
            </div>
          </a>
          <p class="footer-desc">Your trusted source for 100% authentic anime figures. We bring your favorite characters to life.</p>
          
          <!-- Socials -->
          <div class="footer-socials">
            <a href="#" class="f-social"><i class="bi bi-instagram"></i></a>
            <a href="#" class="f-social"><i class="bi bi-twitter-x"></i></a>
            <a href="#" class="f-social"><i class="bi bi-tiktok"></i></a>
            <a href="#" class="f-social"><i class="bi bi-facebook"></i></a>
          </div>
        </div>

        <!-- Links -->
        <div class="f-col">
          <h4 class="f-col-title">Shop</h4>
          <router-link to="/?cat=scale figures" class="f-link">Scale Figures</router-link>
          <router-link to="/?cat=nendoroid" class="f-link">Nendoroid</router-link>
          <router-link to="/?cat=figma" class="f-link">Figma</router-link>
          <router-link to="/?cat=prize figures" class="f-link">Prize Figures</router-link>
          <router-link to="/?cat=statues" class="f-link">Statues</router-link>
        </div>

        <div class="f-col">
          <h4 class="f-col-title">Series</h4>
          <router-link to="/?search=Demon Slayer" class="f-link">Demon Slayer</router-link>
          <router-link to="/?search=Jujutsu Kaisen" class="f-link">Jujutsu Kaisen</router-link>
          <router-link to="/?search=One Piece" class="f-link">One Piece</router-link>
          <router-link to="/?search=Attack on Titan" class="f-link">Attack on Titan</router-link>
          <router-link to="/?search=Spy x Family" class="f-link">Spy x Family</router-link>
        </div>

        <div class="f-col">
          <h4 class="f-col-title">Support</h4>
          <router-link to="/help" class="f-link">Help Center</router-link>
          <router-link to="/shipping" class="f-link">Shipping Info</router-link>
          <router-link to="/returns" class="f-link">Returns & Refunds</router-link>
          <router-link to="/contact" class="f-link">Contact Us</router-link>
          <router-link to="/faq" class="f-link">FAQ</router-link>
        </div>

        <div class="f-col">
          <h4 class="f-col-title">Legal</h4>
          <router-link to="/privacy" class="f-link">Privacy Policy</router-link>
          <router-link to="/terms" class="f-link">Terms of Service</router-link>
          <router-link to="/refund-policy" class="f-link">Refund Policy</router-link>
          <router-link to="/auth" class="f-link">My Account</router-link>
          <router-link to="/cart" class="f-link">Shopping Cart</router-link>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="footer-bottom">
        <p>&copy; {{ new Date().getFullYear() }} Figure Vault. All rights reserved.</p>
        
        <!-- Newsletter -->
        <div class="footer-newsletter">
          <input type="text" placeholder="Enter your email" class="f-news-input">
          <button class="f-news-btn">Subscribe</button>
        </div>

        <!-- Payments -->
        <div class="footer-payments">
          <img src="https://i.pinimg.com/1200x/72/ae/d6/72aed6a382d80ba47b86f5690ea8bb1a.jpg" alt="ABA BANK" class="pay-img">
          <img src="https://i.pinimg.com/1200x/8c/60/0e/8c600eac1bf06ecd663db232c4611a39.jpg" alt="WING BANK" class="pay-img">
          <img src="https://i.pinimg.com/736x/fc/f0/36/fcf036b71971b0ed73b41423f1107a30.jpg" alt="AC LIDA" class="pay-img">
          <img src="https://img.icons8.com/color/48/paypal.png" alt="Paypal" class="pay-img">
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
</script>
<style scoped>
.footer {
  background: #0a0a0c;
  border-top: 1px solid rgba(255,255,255,.06); 
  padding: 50px 0 0;
  margin-top: 40px;
}

/* ── Main Grid ── */
.footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr 1fr;
  gap: 40px;
  padding-bottom: 40px;
}

/* ── Brand ── */
.footer-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  margin-bottom: 16px;
}

.f-logo-ico {
  width: 38px; height: 38px;
  border-radius: 10px;
  background: var(--grad1);
  display: flex; align-items: center; justify-content: center;
  color: #fff; font-size: 1rem;
}

.f-logo-name {
  font-size: .9rem; font-weight: 900;
  text-transform: uppercase; letter-spacing: -.02em; color: #fff; /* White */
}

.f-logo-name span {
  background: var(--grad1); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}

.f-logo-sub { font-size: .42rem; font-weight: 500; letter-spacing: .15em; text-transform: uppercase; color: rgba(255,255,255,.4); }

.footer-desc {
  font-size: .78rem; color: rgba(255,255,255,.45); line-height: 1.7; margin-bottom: 16px;
}

.footer-socials {
  display: flex; gap: 8px;
}

.f-social {
  width: 34px; height: 34px;
  border-radius: 8px;
  border: 1px solid rgba(255,255,255,.1);
  background: rgba(255,255,255,.05);
  color: rgba(255,255,255,.5);
  display: flex; align-items: center; justify-content: center;
  font-size: .85rem;
  text-decoration: none;
  transition: all .2s;
}

.f-social:hover {
  border-color: var(--indigo);
  color: #fff;
  background: rgba(99,102,241,.15);
}

/* ── Columns ── */
.f-col-title {
  font-size: .7rem; font-weight: 700;
  text-transform: uppercase; letter-spacing: .1em;
  color: #fff; margin-bottom: 16px; /* White */
}

.f-link {
  display: block;
  font-size: .76rem; color: rgba(255,255,255,.4); /* Dimmed */
  text-decoration: none; padding: 3px 0;
  transition: color .2s;
}

.f-link:hover { color: #fff; } /* Bright white on hover */

/* ── Bottom Bar ── */
.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 0;
  border-top: 1px solid rgba(255,255,255,.06);
  gap: 24px;
  flex-wrap: wrap;
}

.footer-bottom p {
  font-size: .72rem; color: rgba(255,255,255,.3);
}

/* ── Newsletter ── */
.footer-newsletter {
  display: flex; gap: 0;
}

.f-news-input {
  padding: 8px 14px;
  border: 1px solid rgba(255,255,255,.1);
  border-right: none;
  border-radius: 6px 0 0 6px;
  background: rgba(255,255,255,.05);
  color: #fff;
  font-size: .72rem;
  font-family: inherit;
  outline: none;
  width: 180px;
}

.f-news-input::placeholder { color: rgba(255,255,255,.3); }
.f-news-input:focus { border-color: var(--indigo); }

.f-news-btn {
  padding: 8px 16px;
  border: 1px solid var(--indigo);
  border-radius: 0 6px 6px 0;
  background: var(--indigo);
  color: #fff;
  font-size: .7rem;
  font-weight: 700;
  text-transform: uppercase;
  cursor: pointer;
  font-family: inherit;
  transition: background .2s;
}

.f-news-btn:hover { background: var(--indigo-l); }

/* ── Payments (Bigger & Original Colors) ── */
.footer-payments {
  display: flex;
  align-items: center;
  gap: 12px;
}

.pay-img {
  height: 36px; /* Made much bigger */
  width: auto;
  object-fit: contain;
  opacity: 1; /* 100% Original Color */
  filter: none; /* No dark mode filters */
  transition: transform .2s;
}

.pay-img:hover { 
  transform: translateY(-3px); /* Just a small lift on hover */
}

/* ── Mobile ── */
@media (max-width: 991px) {
  .footer-grid { grid-template-columns: 1fr 1fr 1fr; }
  .footer-brand { grid-column: 1 / -1; margin-bottom: 10px; }
}

@media (max-width: 600px) {
  .footer-grid { grid-template-columns: 1fr 1fr; gap: 24px; }
  .footer-bottom { flex-direction: column; align-items: flex-start; }
  .footer-newsletter { width: 100%; }
  .f-news-input { flex: 1; }
  .pay-img { height: 28px; } /* Slightly smaller on mobile */
}
</style>