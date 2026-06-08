<template>
  <div class="info-page">
    <div class="info-inner">
      <button class="back-btn" @click="$router.push('/')">
        <i class="bi bi-arrow-left"></i> Back to Store
      </button>
      <h1><i class="bi bi-envelope" style="color:var(--indigo);"></i> Contact Us</h1>
      <p class="info-sub">We'd love to hear from you. Get in touch below.</p>

      <div class="contact-grid">
        <!-- Contact Info -->
        <div class="contact-info">
          <div class="ci-item">
            <div class="ci-ico"><i class="bi bi-envelope-fill"></i></div>
            <div>
              <div class="ci-label">Email</div>
              <div class="ci-value">support@figurevault.com</div>
            </div>
          </div>
          <div class="ci-item">
            <div class="ci-ico"><i class="bi bi-telephone-fill"></i></div>
            <div>
              <div class="ci-label">Phone</div>
              <div class="ci-value">+1 (555) 234-5678</div>
              <div style="font-size:.72rem;color:var(--text3);">Mon-Fri, 9AM-6PM EST</div>
            </div>
          </div>
          <div class="ci-item">
            <div class="ci-ico"><i class="bi bi-chat-dots-fill"></i></div>
            <div>
              <div class="ci-label">Live Chat</div>
              <div class="ci-value">Available on our Discord</div>
            </div>
          </div>
          <div class="ci-item">
            <div class="ci-ico"><i class="bi bi-geo-alt-fill"></i></div>
            <div>
              <div class="ci-label">Warehouse</div>
              <div class="ci-value">123 Collector Lane, Suite 400<br>Los Angeles, CA 90001</div>
            </div>
          </div>

          <div class="ci-social">
            <a href="#"><i class="bi bi-twitter-x"></i></a>
            <a href="#"><i class="bi bi-instagram"></i></a>
            <a href="#"><i class="bi bi-discord"></i></a>
            <a href="#"><i class="bi bi-youtube"></i></a>
          </div>
        </div>

        <!-- Contact Form -->
        <div class="contact-form-card">
          <form @submit.prevent="handleSubmit">
            <div class="fg">
              <label class="fg-label">Full Name</label>
              <input class="fg-input" type="text" v-model="form.name" placeholder="Your name" required>
            </div>
            <div class="fg">
              <label class="fg-label">Email Address</label>
              <input class="fg-input" type="email" v-model="form.email" placeholder="you@example.com" required>
            </div>
            <div class="fg">
              <label class="fg-label">Subject</label>
              <select class="fg-input" v-model="form.subject" required>
                <option value="" disabled>Select a topic</option>
                <option>Order Issue</option>
                <option>Product Question</option>
                <option>Shipping Inquiry</option>
                <option>Return / Refund</option>
                <option>Business Partnership</option>
                <option>Other</option>
              </select>
            </div>
            <div class="fg">
              <label class="fg-label">Order Number (optional)</label>
              <input class="fg-input" type="text" v-model="form.order" placeholder="e.g. FV-12345">
            </div>
            <div class="fg">
              <label class="fg-label">Message</label>
              <textarea
                class="fg-input"
                v-model="form.message"
                placeholder="Describe your issue or question..."
                rows="5"
                required
                style="resize:vertical;min-height:100px;"
              ></textarea>
            </div>
            <button type="submit" class="btn-checkout" style="width:100%;" :disabled="sending">
              <div class="spinner" v-if="sending" style="width:16px;height:16px;border-width:2px;"></div>
              <template v-else>
                <i class="bi bi-send"></i> Send Message
              </template>
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useToast } from '@/composables/useToast'

const { showToast } = useToast()
const sending = ref(false)

const form = reactive({
  name: '', email: '', subject: '',
  order: '', message: ''
})

function handleSubmit() {
  sending.value = true
  setTimeout(() => {
    sending.value = false
    showToast('Message sent! We will reply within 24 hours.', 'bi bi-check-circle-fill', 'var(--green)')
    form.name = ''; form.email = ''; form.subject = ''
    form.order = ''; form.message = ''
  }, 1500)
}
</script>

<style scoped>
.info-page { background: var(--bg2); min-height: 60vh; padding: 40px 0; }
.info-inner { max-width: 900px; margin: 0 auto; padding: 0 20px; }
.back-btn {
  display: inline-flex; align-items: center; gap: 8px;
  background: none; border: 1px solid var(--border);
  border-radius: 8px; padding: 10px 18px; color: var(--text2);
  font-size: .8rem; font-weight: 600; cursor: pointer;
  transition: all .25s; font-family: inherit; margin-bottom: 24px;
}
.back-btn:hover { border-color: var(--indigo); color: var(--indigo); }
h1 {
  font-size: 1.6rem; font-weight: 800;
  text-transform: uppercase; letter-spacing: -.02em;
  display: flex; align-items: center; gap: 12px; margin-bottom: 6px;
}
.info-sub { color: var(--text3); font-size: .95rem; margin-bottom: 32px; }
.contact-grid {
  display: grid; grid-template-columns: 1fr 1.4fr;
  gap: 24px; align-items: start;
}
.contact-info {
  background: var(--bg); border: 1px solid var(--border);
  border-radius: var(--r-lg); padding: 28px; box-shadow: var(--sh);
}
.ci-item {
  display: flex; gap: 14px; margin-bottom: 22px;
}
.ci-item:last-of-type { margin-bottom: 20px; }
.ci-ico {
  width: 44px; height: 44px; border-radius: 10px;
  background: var(--indigo-ll); color: var(--indigo);
  display: flex; align-items: center; justify-content: center;
  font-size: 1rem; flex-shrink: 0;
}
.ci-label { font-size: .7rem; color: var(--text3); text-transform: uppercase; letter-spacing: .06em; font-weight: 600; }
.ci-value { font-size: .9rem; font-weight: 600; margin-top: 2px; line-height: 1.4; }
.ci-social { display: flex; gap: 8px; padding-top: 16px; border-top: 1px solid var(--border); }
.ci-social a {
  width: 38px; height: 38px; border-radius: 10px;
  border: 1px solid var(--border);
  display: flex; align-items: center; justify-content: center;
  color: var(--text3); transition: all .25s; font-size: .9rem;
}
.ci-social a:hover { border-color: var(--indigo); color: var(--indigo); background: var(--indigo-ll); }
.contact-form-card {
  background: var(--bg); border: 1px solid var(--border);
  border-radius: var(--r-lg); padding: 28px; box-shadow: var(--sh);
}
.fg { margin-bottom: 16px; }
.fg-label {
  display: block; font-size: .72rem; font-weight: 600;
  text-transform: uppercase; letter-spacing: .06em;
  color: var(--text2); margin-bottom: 6px;
}
.fg-input {
  width: 100%; background: var(--bg2);
  border: 1px solid var(--border); border-radius: 10px;
  padding: 13px 16px; color: var(--text);
  font-size: .88rem; font-family: inherit; outline: none;
  transition: all .3s;
}
.fg-input:focus {
  border-color: var(--indigo);
  box-shadow: 0 0 0 3px rgba(79,70,229,.08); background: var(--bg);
}
.fg-input::placeholder { color: var(--text3); }
.spinner {
  width: 18px; height: 18px;
  border: 2px solid rgba(255,255,255,.3);
  border-top-color: #fff; border-radius: 50%;
  animation: spin .6s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
@media (max-width: 767px) {
  .contact-grid { grid-template-columns: 1fr; }
}
</style>