/**
 * Shared Product Card Component - AJC Jewel Manufacturers Limited
 * Editorial, image-led B2B product card inspired by the reference design:
 * - Dominant top image with subtle overlay product code badge
 * - Seamlessly integrated dark content panel
 * - Champagne mono category tag
 * - Strong, clear product title
 * - Clean 2-3 line truncated description
 * - Thin subtle divider
 * - Two distinct footer actions: 'View Product →' (gold text link) and 'Enquire' (outlined pill)
 * - Full-card surface navigation to product detail with independent Enquire action
 */

/**
 * Render a single product card HTML string
 * @param {Object} product - Product object from content.js
 * @param {Object} [options] - Optional custom configuration
 * @param {boolean} [options.showDescription=true] - Whether to render description
 * @param {boolean} [options.showBadge=true] - Whether to render product code badge
 * @param {string} [options.extraClass=''] - Additional CSS classes
 * @returns {string} HTML string
 */
export function renderProductCard(product, options = {}) {
  if (!product) return '';

  const {
    showDescription = true,
    showBadge = true,
    extraClass = '',
    variant = 'default',
    badgeText = 'Bestseller'
  } = options;

  const detailUrl = `#/product/${product.id}`;
  const enquiryParams = new URLSearchParams({
    product: product.code || product.id,
    category: product.categoryName || '',
    name: product.name || ''
  });
  const enquiryUrl = `#/enquiry?${enquiryParams.toString()}`;
  const primaryImage = (product.images && product.images[0]) || '/images/hero_featured_ring.jpg';

  if (variant === 'figma-approved') {
    return `
      <article class="product-card-figma ${extraClass}" 
               data-product-id="${product.id}" 
               data-detail-url="${detailUrl}"
               tabindex="0"
               role="article"
               aria-label="${product.name} (${product.code || ''})">
        <div class="product-card-figma-header">
          <span class="product-card-figma-badge">${badgeText}</span>
        </div>

        <a href="${detailUrl}" class="product-card-figma-media" tabindex="-1" aria-hidden="true">
          <img src="${primaryImage}" 
               alt="${product.name} - ${product.categoryName || 'Gold Jewellery'}" 
               loading="lazy" 
               class="product-card-figma-img">
        </a>

        <div class="product-card-figma-content">
          <div class="product-card-figma-meta">
            <span class="product-card-figma-category">${product.categoryName || 'Fine Jewellery'}</span>
            <h3 class="product-card-figma-title">
              <a href="${detailUrl}">${product.name}</a>
            </h3>
            ${showDescription && product.description ? `
              <p class="product-card-figma-desc">${product.description}</p>
            ` : ''}
          </div>

          <div class="product-card-figma-actions">
            <a href="${detailUrl}" class="btn-figma-view" aria-label="View ${product.name} details">
              View Product
            </a>
            <a href="${enquiryUrl}" 
               class="btn-figma-enquire" 
               data-prevent-card-nav="true"
               onclick="event.stopPropagation();"
               aria-label="Enquire about ${product.name}">
              Enquire
            </a>
          </div>
        </div>
      </article>
    `;
  }

  return `
    <article class="product-card-ref ${extraClass}" 
             data-product-id="${product.id}" 
             data-detail-url="${detailUrl}"
             tabindex="0"
             role="article"
             aria-label="${product.name} (${product.code || ''})">
      <!-- Upper: Dominant Product Image with Overlay Badge -->
      <a href="${detailUrl}" class="product-card-image-ref" tabindex="-1" aria-hidden="true">
        <img src="${primaryImage}" 
             alt="${product.name} - ${product.categoryName || 'Gold Jewellery'}" 
             loading="lazy" 
             class="product-card-img">
        ${showBadge && product.code ? `
          <span class="product-card-code-badge" aria-label="Product code ${product.code}">
            ${product.code}
          </span>
        ` : ''}
      </a>

      <!-- Lower: Integrated Dark Content Panel -->
      <div class="product-card-body-ref">
        <span class="product-card-category-tag">
          ${(product.categoryName || product.category || 'FINE JEWELLERY').toUpperCase()}
        </span>
        
        <h3 class="product-card-title">
          <a href="${detailUrl}" class="product-card-title-link">
            ${product.name}
          </a>
        </h3>

        ${showDescription && product.description ? `
          <p class="product-card-desc">
            ${product.description}
          </p>
        ` : ''}

        <!-- Card Action Footer Row -->
        <div class="product-card-footer-row">
          <a href="${detailUrl}" class="product-card-view-btn" aria-label="View ${product.name} details">
            View Product &rarr;
          </a>
          <a href="${enquiryUrl}" 
             class="product-card-enquire-btn" 
             data-prevent-card-nav="true"
             onclick="event.stopPropagation();"
             aria-label="Enquire about ${product.name}">
            Enquire
          </a>
        </div>
      </div>
    </article>
  `;
}

/**
 * Initialize interactions for product cards:
 * - Whole-card click navigation (except when clicking Enquire)
 * - Keyboard navigation (Enter / Space on card)
 * @param {HTMLElement|Document} [container=document]
 */
export function setupProductCardInteractions(container = document) {
  const cards = container.querySelectorAll('.product-card-ref');
  cards.forEach(card => {
    if (card.dataset.navBound === 'true') return;
    card.dataset.navBound = 'true';

    card.addEventListener('click', (e) => {
      // If click target is inside Enquire button or any explicit prevent-nav element
      if (e.target.closest('[data-prevent-card-nav]')) {
        return; // Don't navigate to product detail
      }

      // If clicked on an anchor tag inside the card, standard anchor navigation handles it.
      // If clicked on card background, image, body, description, padding:
      if (!e.target.closest('a')) {
        const detailUrl = card.getAttribute('data-detail-url');
        if (detailUrl) {
          window.location.hash = detailUrl;
        }
      }
    });

    card.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target === card) {
        e.preventDefault();
        const detailUrl = card.getAttribute('data-detail-url');
        if (detailUrl) {
          window.location.hash = detailUrl;
        }
      }
    });
  });
}
