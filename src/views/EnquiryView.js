/**
 * Business Enquiry View - Dedicated B2B Commercial Sourcing Portal
 * Light Editorial Aesthetic matching uploaded Start a Business Enquiry design
 */

import { COMPANY_INFO, PRODUCTS } from '../data/content.js';

export function renderEnquiryView(queryParams = {}) {
  const prefilledProduct = queryParams.product || '';
  const prefilledCategory = queryParams.category || '';
  const prefilledName = queryParams.name ? decodeURIComponent(queryParams.name) : '';
  const prefilledType = queryParams.type || (prefilledProduct ? 'wholesale' : 'wholesale');
  const productRefValue = prefilledProduct
    ? `${prefilledProduct}${prefilledName ? ` - ${prefilledName}` : (prefilledCategory ? ` (${prefilledCategory})` : '')}`
    : '';

  return `
    <div class="page-enquiry-editorial">
      <!-- 01 FULL-BLEED RINGS HERO -->
      <section class="enq-hero-fullbleed" aria-label="Start a Business Enquiry">
        <img src="/images/figma_downloaded/img_7224.png"
             alt="Fine gold rings — Start a Business Enquiry with AJC"
             class="enq-hero-bg-img"
             loading="eager">
        <div class="enq-hero-scrim" aria-hidden="true"></div>
        <div class="container enq-hero-container">
          <div class="enq-hero-left">
            <h1 class="enq-hero-title">
              Start a Business<br>Enquiry
            </h1>
            <p class="enq-hero-desc">
              Direct commercial communication for jewellery retailers, wholesale dealers, chain stores, and corporate partners. Our production desk reviews specifications and provides volume manufacturing quotes.
            </p>
          </div>
        </div>
        <div class="enq-hero-bottom-fade" aria-hidden="true"></div>
      </section>

      <!-- 02 ENQUIRY FORM CARD -->
      <section class="enq-form-section" aria-label="Business Enquiry Form">
        <div class="container enq-form-container-narrow">
          ${prefilledProduct ? `
            <div class="enq-context-banner">
              <div>
                <span class="mono-tag" style="color: #8F6E44;">PRODUCT CONTEXT PRESERVED</span>
                <div class="enq-context-title">${prefilledName || prefilledProduct}</div>
                <div class="enq-context-meta">
                  Category: <strong>${prefilledCategory || 'Jewellery'}</strong> &middot; Code: <strong>${prefilledProduct}</strong>
                </div>
              </div>
              <span class="enq-context-pill">Auto-Attached to Enquiry</span>
            </div>
          ` : ''}

          <div class="enq-light-card">
            <div id="enquiry-form-container">
              <form id="b2b-enquiry-form" novalidate>
                <div class="enq-light-grid">
                  <div class="enq-light-field full">
                    <label for="enq-type">Enquiry Type</label>
                    <select id="enq-type" required>
                      <option value="wholesale" ${prefilledType === 'wholesale' ? 'selected' : ''}>Bulk Wholesale Sourcing</option>
                      <option value="custom" ${prefilledType === 'custom' ? 'selected' : ''}>Custom Jewellery Manufacturing / CAD Brief</option>
                      <option value="retail" ${prefilledType === 'retail' ? 'selected' : ''}>Retail Counter Supply Agreement</option>
                      <option value="corporate" ${prefilledType === 'corporate' ? 'selected' : ''}>Corporate Sourcing / Institutional Order</option>
                    </select>
                    <div class="field-error-msg" id="err-enq-type"></div>
                  </div>

                  <div class="enq-light-field">
                    <label for="enq-name">Your Full Name</label>
                    <input type="text" id="enq-name" placeholder="Your Name" required>
                    <div class="field-error-msg" id="err-enq-name"></div>
                  </div>

                  <div class="enq-light-field">
                    <label for="enq-company">Business / Company Name</label>
                    <input type="text" id="enq-company" placeholder="Business / Company Name" required>
                    <div class="field-error-msg" id="err-enq-company"></div>
                  </div>

                  <div class="enq-light-field">
                    <label for="enq-email">Business Email</label>
                    <input type="email" id="enq-email" placeholder="business@company.in" required>
                    <div class="field-error-msg" id="err-enq-email"></div>
                  </div>

                  <div class="enq-light-field">
                    <label for="enq-phone">Contact Phone / WhatsApp</label>
                    <input type="tel" id="enq-phone" placeholder="+91 98460 12345" required>
                    <div class="field-error-msg" id="err-enq-phone"></div>
                  </div>

                  <div class="enq-light-field">
                    <label for="enq-location">City &amp; State / Region</label>
                    <input type="text" id="enq-location" placeholder="City & State" required>
                    <div class="field-error-msg" id="err-enq-location"></div>
                  </div>

                  <div class="enq-light-field">
                    <label for="enq-volume">Estimated Volume / Target Units</label>
                    <select id="enq-volume" required>
                      <option value="sample">Trial / Sample Lot (Initial Review)</option>
                      <option value="50-200">50 - 200 Pieces (Standard Batch)</option>
                      <option value="200-500">200 - 500 Pieces (Multi-Store Supply)</option>
                      <option value="500+">500+ Pieces (Wholesale Volume)</option>
                    </select>
                    <div class="field-error-msg" id="err-enq-volume"></div>
                  </div>

                  <div class="enq-light-field full">
                    <label for="enq-product">Product Reference / Catalogue Code</label>
                    <select id="enq-product-select" style="${productRefValue ? 'display:none;' : ''}">
                      <option value="">General Catalogue / Bulk Wholesale Sourcing</option>
                      ${PRODUCTS.map(p => `<option value="${p.code} - ${p.name}">${p.code} - ${p.name} (${p.categoryName})</option>`).join('')}
                    </select>
                    <input type="text" id="enq-product" value="${productRefValue}" placeholder="e.g. AJC-RN-101" style="${productRefValue ? '' : 'margin-top: 8px;'}">
                  </div>

                  <div class="enq-light-field full">
                    <label for="enq-message">Requirement Details &amp; Specifications</label>
                    <textarea id="enq-message" rows="4" placeholder="Specify gold karat preferences (22K/18K), weight targets, delivery timeframe, or custom CAD brief parameters..." required></textarea>
                    <div class="field-error-msg" id="err-enq-message"></div>
                  </div>

                  <div class="enq-light-submit full">
                    <button type="submit" class="btn-enq-submit-brown" id="enquiry-submit-btn">
                      Submit Business Enquiry
                    </button>
                  </div>
                </div>
              </form>
            </div>

            <!-- Simulated Success State Container -->
            <div id="enquiry-success-container" style="display: none;">
              <div class="enq-success-card">
                <div class="enq-success-check" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span class="mono-tag" style="color: #2D6A3E;">ENQUIRY TRANSMITTED</span>
                <h2>Trade Enquiry Successfully Received</h2>
                <p>
                  Thank you for connecting with ${COMPANY_INFO.name}. Your trade reference number is <strong id="success-reference-id">AJC-B2B-84920</strong>. Our commercial production team will review your requirements and reach out within 1 business day.
                </p>
                <div class="enq-success-actions">
                  <a href="#/collections" class="btn-enq-submit-brown" style="width: auto; padding: 12px 28px;">Explore Collections &rarr;</a>
                  <button type="button" class="btn-view-all-pill" id="btn-submit-another">Submit Another Enquiry</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

export function setupEnquiryFormInteractions() {
  const form = document.getElementById('b2b-enquiry-form');
  const formContainer = document.getElementById('enquiry-form-container');
  const successContainer = document.getElementById('enquiry-success-container');
  const refIdEl = document.getElementById('success-reference-id');
  const submitAnotherBtn = document.getElementById('btn-submit-another');
  const productSelect = document.getElementById('enq-product-select');
  const productInput = document.getElementById('enq-product');

  productSelect?.addEventListener('change', () => {
    if (productInput && productSelect.value) {
      productInput.value = productSelect.value;
    }
  });

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    document.querySelectorAll('.field-error-msg').forEach(el => { el.textContent = ''; });

    const type = document.getElementById('enq-type')?.value;
    const name = document.getElementById('enq-name')?.value.trim();
    const company = document.getElementById('enq-company')?.value.trim();
    const email = document.getElementById('enq-email')?.value.trim();
    const phone = document.getElementById('enq-phone')?.value.trim();
    const location = document.getElementById('enq-location')?.value.trim();
    const volume = document.getElementById('enq-volume')?.value;
    const message = document.getElementById('enq-message')?.value.trim();

    let hasError = false;

    if (!type) {
      document.getElementById('err-enq-type').textContent = 'Please select an enquiry purpose.';
      hasError = true;
    }
    if (!name) {
      document.getElementById('err-enq-name').textContent = 'Full name is required.';
      hasError = true;
    }
    if (!company) {
      document.getElementById('err-enq-company').textContent = 'Company name is required.';
      hasError = true;
    }
    if (!email || !email.includes('@')) {
      document.getElementById('err-enq-email').textContent = 'Please provide a valid business email.';
      hasError = true;
    }
    if (!phone || phone.length < 7) {
      document.getElementById('err-enq-phone').textContent = 'Valid phone number is required.';
      hasError = true;
    }
    if (!location) {
      document.getElementById('err-enq-location').textContent = 'City and State are required.';
      hasError = true;
    }
    if (!volume) {
      document.getElementById('err-enq-volume').textContent = 'Please select an estimated volume.';
      hasError = true;
    }
    if (!message || message.length < 10) {
      document.getElementById('err-enq-message').textContent = 'Please provide brief requirement details (minimum 10 characters).';
      hasError = true;
    }

    if (hasError) return;

    const randomRef = `AJC-B2B-${Math.floor(10000 + Math.random() * 89999)}`;
    if (refIdEl) refIdEl.textContent = randomRef;

    formContainer.style.display = 'none';
    successContainer.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  submitAnotherBtn?.addEventListener('click', () => {
    form.reset();
    successContainer.style.display = 'none';
    formContainer.style.display = 'block';
  });
}
