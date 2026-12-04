/**
 * Main Application Entry Point - AJC Jewel Manufacturers Limited
 * Resilient Client-Side Hash Router, Dynamic Modal Wiring, and View Lifecycle
 */

import { renderHeader } from './components/Header.js';
import { renderFooter } from './components/Footer.js';
import { renderMobileDrawer } from './components/MobileDrawer.js';
import { renderSearchModal, setupSearchInteractions } from './components/SearchModal.js';
import { renderDocumentModal, setupDocumentModalListeners } from './components/DocumentModal.js';

import { renderHomeView, setupHomeInteractions } from './views/HomeView.js';
import { renderProductsView, setupProductsViewInteractions } from './views/ProductsView.js';
import { renderProductDetailView, setupProductDetailInteractions } from './views/ProductDetailView.js';
import { renderCollectionsView, setupCollectionsInteractions } from './views/CollectionsView.js';
import { setupProductCardInteractions } from './components/ProductCard.js';
import { renderManufacturingView } from './views/ManufacturingView.js';
import { renderAboutView } from './views/AboutView.js';
import { renderInvestorsView, setupInvestorInteractions } from './views/InvestorsView.js';
import { renderEnquiryView, setupEnquiryFormInteractions } from './views/EnquiryView.js';
import { renderContactView, setupContactInteractions } from './views/ContactView.js';

import { PRODUCTS } from './data/content.js';

// App State
let currentPath = '';

function parseRoute() {
  const hash = window.location.hash.slice(1) || '/';
  const [path, queryString] = hash.split('?');
  const params = {};

  if (queryString) {
    const urlParams = new URLSearchParams(queryString);
    for (const [key, value] of urlParams.entries()) {
      params[key] = value;
    }
  }

  return { path, params };
}

function updateDocumentTitle(path, params) {
  const baseTitle = "AJC Jewel Manufacturers Limited";
  if (path === '/') {
    document.title = `${baseTitle} | Fine Jewellery Manufacturing & B2B Supply`;
  } else if (path === '/products') {
    const cat = params.category ? ` - ${params.category.toUpperCase()}` : '';
    document.title = `Catalogue${cat} | ${baseTitle}`;
  } else if (path.startsWith('/product/')) {
    const id = path.replace('/product/', '');
    const p = PRODUCTS.find(prod => prod.id === id);
    document.title = p ? `${p.name} (${p.code}) | ${baseTitle}` : `Product Detail | ${baseTitle}`;
  } else if (path === '/collections' || path === '/category' || path === '/categories') {
    document.title = `Collections & Design Series | ${baseTitle}`;
  } else if (path === '/manufacturing') {
    document.title = `Manufacturing Infrastructure & Facilities | ${baseTitle}`;
  } else if (path === '/about') {
    document.title = `About Us & Heritage | ${baseTitle}`;
  } else if (path === '/investors') {
    document.title = `Investor Relations & Disclosures | ${baseTitle}`;
  } else if (path === '/enquiry') {
    document.title = `Start a Business Enquiry | ${baseTitle}`;
  } else if (path === '/contact') {
    document.title = `Contact Office | ${baseTitle}`;
  } else {
    document.title = baseTitle;
  }
}

function render() {
  const { path, params } = parseRoute();
  currentPath = path;

  const app = document.getElementById('app');
  const modalRoot = document.getElementById('modal-root');

  if (!app) return;

  // Render Core Shell (Header, Main Container, Footer)
  app.innerHTML = `
    ${renderHeader(path)}
    <main id="page-content" tabindex="-1"></main>
    ${renderFooter()}
  `;

  // Render Modals Shell
  if (modalRoot) {
    modalRoot.innerHTML = `
      ${renderMobileDrawer()}
      ${renderSearchModal()}
      ${renderDocumentModal()}
    `;
  }

  const pageContent = document.getElementById('page-content');
  if (!pageContent) return;

  // Route Dispatcher
  if (path === '/' || path === '') {
    pageContent.innerHTML = renderHomeView();
    setupHomeInteractions();
  } else if (path === '/products') {
    pageContent.innerHTML = renderProductsView(params);
    setupProductsViewInteractions();
  } else if (path.startsWith('/product/')) {
    const productId = path.replace('/product/', '');
    pageContent.innerHTML = renderProductDetailView(productId);
    setupProductDetailInteractions();
  } else if (path === '/collections' || path === '/category' || path === '/categories') {
    pageContent.innerHTML = renderCollectionsView(params);
    setupCollectionsInteractions();
  } else if (path === '/manufacturing') {
    pageContent.innerHTML = renderManufacturingView(params);
  } else if (path === '/about') {
    pageContent.innerHTML = renderAboutView();
  } else if (path === '/investors') {
    pageContent.innerHTML = renderInvestorsView(params);
    setupInvestorInteractions();
  } else if (path === '/enquiry') {
    pageContent.innerHTML = renderEnquiryView(params);
    setupEnquiryFormInteractions();
  } else if (path === '/contact') {
    pageContent.innerHTML = renderContactView();
    setupContactInteractions();
  } else {
    // 404 Fallback
    pageContent.innerHTML = `
      <section style="padding: 100px 20px; text-align: center;">
        <div class="container container-narrow">
          <span class="mono-tag" style="color: var(--color-crimson);">NOT FOUND</span>
          <h1 class="section-title" style="margin: 16px 0;">Page Not Found</h1>
          <p style="color: var(--color-text-muted); margin-bottom: 24px;">The requested destination could not be located in our catalogue.</p>
          <a href="#/" class="btn btn-primary">Return to Homepage</a>
        </div>
      </section>
    `;
  }

  // Update SEO Document Title
  updateDocumentTitle(path, params);

  // Wire Global Components Interactions
  setupGlobalInteractions();

  // Scroll to top
  window.scrollTo(0, 0);
}

function setupGlobalInteractions() {
  // Mobile drawer controls
  const mobileToggle = document.getElementById('mobile-nav-btn');
  const drawer = document.getElementById('mobile-drawer');
  const overlay = document.getElementById('mobile-drawer-overlay');
  const closeBtn = document.getElementById('drawer-close-btn');

  function openDrawer() {
    drawer?.classList.add('open');
    overlay?.classList.add('open');
    mobileToggle?.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    drawer?.classList.remove('open');
    overlay?.classList.remove('open');
    mobileToggle?.setAttribute('aria-expanded', 'false');
  }

  mobileToggle?.addEventListener('click', openDrawer);
  closeBtn?.addEventListener('click', closeDrawer);
  overlay?.addEventListener('click', closeDrawer);

  document.querySelectorAll('.drawer-nav-item').forEach(item => {
    item.addEventListener('click', closeDrawer);
  });

  // Sticky header transition on scroll
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  }, { passive: true });

  // Setup modal handlers
  setupSearchInteractions();
  setupDocumentModalListeners();

  // Initialize all product cards in current document
  setupProductCardInteractions();
}

// Router Event Listeners
window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', render);

// Initial immediate render
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  render();
}
