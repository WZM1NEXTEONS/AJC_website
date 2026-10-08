/**
 * Product Detail View - Sleek Dark Aesthetic matching UI reference
 */

import { PRODUCTS, COMPANY_INFO } from '../data/content.js';
import { renderBreadcrumbs } from '../components/Breadcrumbs.js';

export function renderProductDetailView(productId) {
  const product = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];
  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  return `
    <div class="page-product-detail" style="background-color: var(--color-dark-bg); min-height: 80vh;">
      <!-- Breadcrumb Bar -->
      <section style="background-color: var(--color-dark-surface); padding: 18px 0; border-bottom: 1px solid var(--color-dark-border);">
        <div class="container">
          ${renderBreadcrumbs([
            { label: 'Products', href: '#/products' },
            { label: product.categoryName, href: `#/products?category=${product.category}` },
            { label: product.name, href: `#/product/${product.id}` }
          ])}
        </div>
      </section>

      <!-- Main Product Detail Layout -->
      <section style="padding: var(--space-4xl) 0 var(--space-5xl);">
        <div class="container">
          <div style="display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 48px; align-items: flex-start;">
            <!-- Left Column: Gallery -->
            <div style="display: flex; flex-direction: column; gap: 16px;">
              <div style="aspect-ratio: 1 / 1; background-color: #000; border: 1px solid var(--color-dark-border); border-radius: 14px; overflow: hidden;">
                <img id="product-main-image" src="${product.images[0]}" alt="${product.name} main view" style="width: 100%; height: 100%; object-fit: cover;">
              </div>
              <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px;" role="tablist" aria-label="Product Images">
                ${product.images.map((img, idx) => `
                  <button type="button" class="gallery-thumb ${idx === 0 ? 'active' : ''}" data-index="${idx}" data-src="${img}" aria-label="View photo ${idx + 1}" style="aspect-ratio: 1/1; border: 1.5px solid ${idx === 0 ? 'var(--color-gold-bright)' : 'var(--color-dark-border)'}; border-radius: 8px; overflow: hidden; opacity: ${idx === 0 ? '1' : '0.6'}; background: #000;">
                    <img src="${img}" alt="${product.name} thumbnail ${idx + 1}" style="width: 100%; height: 100%; object-fit: cover;">
                  </button>
                `).join('')}
              </div>

              <!-- Manufacturing Assurance Note -->
              <div style="background-color: var(--color-dark-card); border: 1px solid var(--color-dark-border); padding: 20px; border-radius: 12px; margin-top: 12px;">
                <span class="mono-tag" style="color: var(--color-gold-bright);">B2B MANUFACTURING ASSURANCE</span>
                <p style="font-size: 0.85rem; color: #8E8E8E; margin-top: 6px; line-height: 1.5;">
                  Produced under controlled metallurgical conditions at our 15,000 sq ft facility in Malappuram, Kerala. Every production lot is subject to laser spectrometer karat analysis and dimensional tolerance verification.
                </p>
              </div>
            </div>

            <!-- Right Column: Information & Actions -->
            <div style="display: flex; flex-direction: column; gap: 24px;">
              <div>
                <div style="display: flex; gap: 8px; align-items: center; margin-bottom: 8px;">
                  <span class="mono-tag">${product.categoryName}</span>
                  <span style="color: #666;">·</span>
                  <span class="mono-tag" style="color: var(--color-gold-bright);">CODE: ${product.code}</span>
                </div>
                <h1 style="font-size: clamp(2rem, 3.5vw, 2.8rem); font-weight: 700; color: #FFFFFF; line-height: 1.15; margin-bottom: 16px;">
                  ${product.name}
                </h1>
                <p class="lead-text" style="font-size: 1.05rem; color: #A0A0A0;">
                  ${product.description}
                </p>
              </div>

              <!-- Verified Technical Specifications Table -->
              <div>
                <h2 style="font-size: 1.2rem; font-weight: 700; color: #FFFFFF; margin-bottom: 12px; border-bottom: 1px solid var(--color-dark-border); padding-bottom: 8px;">
                  Verified Manufacturing Specifications
                </h2>
                <table style="width: 100%; border-collapse: collapse; font-size: 0.9rem;">
                  <tbody>
                    <tr style="border-bottom: 1px solid var(--color-dark-border-subtle);">
                      <th style="text-align: left; padding: 10px 0; color: #888888; width: 42%; font-weight: 500;">Product Code</th>
                      <td style="padding: 10px 0; color: #FFFFFF; font-weight: 600;">${product.code}</td>
                    </tr>
                    <tr style="border-bottom: 1px solid var(--color-dark-border-subtle);">
                      <th style="text-align: left; padding: 10px 0; color: #888888; font-weight: 500;">Category</th>
                      <td style="padding: 10px 0; color: #FFFFFF;">${product.categoryName}</td>
                    </tr>
                    ${product.verifiedAttributes.map(attr => `
                      <tr style="border-bottom: 1px solid var(--color-dark-border-subtle);">
                        <th style="text-align: left; padding: 10px 0; color: #888888; font-weight: 500;">${attr.label}</th>
                        <td style="padding: 10px 0; color: #FFFFFF;">${attr.value}</td>
                      </tr>
                    `).join('')}
                    <tr style="border-bottom: 1px solid var(--color-dark-border-subtle);">
                      <th style="text-align: left; padding: 10px 0; color: #888888; font-weight: 500;">Manufacturing Facility</th>
                      <td style="padding: 10px 0; color: #FFFFFF;">${COMPANY_INFO.facilitySize}, Inkel Greens Malappuram</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <!-- B2B Conversion Box -->
              <div style="background-color: var(--color-dark-card); border: 1px solid var(--color-dark-border); padding: 28px; border-radius: 14px; display: flex; flex-direction: column; gap: 14px;">
                <span class="mono-tag" style="color: var(--color-gold-bright);">COMMERCIAL SOURCING</span>
                <h3 style="font-size: 1.3rem; font-weight: 700; color: #FFFFFF;">
                  Wholesale & Contract Manufacturing Enquiry
                </h3>
                <p style="font-size: 0.88rem; color: #8E8E8E; line-height: 1.5;">
                  Submit a trade enquiry for minimum batch quantities, customized gold karats (22K/18K), or retail catalogue booking.
                </p>

                <div style="display: flex; flex-direction: column; gap: 12px; margin-top: 8px;">
                  <a href="#/enquiry?product=${product.code}&category=${encodeURIComponent(product.categoryName)}&name=${encodeURIComponent(product.name)}" class="btn-pill-white" style="width: 100%;">
                    Enquire About This Product &rarr;
                  </a>
                  <div style="display: flex; gap: 12px; align-items: center; justify-content: center; font-size: 0.84rem; color: #8E8E8E; padding-top: 6px;">
                    <span>Direct B2B Desk: <strong style="color: #FFFFFF;">${COMPANY_INFO.contacts.businessEmail}</strong></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Related Products Section -->
          ${relatedProducts.length > 0 ? `
            <div style="margin-top: var(--space-5xl); border-top: 1px solid var(--color-dark-border); padding-top: var(--space-4xl);">
              <div class="section-header-row-ref">
                <div>
                  <span class="eyebrow">Related In ${product.categoryName}</span>
                  <h2 class="section-title" style="font-size: 1.85rem;">Complementary Designs</h2>
                </div>
                <a href="#/products?category=${product.category}" class="btn-text">
                  View Category &rarr;
                </a>
              </div>

              <div class="products-grid-ref">
                ${relatedProducts.map(rel => `
                  <article class="product-card-ref">
                    <div class="product-card-image-ref">
                      <img src="${rel.images[0]}" alt="${rel.name}" loading="lazy">
                      <span class="badge badge-gold" style="position: absolute; top: 12px; left: 12px;">
                        ${rel.code}
                      </span>
                    </div>
                    <div class="product-card-body-ref">
                      <span class="mono-tag" style="margin-bottom: 4px;">${rel.categoryName}</span>
                      <h3 style="font-size: 1.2rem; font-weight: 700; color: #FFFFFF; margin-bottom: 6px;">${rel.name}</h3>
                      <div style="display: flex; align-items: center; justify-content: space-between; border-top: 1px solid var(--color-dark-border-subtle); padding-top: 12px; margin-top: auto;">
                        <a href="#/product/${rel.id}" class="btn-text">View &rarr;</a>
                        <a href="#/enquiry?product=${rel.code}&category=${encodeURIComponent(rel.categoryName)}&name=${encodeURIComponent(rel.name)}" class="btn-pill-outline-white btn-sm">
                          Enquire
                        </a>
                      </div>
                    </div>
                  </article>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      </section>
    </div>
  `;
}

export function setupProductDetailInteractions() {
  const thumbs = document.querySelectorAll('.gallery-thumb');
  const mainImage = document.getElementById('product-main-image');

  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => {
        t.style.opacity = '0.6';
        t.style.borderColor = 'var(--color-dark-border)';
      });
      thumb.style.opacity = '1';
      thumb.style.borderColor = 'var(--color-gold-bright)';
      const src = thumb.getAttribute('data-src');
      if (mainImage && src) {
        mainImage.src = src;
      }
    });
  });
}
