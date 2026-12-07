/**
 * Product Quick-View Dialog Modal - AJC Jewel Manufacturers Limited
 * Replaces the dedicated Product Details route with an instant B2B preview dialog
 * featuring a direct CTA redirecting to the Enquiry page.
 */

import { PRODUCTS } from '../data/content.js';

export function renderProductModal() {
  return `
    <div class="product-modal-overlay" id="product-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="pm-title" aria-hidden="true">
      <div class="product-modal-dialog">
        <button type="button" class="product-modal-close" id="pm-close-btn" aria-label="Close product preview">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div class="product-modal-grid">
          <div class="product-modal-media">
            <img id="pm-image" src="/images/figma_cat_ring.png" alt="Product preview">
          </div>

          <div class="product-modal-body">
            <div class="product-modal-meta-row">
              <span class="product-modal-category" id="pm-category">Rings</span>
              <span class="product-modal-code" id="pm-code">AJC-RN-101</span>
            </div>

            <h2 class="product-modal-title" id="pm-title">Product Title</h2>
            <p class="product-modal-desc" id="pm-desc"></p>

            <div class="product-modal-specs" id="pm-specs"></div>

            <div class="product-modal-actions">
              <a href="#/enquiry" class="btn-pm-enquire" id="pm-enquire-cta">
                Enquire Now &rarr;
              </a>
              <button type="button" class="btn-pm-close" id="pm-cancel-btn">
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Open the product quick-view dialog for a product ID or custom card payload
 * @param {string|Object} productOrId
 */
export function openProductDialog(productOrId) {
  const overlay = document.getElementById('product-modal-overlay');
  if (!overlay) return;

  let product = null;
  let custom = {};

  if (typeof productOrId === 'string') {
    product = PRODUCTS.find(p => p.id === productOrId || p.code === productOrId);
  } else if (productOrId && typeof productOrId === 'object') {
    custom = productOrId;
    product = PRODUCTS.find(p => p.id === custom.id || p.code === custom.code);
  }

  const fallback = PRODUCTS[0];
  const resolved = product || fallback;

  const title = custom.name || resolved.name;
  const category = custom.category || custom.categoryName || resolved.categoryName || 'Fine Jewellery';
  const code = custom.code || resolved.code || resolved.id;
  const image = custom.image || custom.displayImg || (resolved.images && resolved.images[0]) || '/images/figma_cat_ring.png';
  const description = custom.description || resolved.description || '';
  const specs = (resolved.verifiedAttributes || []).slice(0, 3);

  const imgEl = document.getElementById('pm-image');
  const catEl = document.getElementById('pm-category');
  const codeEl = document.getElementById('pm-code');
  const titleEl = document.getElementById('pm-title');
  const descEl = document.getElementById('pm-desc');
  const specsEl = document.getElementById('pm-specs');
  const ctaEl = document.getElementById('pm-enquire-cta');

  if (imgEl) {
    imgEl.src = image;
    imgEl.alt = `${title} - ${category}`;
  }
  if (catEl) catEl.textContent = category;
  if (codeEl) codeEl.textContent = code;
  if (titleEl) titleEl.textContent = title;
  if (descEl) descEl.textContent = description;

  if (specsEl) {
    specsEl.innerHTML = specs.map(attr => `
      <div class="pm-spec-row">
        <span class="pm-spec-label">${attr.label}</span>
        <span class="pm-spec-value">${attr.value}</span>
      </div>
    `).join('');
  }

  if (ctaEl) {
    const params = new URLSearchParams({
      product: code,
      category,
      name: title
    });
    ctaEl.setAttribute('href', `#/enquiry?${params.toString()}`);
  }

  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
}

export function closeProductDialog() {
  const overlay = document.getElementById('product-modal-overlay');
  if (!overlay) return;
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
}

export function setupProductModalListeners() {
  const overlay = document.getElementById('product-modal-overlay');
  const closeBtn = document.getElementById('pm-close-btn');
  const cancelBtn = document.getElementById('pm-cancel-btn');
  const ctaEl = document.getElementById('pm-enquire-cta');

  closeBtn?.addEventListener('click', closeProductDialog);
  cancelBtn?.addEventListener('click', closeProductDialog);
  ctaEl?.addEventListener('click', closeProductDialog);

  overlay?.addEventListener('click', (e) => {
    if (e.target === overlay) closeProductDialog();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay?.classList.contains('open')) {
      closeProductDialog();
    }
  });
}
