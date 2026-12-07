/**
 * Contact View - General Corporate Communications & Office Enquiries
 * Matches the uploaded Contact page design.
 */

import { COMPANY_INFO } from '../data/content.js';

export function renderContactView() {
  const teams = [
    {
      value: 'wholesale',
      title: 'Product & Wholesale Enquiries',
      desc: 'For retailers, distributors and jewellery businesses looking to source our collections or enquire about product availability'
    },
    {
      value: 'manufacturing',
      title: 'Manufacturing Partnerships',
      desc: 'For retailers, distributors and jewellery businesses looking to source our collections or enquire about product availability'
    },
    {
      value: 'investors',
      title: 'Investor Relations',
      desc: 'For retailers, distributors and jewellery businesses looking to source our collections or enquire about product availability'
    },
    {
      value: 'general',
      title: 'General Enquiries',
      desc: 'For retailers, distributors and jewellery businesses looking to source our collections or enquire about product availability'
    }
  ];

  return `
    <div class="page-contact-editorial">
      <!-- 01 FULL-BLEED HERO SECTION -->
      <section class="contact-hero-fullbleed" aria-label="Contact AJC">
        <img src="/images/contact_hero_phone.jpg"
             alt="Hands holding vintage rotary telephone — Contact AJC Jewel Manufacturers"
             class="contact-hero-bg-img"
             loading="eager">
        <div class="contact-hero-scrim" aria-hidden="true"></div>
        <div class="container contact-hero-container">
          <div class="contact-hero-left">
            <span class="contact-hero-eyebrow">Contact AJC</span>
            <h1 class="contact-hero-title">
              Let's Start a<br>Conversation
            </h1>
            <p class="contact-hero-desc">
              Whether you are a retailer, jewellery brand, distributor, investor or simply have a question, we're here to help you reach the right team at AJC Jewel Manufacturers.
            </p>
          </div>
        </div>
        <div class="contact-hero-bottom-fade" aria-hidden="true"></div>
      </section>

      <!-- 02 CHOOSE THE RIGHT TEAM -->
      <section class="contact-teams-section" aria-label="Choose the Right Team">
        <div class="container">
          <div class="contact-section-head">
            <div class="eyebrow-figma light">
              <span class="orange-dot" aria-hidden="true"></span>
              <span>Contact Channels</span>
            </div>
            <h2 class="home-section-title-dark">
              Choose the <span class="serif-gold-accent">Right Team</span>
            </h2>
            <p class="contact-section-lead">
              AJC's story reflects a gradual expansion from jewellery retail into manufacturing, supported by investment in facilities, equipment and design capabilities.
            </p>
          </div>

          <div class="contact-teams-grid">
            ${teams.map(team => `
              <button type="button" class="contact-team-card" data-team-type="${team.value}">
                <h3>${team.title}</h3>
                <p>${team.desc}</p>
              </button>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- 03 SEND US A MESSAGE & MANUFACTURING FACILITY -->
      <section class="contact-main-split-section" aria-label="Send a Message and Facility Details">
        <div class="container">
          <div class="contact-main-grid">
            <!-- Left Card: Send Us a message -->
            <div class="contact-card-box">
              <h2 class="contact-card-title">
                Send Us <span class="serif-gold-accent">a message</span>
              </h2>
              <p class="contact-card-sub">
                Share a few details and our team will get back to you with the right information or connect you with the appropriate team.
              </p>

              <div id="contact-form-wrapper">
                <form id="general-contact-form" novalidate>
                  <div class="contact-form-grid">
                    <div class="contact-field full">
                      <label for="contact-enquiry-type">Enquiry Type</label>
                      <select id="contact-enquiry-type">
                        <option value="wholesale">Product &amp; Wholesale Enquiry</option>
                        <option value="manufacturing">Manufacturing Partnership</option>
                        <option value="investors">Investor Relations</option>
                        <option value="general">General Enquiry</option>
                      </select>
                    </div>

                    <div class="contact-field">
                      <label for="contact-name">Full Name</label>
                      <input type="text" id="contact-name" placeholder="Enter your full name" required>
                      <span class="contact-err-msg" id="err-contact-name"></span>
                    </div>

                    <div class="contact-field">
                      <label for="contact-business">Business Name</label>
                      <input type="text" id="contact-business" placeholder="Your Business or store name">
                    </div>

                    <div class="contact-field">
                      <label for="contact-email">Business Email</label>
                      <input type="email" id="contact-email" placeholder="your@company.in" required>
                      <span class="contact-err-msg" id="err-contact-email"></span>
                    </div>

                    <div class="contact-field">
                      <label for="contact-phone">Phone/WhatsApp</label>
                      <div class="contact-phone-group">
                        <select id="contact-phone-code" aria-label="Country code">
                          <option value="+91">+91</option>
                          <option value="+971">+971</option>
                          <option value="+1">+1</option>
                          <option value="+44">+44</option>
                        </select>
                        <input type="tel" id="contact-phone" placeholder="9856589652">
                      </div>
                    </div>

                    <div class="contact-field full">
                      <label for="contact-msg">Message</label>
                      <textarea id="contact-msg" rows="4" placeholder="Write your message or enquiry details..." required></textarea>
                      <span class="contact-err-msg" id="err-contact-msg"></span>
                    </div>

                    <div class="contact-consent full">
                      <label class="contact-consent-label">
                        <input type="checkbox" id="contact-consent" checked required>
                        <span>I agree to the collection and use of my information to respond to this enquiry. Read our <a href="#/investors?section=governance">Privacy policy</a></span>
                      </label>
                    </div>

                    <div class="contact-submit-wrap full">
                      <button type="submit" class="btn-contact-submit">Submit Enquiry</button>
                    </div>
                  </div>
                </form>
              </div>

              <div id="contact-success-wrapper" class="contact-success-box" style="display: none;">
                <h4>Message Received</h4>
                <p>Thank you for contacting AJC Jewel Manufacturers Limited. Our team will review your message and respond within 24 hours.</p>
                <button type="button" id="contact-reset-btn" class="btn-contact-directions" style="margin-top: 14px;">Send Another Message</button>
              </div>
            </div>

            <!-- Right Card: Our office & Manufacturing Facility -->
            <div class="contact-card-box contact-facility-card">
              <h2 class="contact-card-title">
                Our office &amp; <span class="serif-gold-accent">Manufacturing Facility</span>
              </h2>
              <p class="contact-card-sub">
                We operate from our integrated manufacturing facility in Malappuram, Kerala, with in-house design, CAD, vacuum investment casting and finishing capabilities.
              </p>

              <div class="contact-facility-photo">
                <img src="/images/contact_facility_building.jpg" alt="AJC Jewel Manufacturers Limited Facility Exterior" loading="lazy">
              </div>

              <div class="contact-address-row">
                <div>
                  <h3 class="contact-company-name">${COMPANY_INFO.name}</h3>
                  <p class="contact-address-text">
                    ${COMPANY_INFO.registeredAddress.line1}<br>
                    ${COMPANY_INFO.registeredAddress.line2}<br>
                    ${COMPANY_INFO.registeredAddress.city}, ${COMPANY_INFO.registeredAddress.state}<br>
                    ${COMPANY_INFO.registeredAddress.country} - ${COMPANY_INFO.registeredAddress.pin}
                  </p>
                </div>
                <a href="https://maps.google.com/?q=Inkel+Greens+Educity+Malappuram+Kerala+676519"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="btn-contact-directions">
                  Get Directions &rarr;
                </a>
              </div>

              <div class="contact-mini-grid">
                <div class="contact-mini-card">
                  <div class="contact-mini-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                  </div>
                  <div>
                    <strong>${COMPANY_INFO.contacts.phone}</strong>
                    <span>Mon–Sat, 9:00 AM–6:00 PM (IST)</span>
                  </div>
                </div>

                <div class="contact-mini-card">
                  <div class="contact-mini-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <line x1="22" y1="2" x2="11" y2="13"></line>
                      <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                    </svg>
                  </div>
                  <div>
                    <strong>${COMPANY_INFO.contacts.generalEmail}</strong>
                    <span>Responds in 24 hours</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 04 DUAL EDITORIAL PROMO CARDS -->
      <section class="contact-promo-section" aria-label="Investor Relations and Business Sourcing">
        <div class="container">
          <div class="contact-promo-grid">
            <article class="contact-promo-card">
              <img src="/images/col_other_banner_clean.jpg" alt="Investor Relations and Corporate Disclosures" class="contact-promo-bg" loading="lazy">
              <div class="contact-promo-overlay">
                <span class="contact-promo-eyebrow">For investors &amp; shareholders</span>
                <h3>Investor Relations</h3>
                <p>Access financial reports, corporate governance documents and other shareholders information</p>
                <a href="#/investors" class="btn-contact-promo-pill">View investor relations &rarr;</a>
              </div>
            </article>

            <article class="contact-promo-card">
              <img src="/images/hero_gold_craft.jpg" alt="Source Jewellery for your Business" class="contact-promo-bg" loading="lazy">
              <div class="contact-promo-overlay">
                <span class="contact-promo-eyebrow">For retailers &amp; wholesalers</span>
                <h3>Source Jewellery for your Business</h3>
                <p>Explore our collections or discuss custom manufacturing for your requirements</p>
                <a href="#/enquiry" class="btn-contact-promo-pill">Start a Business Enquiry &rarr;</a>
              </div>
            </article>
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
  const resetBtn = document.getElementById('contact-reset-btn');
  const typeSelect = document.getElementById('contact-enquiry-type');

  // Clicking a team card selects the enquiry type and scrolls to form
  document.querySelectorAll('.contact-team-card').forEach(card => {
    card.addEventListener('click', () => {
      const val = card.getAttribute('data-team-type');
      if (typeSelect && val) typeSelect.value = val;
      document.querySelectorAll('.contact-team-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      document.getElementById('contact-form-wrapper')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    document.querySelectorAll('.contact-err-msg').forEach(el => el.textContent = '');

    const name = document.getElementById('contact-name')?.value.trim();
    const email = document.getElementById('contact-email')?.value.trim();
    const msg = document.getElementById('contact-msg')?.value.trim();

    let err = false;
    if (!name) {
      const el = document.getElementById('err-contact-name');
      if (el) el.textContent = 'Please enter your name';
      err = true;
    }
    if (!email || !email.includes('@')) {
      const el = document.getElementById('err-contact-email');
      if (el) el.textContent = 'Please enter a valid email';
      err = true;
    }
    if (!msg || msg.length < 5) {
      const el = document.getElementById('err-contact-msg');
      if (el) el.textContent = 'Please enter your message';
      err = true;
    }

    if (err) return;

    if (formWrap && successWrap) {
      formWrap.style.display = 'none';
      successWrap.style.display = 'block';
    }
  });

  resetBtn?.addEventListener('click', () => {
    form.reset();
    if (formWrap && successWrap) {
      successWrap.style.display = 'none';
      formWrap.style.display = 'block';
    }
  });
}
