<template>
  <div class="info-page">
    <div class="info-inner">
      <button class="back-btn" @click="$router.push('/')">
        <i class="bi bi-arrow-left"></i> Back to Store
      </button>
      <h1><i class="bi bi-truck" style="color:var(--indigo);"></i> Shipping Information</h1>
      <p class="info-sub">Everything you need to know about our shipping process.</p>

      <div class="info-card" v-for="section in sections" :key="section.title">
        <h2>{{ section.title }}</h2>
        <p v-for="(p, i) in section.paragraphs" :key="i">{{ p }}</p>
        <table v-if="section.table" class="info-table">
          <thead>
            <tr>
              <th v-for="h in section.table.headers" :key="h">{{ h }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, i) in section.table.rows" :key="i">
              <td v-for="(cell, j) in row" :key="j">{{ cell }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
const sections = [
  {
    title: 'Free Shipping',
    paragraphs: [
      'We offer free standard shipping on all orders over $150. Orders under $150 have a flat shipping rate of $9.99 for domestic orders and $14.99 for international orders.',
      'Free shipping applies to standard delivery only. Express and priority shipping upgrades are available at checkout for an additional fee.'
    ]
  },
  {
    title: 'Shipping Options & Delivery Times',
    paragraphs: [
      'Choose the shipping method that best fits your needs at checkout. All orders include full tracking and insurance.'
    ],
    table: {
      headers: ['Method', 'Domestic', 'International', 'Tracking'],
      rows: [
        ['Standard (Free $150+)', '5-8 business days', '10-18 business days', 'Full tracking'],
        ['Express', '2-4 business days', '5-8 business days', 'Full tracking + SMS'],
        ['Priority', '1-2 business days', '3-5 business days', 'Full tracking + SMS + updates']
      ]
    }
  },
  {
    title: 'Packaging',
    paragraphs: [
      'Every figure is professionally packaged to ensure safe delivery. We use a double-box system with custom foam inserts, bubble wrap, and fragile handling labels.',
      'Our damage-free delivery rate is 99.7%. In the rare event of damage, contact us within 48 hours with photos and we will send a free replacement immediately — no return required.'
    ]
  },
  {
    title: 'International Orders',
    paragraphs: [
      'We ship to over 120 countries worldwide. International orders may be subject to customs duties, import taxes, and fees imposed by the destination country. These charges are the responsibility of the recipient.',
      'We accurately declare all shipments. We cannot mark items as "gift" or undervalue shipments.'
    ]
  },
  {
    title: 'Order Processing',
    paragraphs: [
      'Orders placed before 2:00 PM EST on business days are typically processed and shipped within 1-2 business days. Pre-order items ship on the release date.',
      'You will receive a shipping confirmation email with tracking number once your order has been dispatched.'
    ]
  }
]
</script>

<style scoped>
.info-page {
  background: var(--bg2); min-height: 60vh; padding: 40px 0;
}
.info-inner {
  max-width: 800px; margin: 0 auto; padding: 0 20px;
}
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
.info-card {
  background: var(--bg); border: 1px solid var(--border);
  border-radius: var(--r-lg); padding: 28px;
  margin-bottom: 18px; box-shadow: var(--sh);
}
.info-card h2 {
  font-size: 1.05rem; font-weight: 700;
  margin-bottom: 12px; display: flex; align-items: center; gap: 8px;
}
.info-card p {
  font-size: .9rem; color: var(--text2);
  line-height: 1.75; margin-bottom: 10px;
}
.info-card p:last-child { margin-bottom: 0; }
.info-table {
  width: 100%; border-collapse: collapse;
  margin-top: 16px; font-size: .85rem;
}
.info-table th {
  background: var(--bg3); padding: 10px 14px;
  text-align: left; font-size: .7rem; font-weight: 700;
  text-transform: uppercase; letter-spacing: .06em;
  color: var(--text3); border-bottom: 1px solid var(--border);
}
.info-table td {
  padding: 12px 14px; border-bottom: 1px solid var(--border);
  color: var(--text2);
}
.info-table tbody tr:hover { background: var(--bg2); }
.info-table tbody tr:last-child td { border-bottom: none; }
</style>