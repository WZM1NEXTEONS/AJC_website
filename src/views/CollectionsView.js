/**
 * Collections View - Editorial Campaign Presentation
 * Dark Aesthetic matching UI reference
 */

import { COLLECTIONS, PRODUCTS } from '../data/content.js';
import { renderBreadcrumbs } from '../components/Breadcrumbs.js';

export function renderCollectionsView(queryParams = {}) {
  const activeColId = queryParams.id;
  const activeCol = COLLECTIONS.find(c => c.id === activeColId);

  return `
    <div class="page-collections" style="background-color: var(--color-dark-bg); min-height: 80vh;">
      <!-- Page Hero -->
      <section class="page-hero-dark">
        <div class="container">
          ${renderBreadcrumbs([
            { label: 'Collections', href: '#/collections' },
            ...(activeCol ? [{ label: activeCol.name, href: `#/collections?id=${activeCol.id}` }] : [])
          ])}

          <div style="max-width: 840px; margin-top: 16px;">
            <div class="eyebrow-badge">
              <span class="red-square"></span> Editorial Campaign Showcase
            </div>
            <h1 class="section-title" style="font-size: clamp(2.4rem, 4vw, 3.4rem); margin-bottom: 12px;">
              ${activeCol ? activeCol.name : 'Collections & Design Series'}
            </h1>
            <p class="lead-text">
              ${activeCol
                ? activeCol.description
                : 'Curated design lines developed by AJC’s in-house R&D studio, presenting distinct aesthetic narratives tailored for retail counter differentiation.'}
            </p>
          </div>
        </div>
      </section>

      <!-- Collections Showcase Grid / Detail -->
      <section style="padding: var(--space-4xl) 0 var(--space-5xl);">
        <div class="container">
          ${activeCol ? `
            <!-- Single Collection Detail View -->
            <div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; background-color: var(--color-dark-card); border: 1px solid var(--color-dark-border); border-radius: 14px; overflow: hidden; margin-bottom: 56px;">
                <div style="height: 480px; overflow: hidden; background: #000;">
                  <img src="${activeCol.heroImage}" alt="${activeCol.name}" style="width: 100%; height: 100%; object-fit: cover;">
                </div>
                <div style="padding: 40px;">
                  <span class="mono-tag" style="color: var(--color-gold-bright);">${activeCol.tagline}</span>
                  <h2 style="font-size: 2.2rem; font-weight: 700; color: #FFFFFF; margin: 12px 0 16px;">
                    ${activeCol.name}
                  </h2>
                  <p style="font-size: 1.05rem; color: #9E9E9E; line-height: 1.6; margin-bottom: 28px;">
                    ${activeCol.description}
                  </p>
                  <div style="display: flex; gap: 14px; flex-wrap: wrap;">
                    <a href="#/enquiry?type=wholesale&collection=${encodeURIComponent(activeCol.name)}" class="btn-pill-white">
                      Enquire for Collection &rarr;
                    </a>
                    <a href="#/collections" class="btn-pill-outline-white">
                      View All Collections
                    </a>
                  </div>
                </div>
              </div>

              <!-- Associated Products in this collection -->
              <div>
                <h3 style="font-size: 1.8rem; font-weight: 700; color: #FFFFFF; margin-bottom: 24px;">
                  Designs Featured in this Line
                </h3>
                <div class="products-grid-ref">
                  ${PRODUCTS.slice(0, 3).map(p => `
                    <article class="product-card-ref">
                      <div class="product-card-image-ref">
                        <img src="${p.images[0]}" alt="${p.name}">
                        <span class="badge badge-gold" style="position: absolute; top: 12px; left: 12px;">${p.code}</span>
                      </div>
                      <div class="product-card-body-ref">
                        <span class="mono-tag" style="margin-bottom: 4px;">${p.categoryName}</span>
                        <h4 style="font-size: 1.25rem; font-weight: 700; color: #FFFFFF; margin-bottom: 8px;">${p.name}</h4>
                        <div style="display: flex; align-items: center; justify-content: space-between; border-top: 1px solid var(--color-dark-border-subtle); padding-top: 12px; margin-top: auto;">
                          <a href="#/product/${p.id}" class="btn-text">View &rarr;</a>
                          <a href="#/enquiry?product=${p.code}" class="btn-pill-outline-white btn-sm">Enquire</a>
                        </div>
                      </div>
                    </article>
                  `).join('')}
                </div>
              </div>
            </div>
          ` : `
            <!-- All 5 Approved Collections Grid -->
            <div style="display: flex; flex-direction: column; gap: 56px;">
              ${COLLECTIONS.map((col, idx) => `
                <div style="display: grid; grid-template-columns: ${idx % 2 === 0 ? '1.1fr 0.9fr' : '0.9fr 1.1fr'}; gap: 48px; align-items: center; border-bottom: 1px solid var(--color-dark-border); padding-bottom: 56px;">
                  <div style="${idx % 2 === 1 ? 'order: 2;' : ''} border-radius: 14px; overflow: hidden; border: 1px solid var(--color-dark-border); aspect-ratio: 16 / 10; background: #000;">
                    <img src="${col.heroImage}" alt="${col.name}" style="width: 100%; height: 100%; object-fit: cover;">
                  </div>
                  <div style="${idx % 2 === 1 ? 'order: 1;' : ''}">
                    <span class="mono-tag" style="color: var(--color-gold-bright); margin-bottom: 8px; display: block;">${col.tagline}</span>
                    <h2 style="font-size: clamp(2rem, 3.5vw, 2.6rem); font-weight: 700; color: #FFFFFF; margin-bottom: 16px;">
                      ${col.name}
                    </h2>
                    <p class="lead-text" style="margin-bottom: 24px;">
                      ${col.description}
                    </p>
                    <div style="display: flex; gap: 16px; align-items: center;">
                      <a href="#/collections?id=${col.id}" class="btn-pill-white btn-sm">
                        Explore Collection &rarr;
                      </a>
                      <a href="#/enquiry?type=wholesale&collection=${encodeURIComponent(col.name)}" class="btn-text">
                        Direct B2B Sourcing &rarr;
                      </a>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          `}
        </div>
      </section>
    </div>
  `;
}
