<template>
  <section class="sec">
    <div class="t-glow"></div>
    <div class="container-main">
      <div class="sec-head reveal">
        <span class="sec-label"><i class="bi bi-stars"></i> Trusted by Collectors</span>
        <div class="sec-title">
          <i class="bi bi-chat-square-quote-fill"></i> Collector Reviews
        </div>
        <p class="sec-desc">Real feedback from real collectors — see why thousands choose Figure Vault.</p>
      </div>

      <div class="t-grid">
        <div 
          class="t-card reveal" 
          :class="['rd' + (i + 1), { 't-featured': i === 0 }]"
          v-for="(t, i) in testimonials" 
          :key="t.name"
        >
          <div class="t-accent"></div>

          <div class="t-quote">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <path d="M10 8H6C5.46957 8 4.96086 8.21071 4.58579 8.58579C4.21071 8.96086 4 9.46957 4 10V14C4 14.5304 4.21071 15.0391 4.58579 15.4142C4.96086 15.7893 5.46957 16 6 16H8C8 16.5304 7.78929 17.0391 7.41421 17.4142C7.03914 17.7893 6.53043 18 6 18V20C7.06087 20 8.07828 19.5786 8.82843 18.8284C9.57857 18.0783 10 17.0609 10 16V10C10 9.46957 9.78929 8.96086 9.41421 8.58579C9.03914 8.21071 10 8 10 8Z" fill="currentColor" opacity=".15"/>
              <path d="M20 8H16C15.4696 8 14.9609 8.21071 14.5858 8.58579C14.2107 8.96086 14 9.46957 14 10V14C14 14.5304 14.2107 15.0391 14.5858 15.4142C14.9609 15.7893 15.4696 16 16 16H18C18 16.5304 17.7893 17.0391 17.4142 17.4142C17.0391 17.7893 16.5304 18 16 18V20C17.0609 20 18.0783 19.5786 18.8284 18.8284C19.5786 18.0783 20 17.0609 20 16V10C20 9.46957 19.7893 8.96086 19.4142 8.58579C19.0391 8.21071 20 8 20 8Z" fill="currentColor" opacity=".15"/>
              <path d="M10 8H6C5.46957 8 4.96086 8.21071 4.58579 8.58579C4.21071 8.96086 4 9.46957 4 10V14C4 14.5304 4.21071 15.0391 4.58579 15.4142C4.96086 15.7893 5.46957 16 6 16H8C8 16.5304 7.78929 17.0391 7.41421 17.4142C7.03914 17.7893 6.53043 18 6 18V20C7.06087 20 8.07828 19.5786 8.82843 18.8284C9.57857 18.0783 10 17.0609 10 16V10C10 9.46957 9.78929 8.96086 9.41421 8.58579C9.03914 8.21071 10 8 10 8Z" fill="currentColor"/>
              <path d="M20 8H16C15.4696 8 14.9609 8.21071 14.5858 8.58579C14.2107 8.96086 14 9.46957 14 10V14C14 14.5304 14.2107 15.0391 14.5858 15.4142C14.9609 15.7893 15.4696 16 16 16H18C18 16.5304 17.7893 17.0391 17.4142 17.4142C17.0391 17.7893 16.5304 18 16 18V20C17.0609 20 18.0783 19.5786 18.8284 18.8284C19.5786 18.0783 20 17.0609 20 16V10C20 9.46957 19.7893 8.96086 19.4142 8.58579C19.0391 8.21071 20 8 20 8Z" fill="currentColor"/>
            </svg>
          </div>

          <div class="t-verified" v-if="i === 0">
            <i class="bi bi-patch-check-fill"></i> Verified Collector
          </div>

          <div class="t-stars">
            <i class="bi bi-star-fill" v-for="n in 5" :key="n"></i>
            <span class="t-rating">5.0</span>
          </div>

          <p class="t-text">"{{ t.text }}"</p>

          <div class="t-author">
            <div class="t-avatar-ring" :class="'ring' + (i + 1)">
              <img :src="t.avatar" :alt="t.name" class="t-avatar">
            </div>
            <div class="t-author-info">
              <div class="t-name">{{ t.name }}</div>
              <div class="t-role">{{ t.role }}</div>
            </div>
            <div class="t-order-badge" v-if="i === 0">
              <i class="bi bi-bag-check-fill"></i>
              <span>30+ orders</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { testimonials } from '@/data/testimonials'
</script>

