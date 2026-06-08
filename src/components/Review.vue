<script setup>
import { testimonials } from '../data/store'
</script>
<template>
  <section class="sec">
    <div class="container">
      <div class="sec-head reveal"><div class="sec-title"><i class="bi bi-chat-square-quote-fill"></i> Collector Reviews</div></div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:18px">
        <div v-for="(t, i) in testimonials" :key="t.name" class="t-card reveal" :class="'rd'+(i+1)">
          <div class="t-stars"><i class="bi bi-star-fill" v-for="n in 5" :key="n"></i></div>
          <p class="t-text">"{{ t.text }}"</p>
          <div class="t-author"><img :src="t.avatar" :alt="t.name" class="t-avatar"><div><div class="t-name">{{ t.name }}</div><div class="t-role">{{ t.role }}</div></div></div>
        </div>
      </div>
    </div>
  </section>
</template>
<style scoped>
.t-card{background:var(--bg);border:1px solid var(--border);border-radius:var(--r-lg);padding:28px;height:100%;transition:all .35s;box-shadow:var(--sh)}.t-card:hover{border-color:var(--border2);box-shadow:var(--sh-md)}
.t-stars{color:#f59e0b;font-size:.78rem;margin-bottom:14px;display:flex;gap:3px}
.t-text{font-size:.88rem;color:var(--text2);line-height:1.75;font-style:italic;margin-bottom:20px}
.t-author{display:flex;align-items:center;gap:12px}.t-avatar{width:42px;height:42px;border-radius:50%;object-fit:cover;border:2px solid var(--border)}
.t-name{font-size:.84rem;font-weight:700}.t-role{font-size:.7rem;color:var(--text3)}
</style><script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { testimonials, partners } from '../data/store'

const hoverIdx = ref(null)
const partnerHover = ref(null)
const visible = ref(new Set())

let observer = null

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const idx = Number(entry.target.dataset.idx ?? 0)
          setTimeout(() => visible.value.add(idx), idx * 100)
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  )
  document.querySelectorAll('[data-idx]').forEach((el) => observer.observe(el))
})

onUnmounted(() => observer?.disconnect())

