/**
 * Mobile Drawer Navigation Component
 */

import { COMPANY_INFO, CATEGORIES } from '../data/content.js';

export function renderMobileDrawer() {
  return `
    <div class="mobile-drawer-overlay" id="mobile-drawer-overlay" aria-hidden="true"></div>
    <div class="mobile-drawer" id="mobile-drawer" aria-label="Mobile Navigation" role="dialog">
      <div class="drawer-header">
        <div class="brand-identity">
          <div class="brand-mark">AJC</div>
          <div class="brand-text">
            <span class="brand-name">AJC Jewels</span>
            <span class="brand-subtext">B2B Manufacturing</span>
          </div>
        </div>
        <button type="button" class="drawer-close" id="drawer-close-btn" aria-label="Close menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>

      <nav class="drawer-nav">
        <a href="#/" class="drawer-link drawer-nav-item">Home</a>
        <a href="#/products" class="drawer-link drawer-nav-item">Products & Catalogue</a>
        <a href="#/collections" class="drawer-link drawer-nav-item">Featured Collections</a>
        <a href="#/manufacturing" class="drawer-link drawer-nav-item">Manufacturing Capabilities</a>
        <a href="#/about" class="drawer-link drawer-nav-item">About AJC</a>
        <a href="#/investors" class="drawer-link drawer-nav-item">Investor Relations</a>
        <a href="#/contact" class="drawer-link drawer-nav-item">Contact Us</a>
      </nav>

      <div class="drawer-footer">
        <a href="#/enquiry" class="btn btn-primary" style="width: 100%;">
          Start a Business Enquiry
        </a>
        <div style="font-size: 0.78rem; color: var(--color-text-muted); text-align: center; margin-top: 8px;">
          CIN: ${COMPANY_INFO.cin}
        </div>
      </div>
    </div>
  `;
}
