/**
 * Products & Categories View - AJC Jewel Manufacturers Limited
 * Features the approved Collections & Design Series UI design by default,
 * while seamlessly supporting targeted category filtering and technical catalogue views.
 */

import { PRODUCTS, CATEGORIES } from '../data/content.js';
import { renderBreadcrumbs } from '../components/Breadcrumbs.js';
import { renderProductCard, setupProductCardInteractions } from '../components/ProductCard.js';
import { renderCollectionsView, setupCollectionsInteractions } from './CollectionsView.js';

export function renderProductsView(queryParams = {}) {
  const activeCategory = queryParams.category || 'all';
  const searchQuery = (queryParams.q || '').toLowerCase();
  const sortBy = queryParams.sort || 'default';
  const isCatalogueView = queryParams.view === 'catalogue';

  // If viewing all products without search and not explicitly in raw catalogue mode,
  // display the approved Collections & Design Series editorial design
  if (activeCategory === 'all' && !searchQuery && !isCatalogueView) {
    return `
      ${renderCollectionsView(queryParams)}
      
      <!-- Supplementary Technical Catalogue Anchor -->
      <section style="background-color: #FAF8F5; border-top: 1px solid #ECE6DB; padding: 48px 0; text-align: center;">
        <div class="container" style="max-width: 680px;">
          <span style="font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.08em; color: #8C8479; font-weight: 600; display: block; margin-bottom: 8px;">
            B2B Commercial Assortment
          </span>
          <h3 style="font-family: 'Playfair Display', Georgia, serif; font-size: 1.8rem; color: #1E1B18; margin-bottom: 12px;">
            Explore Complete Technical Catalogue
          </h3>
          <p style="color: #6C665E; font-size: 0.95rem; line-height: 1.6; margin-bottom: 24px;">
            Access our comprehensive manufacturing catalogue with complete product codes, karat specifications, and vacuum casting technical data.
          </p>
          <a href="#/products?view=catalogue" class="btn-col-dark-pill">
            View Filterable SKU Catalogue &rarr;
          </a>
        </div>
      </section>
    `;
  }

  // Filter products for category or search or catalogue mode
  let filtered = PRODUCTS.filter(p => {
    const matchesCat = activeCategory === 'all' || p.category === activeCategory;
    const matchesSearch = !searchQuery ||
      p.name.toLowerCase().includes(searchQuery) ||
      p.code.toLowerCase().includes(searchQuery) ||
      p.description.toLowerCase().includes(searchQuery);
    return matchesCat && matchesSearch;
  });

  // Sort products
  if (sortBy === 'name-asc') {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === 'code-asc') {
    filtered.sort((a, b) => a.code.localeCompare(b.code));
  }

  const currentCategoryObj = CATEGORIES.find(c => c.slug === activeCategory);
  const categoryTitle = currentCategoryObj ? currentCategoryObj.name : 'All Products';
  const categoryDesc = currentCategoryObj
    ? currentCategoryObj.description
    : 'Comprehensive B2B gold jewellery catalogue manufactured with precision vacuum casting, in-house CAD modeling, and multi-stage quality control.';

  return `
    <div class="page-products" style="background-color: var(--color-dark-bg); min-height: 80vh;">
      <!-- Page Hero Header -->
      <section class="page-hero-dark">
        <div class="container">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
            ${renderBreadcrumbs([
              { label: 'Products', href: '#/products' },
              ...(activeCategory !== 'all' ? [{ label: categoryTitle, href: `#/products?category=${activeCategory}` }] : [])
            ])}
            <a href="#/collections" class="btn-col-pill-white" style="font-size: 0.78rem; padding: 6px 16px;">
              &larr; Return to Collections &amp; Design Series
            </a>
          </div>

          <div style="max-width: 800px; margin-top: 16px;">
            <div class="eyebrow-badge">
              <span class="red-square"></span> B2B Manufacturing Catalogue
            </div>
            <h1 class="section-title" style="font-size: clamp(2.4rem, 4vw, 3.4rem); margin-bottom: 12px;">
              ${categoryTitle}
            </h1>
            <p class="lead-text">
              ${categoryDesc}
            </p>
          </div>
        </div>
      </section>

      <!-- Products Filter & Catalogue Grid -->
      <section style="padding: var(--space-4xl) 0 var(--space-5xl);">
        <div class="container">
          <!-- Filter Bar -->
          <div style="display: flex; align-items: center; justify-content: space-between; padding-bottom: 24px; border-bottom: 1px solid var(--color-dark-border); margin-bottom: 40px; gap: 16px; flex-wrap: wrap;">
            <!-- Category Pills -->
            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
              <a href="#/products?view=catalogue" class="filter-pill ${activeCategory === 'all' ? 'active' : ''}" style="background-color: ${activeCategory === 'all' ? '#FFFFFF' : 'var(--color-dark-card)'}; color: ${activeCategory === 'all' ? '#111111' : '#CCCCCC'}; border: 1px solid var(--color-dark-border); border-radius: 9999px; padding: 7px 16px; font-size: 0.82rem; font-weight: 600;">
                All Products (${PRODUCTS.length})
              </a>
              ${CATEGORIES.map(cat => `
                <a href="#/products?category=${cat.slug}" class="filter-pill ${activeCategory === cat.slug ? 'active' : ''}" style="background-color: ${activeCategory === cat.slug ? '#FFFFFF' : 'var(--color-dark-card)'}; color: ${activeCategory === cat.slug ? '#111111' : '#CCCCCC'}; border: 1px solid var(--color-dark-border); border-radius: 9999px; padding: 7px 16px; font-size: 0.82rem; font-weight: 600;">
                  ${cat.name}
                </a>
              `).join('')}
            </div>

            <!-- Sort Selector -->
            <div>
              <select id="products-sort-select" class="form-select-dark" style="padding: 8px 14px; font-size: 0.84rem; width: auto; border-radius: 9999px;" aria-label="Sort products">
                <option value="default" ${sortBy === 'default' ? 'selected' : ''}>Sort: Default Catalogue</option>
                <option value="name-asc" ${sortBy === 'name-asc' ? 'selected' : ''}>Sort: Name (A-Z)</option>
                <option value="code-asc" ${sortBy === 'code-asc' ? 'selected' : ''}>Sort: Product Code</option>
              </select>
            </div>
          </div>

          <!-- Product Cards Grid -->
          ${filtered.length > 0 ? `
            <div class="products-grid-ref">
              ${filtered.map(product => renderProductCard(product)).join('')}
            </div>
          ` : `
            <div style="text-align: center; padding: 64px 20px; background-color: var(--color-dark-card); border: 1px dashed var(--color-dark-border); border-radius: 8px;">
              <h3 style="font-size: 1.4rem; color: #FFFFFF; margin-bottom: 8px;">No products found in this category</h3>
              <p style="color: #8E8E8E; margin-bottom: 20px;">Try switching categories or view our full catalogue selection.</p>
              <a href="#/products" class="btn-pill-white btn-sm">View All Products &rarr;</a>
            </div>
          `}
        </div>
      </section>
    </div>
  `;
}

export function setupProductsViewInteractions() {
  const sortSelect = document.getElementById('products-sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      const params = new URLSearchParams(window.location.hash.split('?')[1] || '');
      params.set('sort', e.target.value);
      const basePath = window.location.hash.split('?')[0];
      window.location.hash = `${basePath}?${params.toString()}`;
    });
  }

  // Initialize product card interactions
  setupProductCardInteractions();
  setupCollectionsInteractions();
}
