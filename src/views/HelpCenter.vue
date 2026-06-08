<template>
  <div class="info-page">
    <div class="info-inner">
      <button class="back-btn" @click="$router.push('/')">
        <i class="bi bi-arrow-left"></i> Back to Store
      </button>
      <h1><i class="bi bi-question-circle" style="color:var(--indigo);"></i> Help Center</h1>
      <p class="info-sub">Find answers to frequently asked questions.</p>

      <div class="faq-item" v-for="(faq, i) in faqs" :key="i" :class="{ open: openFaq === i }">
        <div class="faq-q" @click="openFaq = openFaq === i ? -1 : i">
          <span>{{ faq.q }}</span>
          <i class="bi bi-chevron-down"></i>
        </div>
        <div class="faq-a" v-if="openFaq === i">
          <p v-for="(p, j) in faq.a" :key="j">{{ p }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const openFaq = ref(-1)

const faqs = [
  {
    q: 'How do I know if a figure is authentic?',
    a: [
      'Every figure we sell comes with an authenticity verification card and a unique serial number. You can verify this number on the manufacturer\'s official website.',
      'We source all products directly from authorized Japanese distributors. We have a zero-tolerance policy for bootlegs — if you ever receive an inauthentic item, we offer a full refund plus 20% store credit.'
    ]
  },
  {
    q: 'What does "Pre-Order" mean?',
    a: [
      'Pre-order means the figure has not been released yet. By placing a pre-order, you reserve your copy and lock in the price. Pre-orders require a deposit or full payment upfront.',
      'Release dates are estimates provided by manufacturers and may change. We will notify you of any delays. Pre-orders can be cancelled before the item ships for a full refund.'
    ]
  },
  {
    q: 'What is the difference between Scale, Nendoroid, Figma, and Prize figures?',
    a: [
      'Scale Figures: Highly detailed, static display figures in common scales like 1/7 (~25cm) or 1/8 (~23cm). Premium quality with intricate paintwork.',
      'Nendoroids: Cute, chibi-style figures (~10cm) with interchangeable face plates, accessories, and movable joints. Made by Good Smile Company.',
      'Figma: Articulated action figures (~14cm) with multiple joints for dynamic posing. Made by Max Factory. Great for action scenes.',
      'Prize Figures: Affordable, smaller figures (~15-20cm) originally available as arcade prizes in Japan. Good quality for the price but less detailed than scale figures.'
    ]
  },
  {
    q: 'Do you ship internationally?',
    a: [
      'Yes, we ship to over 120 countries worldwide. Free standard shipping on orders over $150. Express and priority options are available at checkout.',
      'Please note that international orders may be subject to customs duties and import taxes, which are the responsibility of the recipient.'
    ]
  },
  {
    q: 'How is my figure packaged for shipping?',
    a: [
      'Every figure is wrapped in acid-free tissue paper, placed in a custom foam insert inside the manufacturer\'s box, then double-boxed with bubble wrap and foam peanuts.',
      'Fragile stickers and handling instructions are applied to the outer box. Our damage-free delivery rate is 99.7%.'
    ]
  },
  {
    q: 'Can I change or cancel my order?',
    a: [
      'Orders can be modified or cancelled within 2 hours of placement. After that, we begin processing and cannot guarantee changes.',
      'To request a change, email us immediately at orders@figurevault.com with your order number. We will do our best to accommodate.'
    ]
  },
  {
    q: 'What payment methods do you accept?',
    a: [
      'We accept Visa, Mastercard, American Express, PayPal, and Apple Pay. All transactions are encrypted with SSL and processed through secure payment gateways.',
      'We also offer installment payments through PayPal Pay Later for qualifying orders over $200.'
    ]
  },
  {
    q: 'My figure arrived damaged. What do I do?',
    a: [
      'Contact us within 48 hours of delivery with clear photos of the damage and packaging. We will send a free replacement immediately — no return shipping required.',
      'Email photos to support@figurevault.com with your order number and "DAMAGED" in the subject line.'
    ]
  }
]
</script>

<style scoped>
.info-page { background: var(--bg2); min-height: 60vh; padding: 40px 0; }
.info-inner { max-width: 800px; margin: 0 auto; padding: 0 20px; }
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
.faq-item {
  background: var(--bg); border: 1px solid var(--border);
  border-radius: var(--r-lg); margin-bottom: 10px;
  overflow: hidden; box-shadow: var(--sh);
  transition: border-color .25s;
}
.faq-item.open { border-color: var(--indigo); }
.faq-q {
  padding: 18px 22px; cursor: pointer;
  display: flex; justify-content: space-between; align-items: center;
  font-size: .92rem; font-weight: 600; gap: 12px;
  transition: color .25s;
}
.faq-q:hover { color: var(--indigo); }
.faq-q i {
  font-size: .75rem; color: var(--text3);
  transition: transform .3s; flex-shrink: 0;
}
.faq-item.open .faq-q i { transform: rotate(180deg); color: var(--indigo); }
.faq-a { padding: 0 22px 18px; }
.faq-a p {
  font-size: .88rem; color: var(--text2);
  line-height: 1.75; margin-bottom: 8px;
}
.faq-a p:last-child { margin-bottom: 0; }
</style>