<style scoped>
.t-glow {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  width: 600px; height: 400px;
  background: radial-gradient(ellipse, rgba(99,102,241,.06) 0%, transparent 70%);
  pointer-events: none;
}

.sec-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: .72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: .1em;
  color: var(--accent, #6366f1);
  background: rgba(99,102,241,.08);
  padding: 6px 14px;
  border-radius: 100px;
  margin-bottom: 14px;
}

.sec-label i { font-size: .7rem; }

.sec-desc {
  font-size: .9rem;
  color: var(--text3);
  margin-top: 8px;
  max-width: 480px;
}

.t-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-top: 40px;
}

@media (max-width: 991px) { .t-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 600px) { .t-grid { grid-template-columns: 1fr; max-width: 420px; margin-inline: auto; } }

.t-card {
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 28px 26px 24px;
  height: 100%;
  position: relative;
  overflow: hidden;
  transition: all .45s cubic-bezier(.4,0,.2,1);
  display: flex;
  flex-direction: column;
}

.t-accent {
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
  opacity: 0;
  transition: opacity .45s;
}

.t-card:hover { transform: translateY(-6px); }
.t-card:hover .t-accent { opacity: 1; }

.t-featured {
  border-color: rgba(245,158,11,.2);
  box-shadow: 0 0 0 1px rgba(245,158,11,.05), var(--sh);
}

.rd1 .t-accent { background: linear-gradient(90deg, #f59e0b, #fb923c); }
.rd1:hover { border-color: rgba(245,158,11,.35); box-shadow: 0 12px 40px -8px rgba(245,158,11,.15); }
.rd1:hover .t-quote { color: rgba(245,158,11,.18); }

.rd2 .t-accent { background: linear-gradient(90deg, #6366f1, #a78bfa); }
.rd2:hover { border-color: rgba(99,102,241,.35); box-shadow: 0 12px 40px -8px rgba(99,102,241,.15); }
.rd2:hover .t-quote { color: rgba(99,102,241,.18); }

.rd3 .t-accent { background: linear-gradient(90deg, #10b981, #34d399); }
.rd3:hover { border-color: rgba(16,185,129,.35); box-shadow: 0 12px 40px -8px rgba(16,185,129,.15); }
.rd3:hover .t-quote { color: rgba(16,185,129,.18); }

.t-quote {
  position: absolute;
  top: 18px; right: 22px;
  color: var(--border);
  transition: color .45s;
  pointer-events: none;
}

.t-verified {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: .65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .06em;
  color: #6366f1;
  background: rgba(99,102,241,.08);
  padding: 4px 10px;
  border-radius: 6px;
  margin-bottom: 14px;
  width: fit-content;
}

.t-verified i { font-size: .7rem; }

.t-stars {
  display: flex;
  align-items: center;
  gap: 2px;
  margin-bottom: 16px;
  color: #f59e0b;
  font-size: .72rem;
}

.t-rating {
  font-size: .72rem;
  font-weight: 700;
  color: var(--text);
  margin-left: 8px;
}

.t-text {
  font-size: .86rem;
  color: var(--text2);
  line-height: 1.78;
  font-style: italic;
  flex: 1;
  margin-bottom: 22px;
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.t-author {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-top: 18px;
  border-top: 1px solid var(--border);
}

.t-avatar-ring {
  width: 46px; height: 46px;
  border-radius: 50%;
  padding: 2px;
  flex-shrink: 0;
  transition: transform .4s;
}

.t-card:hover .t-avatar-ring { transform: scale(1.05); }

.ring1 { background: linear-gradient(135deg, #f59e0b, #fb923c); }
.ring2 { background: linear-gradient(135deg, #6366f1, #a78bfa); }
.ring3 { background: linear-gradient(135deg, #10b981, #34d399); }

.t-avatar {
  width: 100%; height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--bg);
  display: block;
}

.t-author-info { flex: 1; min-width: 0; }

.t-name {
  font-size: .84rem;
  font-weight: 700;
  color: var(--text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.t-role {
  font-size: .68rem;
  color: var(--text3);
  margin-top: 2px;
}

.t-order-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: .62rem;
  font-weight: 600;
  color: #f59e0b;
  background: rgba(245,158,11,.08);
  padding: 4px 8px;
  border-radius: 6px;
  white-space: nowrap;
  flex-shrink: 0;
}

.t-order-badge i { font-size: .7rem; }

@media (max-width: 600px) {
  .t-order-badge { display: none; }
}
</style>