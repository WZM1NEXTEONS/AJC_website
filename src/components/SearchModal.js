/**
 * Search Dialogue Component
 * Opens a clean popover dialogue anchored directly below the header search button.
 * Supports instant live search across products, collections, and investor disclosures.
 */

import { PRODUCTS, INVESTOR_DOCUMENTS } from '../data/content.js';
import { openProductDialog } from './ProductModal.js';

let keydownHandler = null;
let resizeHandler = null;

const QUICK_SUGGESTIONS = ['Rings', 'Pendants', 'Bracelets', 'Annual Report'];

export function renderSearchModal() {
  return `
    <div class="search-modal-overlay" id="search-modal-overlay" aria-hidden="true">
      <div class="search-modal-container" id="search-modal-container" role="dialog" aria-modal="true" aria-label="Search AJC Catalogue and Disclosures">
        <div class="search-modal-header">
          <div class="search-input-wrapper">
            <svg class="search-input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              type="text"
              id="global-search-input"
              class="search-input-field"
              placeholder="Search jewellery, codes, or investor filings..."
              autocomplete="off"
              spellcheck="false"
            >
            <button type="button" class="search-clear-btn" id="search-clear-btn" aria-label="Clear search" hidden>
              Clear
            </button>
          </div>
          <button type="button" class="search-close-btn" id="search-close-btn" aria-label="Close search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div class="search-results-list" id="search-results-list"></div>
      </div>
    </div>
  `;
}

export function setupSearchInteractions() {
  const overlay = document.getElementById('search-modal-overlay');
  const container = document.getElementById('search-modal-container');
  const openBtn = document.getElementById('search-open-btn');
  const closeBtn = document.getElementById('search-close-btn');
  const clearBtn = document.getElementById('search-clear-btn');
  const input = document.getElementById('global-search-input');
  const resultsList = document.getElementById('search-results-list');

  if (!overlay || !container || !openBtn) return;

  function positionBelowHeader() {
    const headerPill = document.querySelector('.header-floating-pill');
    const triggerRect = openBtn.getBoundingClientRect();
    const anchorBottom = headerPill
      ? headerPill.getBoundingClientRect().bottom
      : triggerRect.bottom;

    const topOffset = Math.max(68, Math.round(anchorBottom + 12));
    container.style.top = `${topOffset}px`;

    const viewportW = window.innerWidth;
    if (viewportW > 768) {
      const dialogWidth = Math.min(540, viewportW - 32);
      // Anchor right edge near the search button (with gentle right alignment to the header pill)
      const pillRight = headerPill
        ? headerPill.getBoundingClientRect().right
        : triggerRect.right;
      let leftPos = Math.round(pillRight - dialogWidth);
      leftPos = Math.max(16, Math.min(leftPos, viewportW - dialogWidth - 16));
      container.style.left = `${leftPos}px`;
      container.style.right = 'auto';
      container.style.width = `${dialogWidth}px`;
    } else {
      container.style.left = '16px';
      container.style.right = '16px';
      container.style.width = 'auto';
    }
  }

  function renderDefaultPrompt() {
    if (!resultsList) return;
    resultsList.innerHTML = `
      <div class="search-empty-state">
        <div class="search-empty-label">Popular searches</div>
        <div class="search-quick-chips">
          ${QUICK_SUGGESTIONS.map(
            (term) => `<button type="button" class="search-quick-chip" data-term="${term}">${term}</button>`
          ).join('')}
        </div>
      </div>
    `;

    resultsList.querySelectorAll('.search-quick-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const term = chip.getAttribute('data-term') || '';
        if (input) {
          input.value = term;
          input.focus();
          runSearch(term);
        }
      });
    });
  }

  function openSearch() {
    positionBelowHeader();
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    openBtn.setAttribute('aria-expanded', 'true');
    if (input && input.value.trim().length >= 2) {
      runSearch(input.value);
    } else {
      renderDefaultPrompt();
    }
    setTimeout(() => input?.focus(), 60);
  }

  function closeSearch() {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    openBtn.setAttribute('aria-expanded', 'false');
    if (input) input.value = '';
    if (clearBtn) clearBtn.hidden = true;
    renderDefaultPrompt();
  }

  function toggleSearch(e) {
    e.stopPropagation();
    if (overlay.classList.contains('open')) {
      closeSearch();
    } else {
      openSearch();
    }
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function runSearch(rawValue) {
    const q = rawValue.trim().toLowerCase();
    if (clearBtn) clearBtn.hidden = rawValue.length === 0;

    if (q.length < 2) {
      renderDefaultPrompt();
      return;
    }

    const matchedProducts = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );

    const matchedDocs = INVESTOR_DOCUMENTS.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.categoryLabel.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q)
    );

    let html = '';

    if (matchedProducts.length > 0) {
      html += `<div class="search-section-label">Jewellery (${matchedProducts.length})</div>`;
      matchedProducts.forEach((p) => {
        html += `
          <button type="button" class="search-result-item search-product-trigger" data-product-id="${p.id}">
            <div class="search-result-main">
              <div class="search-result-title">${p.name}</div>
              <div class="search-result-meta">${p.categoryName} &middot; ${p.code}</div>
            </div>
            <span class="search-result-badge">Product</span>
          </button>
        `;
      });
    }

    if (matchedDocs.length > 0) {
      html += `<div class="search-section-label">Investor Disclosures (${matchedDocs.length})</div>`;
      matchedDocs.forEach((d) => {
        html += `
          <a href="#/investors?section=${d.category}" class="search-result-item search-doc-link">
            <div class="search-result-main">
              <div class="search-result-title">${d.title}</div>
              <div class="search-result-meta">${d.categoryLabel} &middot; ${d.date}</div>
            </div>
            <span class="search-result-badge search-result-badge-doc">${d.type}</span>
          </a>
        `;
      });
    }

    if (matchedProducts.length === 0 && matchedDocs.length === 0) {
      html = `
        <div class="search-no-results">
          No results found for &ldquo;${escapeHtml(rawValue.trim())}&rdquo;. Try searching by category, product code, or filing topic.
        </div>
      `;
    }

    if (resultsList) {
      resultsList.innerHTML = html;

      resultsList.querySelectorAll('.search-product-trigger').forEach((btn) => {
        btn.addEventListener('click', () => {
          const pid = btn.getAttribute('data-product-id');
          closeSearch();
          if (pid) openProductDialog(pid);
        });
      });

      resultsList.querySelectorAll('.search-doc-link').forEach((link) => {
        link.addEventListener('click', () => {
          closeSearch();
        });
      });
    }
  }

  renderDefaultPrompt();

  openBtn.addEventListener('click', toggleSearch);
  closeBtn?.addEventListener('click', closeSearch);
  clearBtn?.addEventListener('click', () => {
    if (input) {
      input.value = '';
      input.focus();
      runSearch('');
    }
  });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeSearch();
  });

  input?.addEventListener('input', (e) => {
    runSearch(e.target.value);
  });

  if (keydownHandler) document.removeEventListener('keydown', keydownHandler);
  keydownHandler = (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) {
      closeSearch();
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    }
  };
  document.addEventListener('keydown', keydownHandler);

  if (resizeHandler) window.removeEventListener('resize', resizeHandler);
  resizeHandler = () => {
    if (overlay.classList.contains('open')) {
      positionBelowHeader();
    }
  };
  window.addEventListener('resize', resizeHandler);
}
