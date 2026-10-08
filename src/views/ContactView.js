/**
 * Contact View - General Corporate Communications & Office Enquiries
 * Dark Aesthetic matching UI reference
 */

import { COMPANY_INFO } from '../data/content.js';
import { renderBreadcrumbs } from '../components/Breadcrumbs.js';

export function renderContactView() {
  return `
    <div class="page-contact" style="background-color: var(--color-dark-bg); min-height: 80vh;">
      <!-- Page Hero Header -->
      <section class="page-hero-dark">
        <div class="container">
          ${renderBreadcrumbs([
            { label: 'Contact', href: '#/contact' }
          ])}

          <div style="max-width: 800px; margin-top: 16px;">
            <div class="eyebrow-badge">
              <span class="red-square"></span> General Communications
            </div>
            <h1 class="section-title" style="font-size: clamp(2.4rem, 4vw, 3.4rem); margin-bottom: 12px;">
              Contact AJC Jewels
            </h1>
            <p class="lead-text">
              General enquiries, corporate communications, and administrative correspondence. For commercial jewellery orders, please use our dedicated B2B Business Enquiry desk.
            </p>
          </div>
        </div>
      </section>

      <!-- Office & Communications Layout -->
      <section style="padding: var(--space-4xl) 0 var(--space-5xl);">
        <div class="container">
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: flex-start;">
            <!-- Left Column: Contact Cards -->
            <div>
              <div style="background-color: var(--color-dark-card); border: 1px solid var(--color-dark-border); padding: 36px; border-radius: 14px; margin-bottom: 24px;">
                <span class="mono-tag" style="color: var(--color-gold-bright);">REGISTERED OFFICE & UNIT</span>
                <h2 style="font-size: 1.6rem; font-weight: 700; color: #FFFFFF; margin: 8px 0 16px;">
                  Manufacturing Facility
                </h2>
                <p style="font-size: 1rem; color: #D0D0D0; line-height: 1.65; margin-bottom: 20px;">
                  <strong>${COMPANY_INFO.name}</strong><br>
                  ${COMPANY_INFO.registeredAddress.line1}<br>
                  ${COMPANY_INFO.registeredAddress.line2}<br>
                  ${COMPANY_INFO.registeredAddress.city}, ${COMPANY_INFO.registeredAddress.state}<br>
                  ${COMPANY_INFO.registeredAddress.country} - ${COMPANY_INFO.registeredAddress.pin}
                </p>

                <div style="border-top: 1px solid var(--color-dark-border); padding-top: 16px; display: flex; flex-direction: column; gap: 8px; font-size: 0.9rem; color: #8E8E8E;">
                  <div><strong>CIN:</strong> <span style="color: #FFFFFF;">${COMPANY_INFO.cin}</span></div>
                  <div><strong>GSTIN:</strong> <span style="color: #FFFFFF;">${COMPANY_INFO.gstin}</span></div>
                  <div><strong>Status:</strong> <span style="color: #FFFFFF;">${COMPANY_INFO.status}</span></div>
                </div>
              </div>

              <!-- Division Routing Notices -->
              <div style="display: flex; flex-direction: column; gap: 16px;">
                <div class="ref-bento-card" style="min-height: auto; padding: 24px; flex-direction: row; align-items: center; justify-content: space-between;">
                  <div>
                    <h4 style="font-size: 1.1rem; font-weight: 700; color: #FFFFFF; margin-bottom: 4px;">Looking to Source Wholesale Jewellery?</h4>
                    <p style="font-size: 0.85rem; color: #8E8E8E;">Retail batch orders, CAD briefs, and catalogue sourcing.</p>
                  </div>
                  <a href="#/enquiry" class="btn-pill-white btn-sm" style="white-space: nowrap;">B2B Enquiry &rarr;</a>
                </div>

                <div class="ref-bento-card" style="min-height: auto; padding: 24px; flex-direction: row; align-items: center; justify-content: space-between;">
                  <div>
                    <h4 style="font-size: 1.1rem; font-weight: 700; color: #FFFFFF; margin-bottom: 4px;">Shareholder / Investor Relations?</h4>
                    <p style="font-size: 0.85rem; color: #8E8E8E;">Secretarial desk, filings, and shareholder grievances.</p>
                  </div>
                  <a href="#/investors?section=contact" class="btn-pill-outline-white btn-sm" style="white-space: nowrap;">Investor Desk &rarr;</a>
                </div>
              </div>
            </div>

            <!-- Right Column: General Message Form -->
            <div style="background-color: var(--color-dark-card); border: 1px solid var(--color-dark-border); padding: 36px; border-radius: 14px;">
              <span class="mono-tag">GENERAL CORRESPONDENCE</span>
              <h3 style="font-size: 1.4rem; font-weight: 700; color: #FFFFFF; margin: 6px 0 20px;">
                Send General Message
              </h3>

              <div id="contact-form-wrapper">
                <form id="general-contact-form" novalidate>
                  <div style="display: flex; flex-direction: column; gap: 16px;">
                    <div>
                      <label style="display: block; font-size: 0.85rem; font-weight: 600; color: #FFFFFF; margin-bottom: 8px;" for="contact-name">
                        Full Name <span style="color: var(--color-accent-red);">*</span>
                      </label>
                      <input type="text" id="contact-name" class="form-input-dark" placeholder="Your name" required>
                      <div class="field-error-msg" id="err-contact-name"></div>
                    </div>

                    <div>
                      <label style="display: block; font-size: 0.85rem; font-weight: 600; color: #FFFFFF; margin-bottom: 8px;" for="contact-email">
                        Email Address <span style="color: var(--color-accent-red);">*</span>
                      </label>
                      <input type="email" id="contact-email" class="form-input-dark" placeholder="name@domain.com" required>
                      <div class="field-error-msg" id="err-contact-email"></div>
                    </div>

                    <div>
                      <label style="display: block; font-size: 0.85rem; font-weight: 600; color: #FFFFFF; margin-bottom: 8px;" for="contact-subject">
                        Subject <span style="color: var(--color-accent-red);">*</span>
                      </label>
                      <input type="text" id="contact-subject" class="form-input-dark" placeholder="Brief subject" required>
                      <div class="field-error-msg" id="err-contact-subject"></div>
                    </div>

                    <div>
                      <label style="display: block; font-size: 0.85rem; font-weight: 600; color: #FFFFFF; margin-bottom: 8px;" for="contact-msg">
                        Message <span style="color: var(--color-accent-red);">*</span>
                      </label>
                      <textarea id="contact-msg" class="form-textarea-dark" rows="4" placeholder="Your non-commercial correspondence..." required></textarea>
                      <div class="field-error-msg" id="err-contact-msg"></div>
                    </div>

                    <button type="submit" class="btn-pill-white" style="margin-top: 8px; width: 100%;">
                      Transmit Message &rarr;
                    </button>
                  </div>
                </form>
              </div>

              <div id="contact-success-wrapper" style="display: none; padding: 24px; text-align: center; background-color: #112415; border: 1px solid #23592E; border-radius: 8px; margin-top: 16px;">
                <h4 style="color: #6CD27F; font-size: 1.25rem; font-weight: 700; margin-bottom: 8px;">Message Received</h4>
                <p style="font-size: 0.9rem; color: #B4E6BE;">Thank you for writing to our administrative office. We will attend to your note shortly.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

export function setupContactInteractions() {
  const form = document.getElementById('general-contact-form');
  const formWrap = document.getElementById('contact-form-wrapper');
  const successWrap = document.getElementById('contact-success-wrapper');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    document.querySelectorAll('.field-error-msg').forEach(el => el.textContent = '');

    const name = document.getElementById('contact-name')?.value.trim();
    const email = document.getElementById('contact-email')?.value.trim();
    const subject = document.getElementById('contact-subject')?.value.trim();
    const msg = document.getElementById('contact-msg')?.value.trim();

    let err = false;
    if (!name) {
      document.getElementById('err-contact-name').textContent = 'Please enter your name';
      err = true;
    }
    if (!email || !email.includes('@')) {
      document.getElementById('err-contact-email').textContent = 'Please enter a valid email';
      err = true;
    }
    if (!subject) {
      document.getElementById('err-contact-subject').textContent = 'Please specify a subject';
      err = true;
    }
    if (!msg || msg.length < 5) {
      document.getElementById('err-contact-msg').textContent = 'Please enter your message';
      err = true;
    }

    if (err) return;

    formWrap.style.display = 'none';
    successWrap.style.display = 'block';
  });
}
