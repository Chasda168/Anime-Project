<template>
  <div class="info-page">
    <div class="info-inner">
      <button class="back-btn" @click="$router.push('/')">
        <i class="bi bi-arrow-left"></i> Back to Store
      </button>
      <h1><i class="bi bi-arrow-counterclockwise" style="color:var(--indigo);"></i> Return Policy</h1>
      <p class="info-sub">Our hassle-free 30-day return policy.</p>

      <div class="info-card">
        <h2><i class="bi bi-check-circle" style="color:var(--green);"></i> 30-Day Returns</h2>
        <p>We accept returns on all unopened items in their original packaging within 30 days of delivery. Items must be in the same condition as received — unopened, with all original seals, tags, and accessories intact.</p>
        <p>To initiate a return, contact our support team with your order number and reason for return. We will provide a prepaid return shipping label.</p>
      </div>

      <div class="info-card">
        <h2><i class="bi bi-exclamation-triangle" style="color:var(--yellow);"></i> Non-Returnable Items</h2>
        <p>The following items cannot be returned:</p>
        <ul class="info-list">
          <li>Opened or unsealed figures (unless defective)</li>
          <li>Pre-order deposits (cancellable before shipment)</li>
          <li>Custom or personalized items</li>
          <li>Items marked as "Final Sale"</li>
          <li>Items returned after 30 days</li>
        </ul>
      </div>

      <div class="info-card">
        <h2><i class="bi bi-star" style="color:var(--yellow);"></i> Damaged or Defective Items</h2>
        <p>If you receive a damaged or defective item, contact us within 48 hours of delivery with clear photos. We will send a free replacement immediately — no return shipping required.</p>
        <p>For minor defects (paint imperfections, small scratches), please provide detailed photos. We assess each case individually and may offer a partial refund, replacement, or store credit.</p>
      </div>

      <div class="info-card">
        <h2><i class="bi bi-cash-coin" style="color:var(--green);"></i> Refund Process</h2>
        <p>Refunds are processed within 5 business days after we receive and inspect the returned item. The refund will be issued to your original payment method.</p>
        <p>Shipping costs are non-refundable unless the return is due to our error (wrong item sent, damaged in transit). There are no restocking fees.</p>
      </div>

      <div class="info-card">
        <h2><i class="bi bi-info-circle" style="color:var(--indigo);"></i> How to Start a Return</h2>
        <ol class="info-list" style="list-style:decimal;padding-left:20px;">
          <li>Email us at <strong>returns@figurevault.com</strong> with your order number</li>
          <li>Include photos of the item and packaging</li>
          <li>Describe the issue or reason for return</li>
          <li>We will respond within 24 hours with a return label or replacement</li>
        </ol>
      </div>
    </div>
  </div>
</template>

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
.info-list {
  padding-left: 20px; color: var(--text2);
  font-size: .9rem; line-height: 2;
}
.info-list li { margin-bottom: 4px; }
</style>