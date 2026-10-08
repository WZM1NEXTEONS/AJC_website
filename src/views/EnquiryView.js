/**
 * Business Enquiry View - Dedicated B2B Commercial Sourcing Portal
 * Dark Aesthetic matching UI reference
 */

import { COMPANY_INFO } from '../data/content.js';
import { renderBreadcrumbs } from '../components/Breadcrumbs.js';

export function renderEnquiryView(queryParams = {}) {
  const prefilledProduct = queryParams.product || '';
  const prefilledCategory = queryParams.category || '';
  const prefilledName = queryParams.name ? decodeURIComponent(queryParams.name) : '';
  const prefilledType = queryParams.type || (prefilledProduct ? 'wholesale' : '');

  return `
    <div class="page-enquiry" style="background-color: var(--color-dark-bg); min-height: 80vh;">
      <!-- Page Hero Header -->
      <section class="page-hero-dark">
        <div class="container">
          ${renderBreadcrumbs([
            { label: 'Business Enquiry', href: '#/enquiry' }
          ])}

          <div style="max-width: 800px; margin-top: 16px;">
            <div class="eyebrow-badge">
              <span class="red-square"></span> Commercial Sourcing & Wholesale Desk
            </div>
            <h1 class="section-title" style="font-size: clamp(2.4rem, 4vw, 3.4rem); margin-bottom: 12px;">
              Start a Business Enquiry
            </h1>
            <p class="lead-text">
              Direct commercial communication for jewellery retailers, wholesale dealers, chain stores, and corporate partners. Our production desk reviews specifications and provides volume manufacturing quotes.
            </p>
          </div>
        </div>
      </section>

      <!-- Enquiry Form Container -->
      <section style="padding: var(--space-4xl) 0 var(--space-5xl);">
        <div class="container container-editorial">
          <!-- Preserved Product Context Banner (Section 36) -->
          ${prefilledProduct ? `
            <div style="background-color: var(--color-dark-card); border: 1px solid var(--color-gold-bright); padding: 20px 24px; border-radius: 12px; margin-bottom: 32px; display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap;">
              <div>
                <span class="mono-tag" style="color: var(--color-gold-bright);">PRODUCT CONTEXT PRESERVED</span>
                <div style="font-size: 1.25rem; font-weight: 700; color: #FFFFFF; margin-top: 4px;">
                  ${prefilledName || prefilledProduct}
                </div>
                <div style="font-size: 0.85rem; color: #8E8E8E;">
                  Category: <strong style="color: #FFFFFF;">${prefilledCategory || 'Jewellery'}</strong> · Code: <strong style="color: #FFFFFF;">${prefilledProduct}</strong>
                </div>
              </div>
              <span class="badge badge-gold">Auto-Attached to Enquiry</span>
            </div>
          ` : ''}

          <!-- Form Box -->
          <div style="background-color: var(--color-dark-card); border: 1px solid var(--color-dark-border); padding: clamp(24px, 4vw, 48px); border-radius: 14px;">
            <div id="enquiry-form-container">
              <form id="b2b-enquiry-form" novalidate>
                <div class="form-grid-ref">
                  <!-- Enquiry Type -->
                  <div style="grid-column: span 2;">
                    <label style="display: block; font-size: 0.85rem; font-weight: 600; color: #FFFFFF; margin-bottom: 8px;" for="enq-type">
                      Enquiry Type <span style="color: var(--color-accent-red);">*</span>
                    </label>
                    <select id="enq-type" class="form-select-dark" required>
                      <option value="">Select Enquiry Purpose</option>
                      <option value="wholesale" ${prefilledType === 'wholesale' ? 'selected' : ''}>Bulk Wholesale Sourcing</option>
                      <option value="custom" ${prefilledType === 'custom' ? 'selected' : ''}>Custom Jewellery Manufacturing / CAD Brief</option>
                      <option value="retail" ${prefilledType === 'retail' ? 'selected' : ''}>Retail Counter Supply Agreement</option>
                      <option value="corporate" ${prefilledType === 'corporate' ? 'selected' : ''}>Corporate Sourcing / Institutional Order</option>
                    </select>
                    <div class="field-error-msg" id="err-enq-type"></div>
                  </div>

                  <!-- Full Name -->
                  <div>
                    <label style="display: block; font-size: 0.85rem; font-weight: 600; color: #FFFFFF; margin-bottom: 8px;" for="enq-name">
                      Your Full Name <span style="color: var(--color-accent-red);">*</span>
                    </label>
                    <input type="text" id="enq-name" class="form-input-dark" placeholder="e.g. Rajesh Nair" required>
                    <div class="field-error-msg" id="err-enq-name"></div>
                  </div>

                  <!-- Company Name -->
                  <div>
                    <label style="display: block; font-size: 0.85rem; font-weight: 600; color: #FFFFFF; margin-bottom: 8px;" for="enq-company">
                      Business / Company Name <span style="color: var(--color-accent-red);">*</span>
                    </label>
                    <input type="text" id="enq-company" class="form-input-dark" placeholder="e.g. Malabar Retailers Ltd" required>
                    <div class="field-error-msg" id="err-enq-company"></div>
                  </div>

                  <!-- Email Address -->
                  <div>
                    <label style="display: block; font-size: 0.85rem; font-weight: 600; color: #FFFFFF; margin-bottom: 8px;" for="enq-email">
                      Business Email <span style="color: var(--color-accent-red);">*</span>
                    </label>
                    <input type="email" id="enq-email" class="form-input-dark" placeholder="rajesh@malabar.com" required>
                    <div class="field-error-msg" id="err-enq-email"></div>
                  </div>

                  <!-- Phone Number -->
                  <div>
                    <label style="display: block; font-size: 0.85rem; font-weight: 600; color: #FFFFFF; margin-bottom: 8px;" for="enq-phone">
                      Contact Phone / WhatsApp <span style="color: var(--color-accent-red);">*</span>
                    </label>
                    <input type="tel" id="enq-phone" class="form-input-dark" placeholder="+91 98460 12345" required>
                    <div class="field-error-msg" id="err-enq-phone"></div>
                  </div>

                  <!-- Location -->
                  <div>
                    <label style="display: block; font-size: 0.85rem; font-weight: 600; color: #FFFFFF; margin-bottom: 8px;" for="enq-location">
                      City & State / Region <span style="color: var(--color-accent-red);">*</span>
                    </label>
                    <input type="text" id="enq-location" class="form-input-dark" placeholder="e.g. Kozhikode, Kerala" required>
                    <div class="field-error-msg" id="err-enq-location"></div>
                  </div>

                  <!-- Quantity / Requirement Volume -->
                  <div>
                    <label style="display: block; font-size: 0.85rem; font-weight: 600; color: #FFFFFF; margin-bottom: 8px;" for="enq-volume">
                      Estimated Volume / Target Units <span style="color: var(--color-accent-red);">*</span>
                    </label>
                    <select id="enq-volume" class="form-select-dark" required>
                      <option value="">Select Target Requirement</option>
                      <option value="sample">Trial / Sample Lot (Initial Review)</option>
                      <option value="50-200">50 - 200 Pieces (Standard Batch)</option>
                      <option value="200-500">200 - 500 Pieces (Multi-Store Supply)</option>
                      <option value="500+">500+ Pieces (Wholesale Volume)</option>
                    </select>
                    <div class="field-error-msg" id="err-enq-volume"></div>
                  </div>

                  <!-- Product Interest -->
                  <div style="grid-column: span 2;">
                    <label style="display: block; font-size: 0.85rem; font-weight: 600; color: #FFFFFF; margin-bottom: 8px;" for="enq-product">
                      Product Reference / Catalogue Code
                    </label>
                    <input type="text" id="enq-product" class="form-input-dark" value="${prefilledProduct ? `${prefilledProduct} - ${prefilledName || prefilledCategory}` : ''}" placeholder="e.g. AJC-RN-101 (or leave blank for broad enquiry)">
                  </div>

                  <!-- Message / Specification Details -->
                  <div style="grid-column: span 2;">
                    <label style="display: block; font-size: 0.85rem; font-weight: 600; color: #FFFFFF; margin-bottom: 8px;" for="enq-message">
                      Requirement Details & Specifications <span style="color: var(--color-accent-red);">*</span>
                    </label>
                    <textarea id="enq-message" class="form-textarea-dark" rows="4" placeholder="Specify gold karat preferences (22K/18K), weight targets, delivery timeframe, or custom CAD brief parameters..." required></textarea>
                    <div class="field-error-msg" id="err-enq-message"></div>
                  </div>

                  <!-- Submit Action -->
                  <div style="grid-column: span 2; margin-top: 12px;">
                    <button type="submit" class="btn-pill-white" id="enquiry-submit-btn" style="width: 100%; padding: 16px; font-size: 0.95rem;">
                      Submit Business Enquiry &rarr;
                    </button>
                    <div style="font-size: 0.78rem; color: #7E7E7E; text-align: center; margin-top: 12px;">
                      Confidential B2B Commercial Channel · Manufacturing Plant: ${COMPANY_INFO.facilityLocation}
                    </div>
                  </div>
                </div>
              </form>
            </div>

            <!-- Simulated Success State Container -->
            <div id="enquiry-success-container" style="display: none;">
              <div style="background-color: #112415; border: 1px solid #23592E; color: #FFFFFF; padding: 48px 32px; border-radius: 14px; text-align: center;">
                <div style="width: 56px; height: 56px; background-color: #23592E; color: #FFFFFF; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px;">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span class="mono-tag" style="color: #6CD27F;">ENQUIRY TRANSMITTED</span>
                <h2 style="font-size: 1.85rem; font-weight: 700; color: #FFFFFF; margin: 8px 0 12px;">
                  Trade Enquiry Successfully Received
                </h2>
                <p style="max-width: 560px; margin: 0 auto 20px; font-size: 1rem; color: #B4E6BE; line-height: 1.6;">
                  Thank you for connecting with AJC Jewel Manufacturers Limited. Your trade reference number is <strong id="success-reference-id" style="color: #FFFFFF;">AJC-B2B-84920</strong>. Our commercial production team will review your requirements and reach out within 1 business day.
                </p>
                <div style="display: flex; gap: 16px; justify-content: center; margin-top: 24px;">
                  <a href="#/products" class="btn-pill-white btn-sm">Explore More Products &rarr;</a>
                  <button type="button" class="btn-pill-outline-white btn-sm" id="btn-submit-another">Submit Another Enquiry</button>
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

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    document.querySelectorAll('.field-error-msg').forEach(el => el.textContent = '');
    document.querySelectorAll('.form-input-dark, .form-select-dark, .form-textarea-dark').forEach(el => el.classList.remove('error'));

    let hasError = false;

    function validateField(id, errorId, message, validator = (v) => !!v) {
      const field = document.getElementById(id);
      const errEl = document.getElementById(errorId);
      if (!field || !validator(field.value.trim())) {
        if (field) field.classList.add('error');
        if (errEl) errEl.textContent = message;
        hasError = true;
      }
    }

    validateField('enq-type', 'err-enq-type', 'Please select an enquiry purpose');
    validateField('enq-name', 'err-enq-name', 'Please provide your full name');
    validateField('enq-company', 'err-enq-company', 'Please provide your business or company name');
    validateField('enq-email', 'err-enq-email', 'Please provide a valid email address', (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
    validateField('enq-phone', 'err-enq-phone', 'Please provide a contact phone number');
    validateField('enq-location', 'err-enq-location', 'Please specify your city or region');
    validateField('enq-volume', 'err-enq-volume', 'Please select an estimated requirement volume');
    validateField('enq-message', 'err-enq-message', 'Please detail your manufacturing requirement (min 10 characters)', (v) => v.length >= 10);

    if (hasError) return;

    const randomRef = 'AJC-B2B-' + Math.floor(10000 + Math.random() * 90000);
    if (refIdEl) refIdEl.textContent = randomRef;

    formContainer.style.display = 'none';
    successContainer.style.display = 'block';
    window.scrollTo({ top: 200, behavior: 'smooth' });
  });

  submitAnotherBtn?.addEventListener('click', () => {
    form.reset();
    formContainer.style.display = 'block';
    successContainer.style.display = 'none';
  });
}
