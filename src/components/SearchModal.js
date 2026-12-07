/**
 * Search Modal Component - Instant live search across products, manufacturing, and investor filings.
 */

import { PRODUCTS, CATEGORIES, INVESTOR_DOCUMENTS } from '../data/content.js';
import { openProductDialog } from './ProductModal.js';

export function renderSearchModal() {
  return `
    <div class="search-modal-overlay" id="search-modal-overlay" role="dialog" aria-modal="true" aria-label="Search AJC Catalogue & Disclosures">
      <div class="search-modal-container">
        <div class="search-modal-header">
          <div class="search-input-wrapper">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-walnut)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input type="text" id="global-search-input" class="search-input-field" placeholder="Search products, CAD capabilities, annual reports, filings..." autocomplete="off">
          </div>
          <button type="button" class="drawer-close" id="search-close-btn" aria-label="Close search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div class="search-results-list" id="search-results-list">
          <div style="padding: 24px; text-align: center; color: var(--color-text-muted); font-size: 0.9rem;">
            Type at least 2 characters to search across B2B catalogue and investor disclosures.
          </div>
        </div>
      </div>
    </div>
  `;
}

export function setupSearchInteractions() {
  const overlay = document.getElementById('search-modal-overlay');
  const openBtn = document.getElementById('search-open-btn');
  const closeBtn = document.getElementById('search-close-btn');
  const input = document.getElementById('global-search-input');
  const resultsList = document.getElementById('search-results-list');

  if (!overlay || !openBtn) return;

  function openSearch() {
    overlay.classList.add('open');
    setTimeout(() => input?.focus(), 100);
  }

  function closeSearch() {
    overlay.classList.remove('open');
    if (input) input.value = '';
    renderDefaultPrompt();
  }

  function renderDefaultPrompt() {
    if (resultsList) {
      resultsList.innerHTML = `
        <div style="padding: 24px; text-align: center; color: var(--color-text-muted); font-size: 0.9rem;">
          Type at least 2 characters to search across B2B catalogue and investor disclosures.
        </div>
      `;
    }
  }

  openBtn.addEventListener('click', openSearch);
  closeBtn?.addEventListener('click', closeSearch);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeSearch();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) {
      closeSearch();
    }
    // Command/Ctrl + K shortcut
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      openSearch();
    }
  });

  input?.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    if (q.length < 2) {
      renderDefaultPrompt();
      return;
    }

    // Filter products
    const matchedProducts = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.code.toLowerCase().includes(q) ||
      p.categoryName.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );

    // Filter investor docs
    const matchedDocs = INVESTOR_DOCUMENTS.filter(d =>
      d.title.toLowerCase().includes(q) ||
      d.categoryLabel.toLowerCase().includes(q) ||
      d.description.toLowerCase().includes(q)
    );

    let html = '';

    if (matchedProducts.length > 0) {
      html += `<div class="mono-tag" style="margin: 12px 0 8px 12px;">Products (${matchedProducts.length})</div>`;
      matchedProducts.forEach(p => {
        html += `
          <button type="button" class="search-result-item search-product-trigger" data-product-id="${p.id}" style="width: 100%; text-align: left;">
            <div>
              <div style="font-family: var(--font-serif); font-size: 1.05rem; color: var(--color-walnut);">${p.name}</div>
              <div style="font-size: 0.8rem; color: var(--color-text-muted);">${p.categoryName} · Code: ${p.code}</div>
            </div>
            <span class="badge badge-gold">Product</span>
          </button>
        `;
      });
    }

    if (matchedDocs.length > 0) {
      html += `<div class="mono-tag" style="margin: 16px 0 8px 12px;">Investor Disclosures (${matchedDocs.length})</div>`;
      matchedDocs.forEach(d => {
        html += `
          <a href="#/investors?section=${d.category}" class="search-result-item" onclick="document.getElementById('search-modal-overlay').classList.remove('open')">
            <div>
              <div style="font-family: var(--font-serif); font-size: 1.05rem; color: var(--color-walnut);">${d.title}</div>
              <div style="font-size: 0.8rem; color: var(--color-text-muted);">${d.categoryLabel} · ${d.date}</div>
            </div>
            <span class="badge badge-corporate">${d.type}</span>
          </a>
        `;
      });
    }

    if (matchedProducts.length === 0 && matchedDocs.length === 0) {
      html = `
        <div style="padding: 32px; text-align: center; color: var(--color-text-muted);">
          No results found for "${q}". Please search by product category, code, or document topic.
        </div>
      `;
    }

    resultsList.innerHTML = html;

    resultsList.querySelectorAll('.search-product-trigger').forEach(btn => {
      btn.addEventListener('click', () => {
        const pid = btn.getAttribute('data-product-id');
        closeSearch();
        if (pid) openProductDialog(pid);
      });
    });
  });
}
