<template>
  <section class="nl-sec">
    <div class="container-main">
      <div class="text-center reveal" style="max-width:520px;margin:0 auto;">
        <i class="bi bi-envelope-heart-fill" style="font-size:2rem;color:var(--indigo);display:block;margin-bottom:10px;"></i>
        <div style="font-size:.65rem;font-weight:700;text-transform:uppercase;letter-spacing:.18em;color:var(--indigo);margin-bottom:6px;">
          Newsletter
        </div>
        <div style="font-size:1.35rem;font-weight:800;text-transform:uppercase;letter-spacing:-.02em;margin-bottom:6px;">
          Get 15% Off Your First Order
        </div>
        <p style="font-size:.88rem;color:var(--text2);">
          Subscribe for exclusive drops and collector deals.
        </p>
        <form class="nl-form" @submit.prevent="handleSubscribe">
          <input
            type="email"
            v-model="email"
            placeholder="Enter your email address"
            required
          >
          <button type="submit" class="nl-btn">
            Subscribe <i class="bi bi-send"></i>
          </button>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useToast } from '@/composables/useToast'

const email = ref('')
const { showToast } = useToast()

function handleSubscribe() {
  showToast(
    'Subscribed! Check your email for 15% off code.',
    'bi bi-envelope-check-fill',
    'var(--indigo)'
  )
  email.value = ''
}
</script>

<style scoped>
.nl-sec {
  padding: 64px 0; background: var(--bg2);
  border-top: 1px solid var(--border);
}
.nl-form { display: flex; gap: 10px; margin-top: 20px; }
.nl-form input {
  flex: 1; background: var(--bg); border: 1px solid var(--border);
  border-radius: 10px; padding: 14px 20px; color: var(--text);
  font-size: .9rem; font-family: inherit; outline: none;
  transition: all .3s; box-shadow: var(--sh);
}
.nl-form input:focus {
  border-color: var(--indigo);
  box-shadow: 0 0 0 3px rgba(79,70,229,.08);
}
.nl-form input::placeholder { color: var(--text3); }
.nl-btn {
  padding: 14px 32px; border-radius: 10px;
  background: var(--grad1); border: none; color: #fff;
  font-size: .78rem; font-weight: 700; text-transform: uppercase;
  letter-spacing: .04em; cursor: pointer; transition: all .3s;
  font-family: inherit; white-space: nowrap;
}
.nl-btn:hover {
  box-shadow: 0 8px 25px rgba(79,70,229,.3);
  transform: translateY(-1px);
}
</style>