const scrollToReviews = () => {
  document.querySelector('.sec')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <section class="sec">
    <div class="container">

      <!-- ═══════ REVIEWS SECTION ═══════ -->
      <div class="sec-head" :data-idx="0" :class="{ show: visible.has(0) }">
        <div class="badge"><i class="bi bi-chat-square-quote-fill"></i> Testimonials</div>
        <h2 class="sec-title">Collector <span class="grad">Reviews</span></h2>
        <p class="sec-desc">Real experiences from verified buyers who trust our products.</p>
      </div>

      <div class="reviews-grid">
        <div
          v-for="(t, i) in testimonials"
          :key="t.name"
          :data-idx="i + 1"
          class="t-card"
          :class="[
            { show: visible.has(i + 1), featured: i === 1 },
          ]"
          @mouseenter="hoverIdx = i"
          @mouseleave="hoverIdx = null"
        >
          <div class="card-glow" />
          <div class="t-top">
            <div class="quote-icon"><i class="bi bi-chat-square-quote-fill"></i></div>
            <span v-if="i === 1" class="top-tag"><i class="bi bi-trophy-fill" /> Top Review</span>
          </div>
          <div class="t-stars">
            <i class="bi bi-star-fill" v-for="n in 5" :key="n" />
          </div>
          <p class="t-text">"{{ t.text }}"</p>
          <div class="verified">
            <i class="bi bi-patch-check-fill" />
            <span>Verified Purchase</span>
          </div>
          <div class="t-author">
            <div class="avatar-ring">
              <img :src="t.avatar" :alt="t.name" class="t-avatar" />
            </div>
            <div>
              <div class="t-name">{{ t.name }}</div>
              <div class="t-role">{{ t.role }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- ═══════ RATING SUMMARY ═══════ -->
      <div class="rating-bar" :data-idx="10" :class="{ show: visible.has(10) }">
        <div class="rating-block">
          <span class="rating-num">4.9</span>
          <div class="rating-right">
            <div class="rating-stars">
              <i class="bi bi-star-fill" v-for="n in 5" :key="n" />
            </div>
            <span class="rating-count">Based on 2,847 reviews</span>
          </div>
        </div>
        <div class="bar-divider" />
        <div class="rating-rec">
          <i class="bi bi-people-fill" />
          <span>98% recommend this product</span>
        </div>
      </div>

      <!-- ═══════ SHIMMER LINE ═══════ -->
      <div class="shimmer" :data-idx="11" :class="{ show: visible.has(11) }" />

      <!-- ═══════ TRUSTED PARTNERS ═══════ -->
      <div class="partners-wrap" :data-idx="12" :class="{ show: visible.has(12) }">
        <div class="sec-head">
          <div class="badge"><i class="bi bi-shield-check" /> Trusted Worldwide</div>
          <h2 class="sec-title">Trusted <span class="grad">Partners</span></h2>
          <p class="sec-desc">Authorized retailer for the world's most prestigious brands.</p>
        </div>

        <div class="partners-grid">
          <div
            v-for="(p, i) in partners"
            :key="p.name"
            class="partner-item"
            @mouseenter="partnerHover = i"
            @mouseleave="partnerHover = null"
          >
            <img :src="p.logo" :alt="p.name" />
          </div>
        </div>

        <!-- ═══════ TRUST SIGNALS ═══════ -->
        <div class="trust-row" :data-idx="13" :class="{ show: visible.has(13) }">
          <div class="auth-badge">
            <div class="auth-icon"><i class="bi bi-patch-check-fill" /></div>
            <div class="auth-info">
              <div class="auth-title">100% Authentic</div>
              <div class="auth-sub">Every product verified & certified genuine</div>
            </div>
          </div>
          <div class="signals">
            <div class="signal">
              <div class="signal-icon"><i class="bi bi-truck" /></div>
              <span>Free Shipping</span>
            </div>
            <div class="signal">
              <div class="signal-icon"><i class="bi bi-arrow-repeat" /></div>
              <span>30-Day Return</span>
            </div>
            <div class="signal">
              <div class="signal-icon"><i class="bi bi-lock-fill" /></div>
              <span>Secure Pay</span>
            </div>
            <div class="signal">
              <div class="signal-icon"><i class="bi bi-headset" /></div>
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
/* ────────── REVEAL ────────── */
[data-idx] {
  opacity: 0;
  transform: translateY(24px);
  filter: blur(5px);
  transition: opacity .65s cubic-bezier(.2,.8,.2,1),
              transform .65s cubic-bezier(.2,.8,.2,1),
              filter .65s cubic-bezier(.2,.8,.2,1);
}
[data-idx].show {
  opacity: 1;
  transform: translateY(0);
  filter: blur(0);
}

/* ────────── SECTION HEAD ────────── */
.sec-head {
  text-align: center;
  margin-bottom: 48px;
}
.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 15px;
  border-radius: 100px;
  border: 1px solid var(--border);
  background: rgba(255,255,255,.025);
  font-size: .65rem;
  font-weight: 600;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--text3);
  margin-bottom: 16px;
}
.badge i { color: var(--sky, #38bdf8); font-size: .7rem; }

.sec-title {
  font-size: clamp(1.9rem, 5vw, 3.2rem);
  font-weight: 300;
  letter-spacing: -.015em;
  color: #fff;
  margin-bottom: 12px;
  line-height: 1.1;
}
.grad {
  font-weight: 500;
  background: linear-gradient(135deg, #38bdf8, #2563eb);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.sec-desc {
  font-size: .88rem;
  font-weight: 300;
  color: var(--text2);
  max-width: 500px;
  margin: 0 auto;
  line-height: 1.7;
}

/* ────────── REVIEWS GRID ────────── */
.reviews-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 20px;
  margin-bottom: 36px;
}
@media (min-width: 920px) {
  .reviews-grid { grid-template-columns: repeat(3, 1fr); }
}

/* ────────── CARD ────────── */
.t-card {
  --sky: #38bdf8;
  position: relative;
  background: rgba(14,18,22,.5);
  border: 1px solid rgba(255,255,255,.05);
  border-radius: 16px;
  padding: 28px;
  height: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all .38s cubic-bezier(.2,.8,.2,1);
}
.t-card.featured {
  border-color: rgba(56,189,248,.14);
  margin-top: -6px;
  margin-bottom: -6px;
}
.t-card:hover {
  border-color: rgba(255,255,255,.11);
  transform: translateY(-4px);
  box-shadow: 0 22px 44px -12px rgba(0,0,0,.45),
              0 0 36px -8px rgba(56,189,248,.07);
}
.t-card:hover .card-glow { opacity: 1; }
.t-card:hover .t-stars i {
  animation: starPop .45s ease forwards;
}

.card-glow {
  position: absolute;
  top: -35%;
  left: 50%;
  transform: translateX(-50%);
  width: 240px;
  height: 160px;
  background: radial-gradient(circle, rgba(56,189,248,.12) 0%, transparent 70%);
  pointer-events: none;
  opacity: 0;
  transition: opacity .45s;
}
.t-card.featured .card-glow { opacity: .3; }

/* Top bar */
.t-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 2px;
}
.quote-icon {
  font-size: 1.25rem;
  color: rgba(56,189,248,.18);
  animation: quoteFloat 4s ease-in-out infinite;
}
@keyframes quoteFloat {
  0%,100% { transform: translateY(0); }
  50%     { transform: translateY(-4px); }
}
.top-tag {
  font-size: .56rem;
  font-weight: 600;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: var(--sky);
  padding: 3px 10px;
  border-radius: 100px;
  border: 1px solid rgba(56,189,248,.18);
  background: rgba(56,189,248,.07);
  display: flex;
  align-items: center;
  gap: 4px;
}
.top-tag i { font-size: .52rem; }

/* Stars */
.t-stars {
  display: flex;
  gap: 3px;
  color: #f59e0b;
  font-size: .76rem;
  margin: 10px 0 14px;
}
@keyframes starPop {
  0%   { transform: scale(1); }
  35%  { transform: scale(1.22) rotate(6deg); }
  65%  { transform: scale(.96); }
  100% { transform: scale(1); }
}

/* Text */
.t-text {
  font-size: .84rem;
  color: var(--text2);
  line-height: 1.8;
  font-style: italic;
  flex: 1;
  margin-bottom: 18px;
}

/* Verified */
.verified {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 11px;
  border-radius: 6px;
  background: rgba(16,185,129,.08);
  border: 1px solid rgba(16,185,129,.15);
  margin-bottom: 18px;
  align-self: flex-start;
}
.verified i { color: #10b981; font-size: .68rem; }
.verified span {
  font-size: .56rem;
  font-weight: 600;
  letter-spacing: .09em;
  text-transform: uppercase;
  color: #10b981;
}

/* Author */
.t-author {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid rgba(255,255,255,.05);
}
.avatar-ring {
  flex-shrink: 0;
  padding: 2px;
  border-radius: 50%;
  background: conic-gradient(#38bdf8, #2563eb, #7c3aed, #38bdf8);
}
.t-avatar {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  object-fit: cover;
  display: block;
}
.t-name { font-size: .82rem; font-weight: 700; color: #fff; }
.t-role { font-size: .68rem; color: var(--text3); margin-top: 2px; }

/* ────────── RATING BAR ────────── */
.rating-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 24px;
  padding: 16px 0 6px;
}
.rating-block { display: flex; align-items: center; gap: 10px; }
.rating-num { font-size: 1.7rem; font-weight: 300; color: #fff; }
.rating-right { display: flex; flex-direction: column; gap: 2px; }
.rating-stars { display: flex; gap: 2px; color: #f59e0b; font-size: .68rem; }
.rating-count { font-size: .66rem; color: var(--text3); font-weight: 300; }
.bar-divider { width: 1px; height: 28px; background: rgba(255,255,255,.07); }
.rating-rec {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: .74rem;
  color: #94a3b8;
  font-weight: 300;
}
.rating-rec i { font-size: .82rem; }

/* ────────── SHIMMER ────────── */
.shimmer {
  height: 1px;
  max-width: 580px;
  margin: 48px auto;
  background: linear-gradient(90deg,
    transparent,
    rgba(56,189,248,.22),
    rgba(14,165,233,.4),
    rgba(56,189,248,.22),
    transparent);
  background-size: 200% 100%;
  animation: shimmer 4s linear infinite;
}
@keyframes shimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* ────────── PARTNERS ────────── */
.partners-wrap { margin-top: 4px; }

.partners-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 14px;
  margin-bottom: 40px;
}
@media (min-width: 700px) {
  .partners-grid { grid-template-columns: repeat(6, 1fr); }
}
.partner-item {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 76px;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,.04);
  background: rgba(255,255,255,.015);
  cursor: pointer;
  transition: all .3s;
  padding: 14px;
}
.partner-item:hover {
  background: rgba(255,255,255,.04);
  border-color: rgba(255,255,255,.09);
}
.partner-item img {
  height: 26px;
  width: auto;
  max-width: 88%;
  object-fit: contain;
  filter: grayscale(1) brightness(.45);
  opacity: .35;
  transition: all .4s;
}
.partner-item:hover img {
  filter: grayscale(0) brightness(1);
  opacity: 1;
}

/* ────────── TRUST ROW ────────── */
.trust-row {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 32px;
}
.auth-badge {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 20px 28px;
  border-radius: 16px;
  border: 1px solid rgba(56,189,248,.16);
  background: rgba(56,189,248,.035);
  animation: badgeGlow 3s ease-in-out infinite;
}
@keyframes badgeGlow {
  0%,100% { box-shadow: 0 0 18px rgba(56,189,248,.08), inset 0 0 16px rgba(56,189,248,.02); }
  50%     { box-shadow: 0 0 32px rgba(56,189,248,.2), inset 0 0 22px rgba(56,189,248,.05); }
}
.auth-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, #38bdf8, #2563eb);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.auth-icon i { color: #fff; font-size: 1.3rem; }
.auth-title { font-size: 1.05rem; font-weight: 600; color: #fff; }
.auth-sub { font-size: .68rem; color: #94a3b8; font-weight: 300; margin-top: 2px; }

.signals { display: flex; align-items: center; gap: 18px; flex-wrap: wrap; }
.signal {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 7px;
  padding: 0 8px;
}
.signal-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: 1px solid rgba(255,255,255,.05);
  background: rgba(255,255,255,.025);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all .3s;
}
.signal:hover .signal-icon {
  border-color: rgba(56,189,248,.18);
  background: rgba(56,189,248,.05);
}
.signal-icon i { font-size: .85rem; color: #94a3b8; transition: color .3s; }
.signal:hover .signal-icon i { color: #38bdf8; }
.signal span {
  font-size: .56rem;
  font-weight: 500;
  letter-spacing: .05em;
  text-transform: uppercase;
  color: #64748b;
}

/* ────────── RESPONSIVE ────────── */
@media (max-width: 640px) {
  .trust-row { flex-direction: column; gap: 22px; }
  .signals { gap: 14px; }
  .t-card.featured { margin-top: 0; margin-bottom: 0; }
  .rating-bar { flex-direction: column; gap: 14px; }
  .bar-divider { width: 40px; height: 1px; }
}
</style>