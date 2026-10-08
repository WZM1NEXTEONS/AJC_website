/**
 * Document Modal Component - Investor Document Viewer & Download affordance
 */

import { COMPANY_INFO } from '../data/content.js';

export function renderDocumentModal() {
  return `
    <div class="document-modal-overlay" id="document-modal-overlay" role="dialog" aria-modal="true" aria-label="Investor Document Viewer">
      <div class="document-modal-container">
        <div class="document-modal-header">
          <div>
            <span class="mono-tag" id="doc-modal-category">Financial Results</span>
            <h3 id="doc-modal-title" style="font-size: 1.25rem; margin-top: 4px;">Document Title</h3>
          </div>
          <button type="button" class="drawer-close" id="doc-modal-close" aria-label="Close document">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div class="document-modal-body" id="doc-modal-body">
          <div style="background-color: var(--color-white); border: 1px solid var(--color-border); padding: 36px; border-radius: 4px; box-shadow: inset 0 0 10px rgba(0,0,0,0.02);">
            <div style="display: flex; justify-content: space-between; border-bottom: 2px solid var(--color-walnut); padding-bottom: 16px; margin-bottom: 24px;">
              <div>
                <h4 style="font-family: var(--font-serif); font-size: 1.4rem; color: var(--color-walnut);">${COMPANY_INFO.name}</h4>
                <div style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--color-taupe);">CIN: ${COMPANY_INFO.cin}</div>
              </div>
              <div style="text-align: right; font-family: var(--font-mono); font-size: 0.8rem; color: var(--color-text-muted);" id="doc-modal-meta">
                STATUTORY DISCLOSURE
              </div>
            </div>

            <div style="padding: 20px 0; border-bottom: 1px dashed var(--color-border); margin-bottom: 20px;">
              <h5 style="font-family: var(--font-serif); font-size: 1.2rem; color: var(--color-walnut); margin-bottom: 8px;" id="doc-modal-inner-title">
                Document Overview
              </h5>
              <p style="font-size: 0.95rem; color: var(--color-text-muted); line-height: 1.6;" id="doc-modal-desc">
                Description of the official document.
              </p>
            </div>

            <div style="background-color: var(--color-ivory); border: 1px solid var(--color-border); padding: 16px; border-radius: 4px; font-size: 0.85rem; color: var(--color-text-muted);">
              <strong>Regulatory Notice:</strong> This document represents official stakeholder disclosure filed in accordance with applicable statutory reporting frameworks. For queries, contact the Compliance Officer at ${COMPANY_INFO.contacts.complianceEmail}.
            </div>
          </div>
        </div>

        <div class="document-modal-footer">
          <span style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--color-text-muted);" id="doc-modal-size">PDF · 1.4 MB</span>
          <button type="button" class="btn btn-secondary btn-sm" id="doc-modal-close-action">Close</button>
          <button type="button" class="btn btn-primary btn-sm" id="doc-modal-download-action">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            Download Document
          </button>
        </div>
      </div>
    </div>
  `;
}

export function openDocumentViewer(doc) {
  const overlay = document.getElementById('document-modal-overlay');
  const catEl = document.getElementById('doc-modal-category');
  const titleEl = document.getElementById('doc-modal-title');
  const innerTitleEl = document.getElementById('doc-modal-inner-title');
  const descEl = document.getElementById('doc-modal-desc');
  const metaEl = document.getElementById('doc-modal-meta');
  const sizeEl = document.getElementById('doc-modal-size');
  const downloadBtn = document.getElementById('doc-modal-download-action');

  if (!overlay) return;

  catEl.textContent = doc.categoryLabel || 'Corporate Disclosure';
  titleEl.textContent = doc.title;
  innerTitleEl.textContent = doc.title;
  descEl.textContent = doc.description || 'Statutory filing for investor records and public compliance.';
  metaEl.innerHTML = `DATE: ${doc.date || 'Recent'}<br>TYPE: ${doc.type || 'PDF'}`;
  sizeEl.textContent = `${doc.type || 'PDF'} · ${doc.size || 'Official File'}`;

  downloadBtn.onclick = () => {
    alert(`Downloading "${doc.title}" (${doc.size || 'PDF'}). In production, this delivers the verified PDF artifact.`);
  };

  overlay.classList.add('open');
}

export function setupDocumentModalListeners() {
  const overlay = document.getElementById('document-modal-overlay');
  const closeBtn = document.getElementById('doc-modal-close');
  const closeActionBtn = document.getElementById('doc-modal-close-action');

  function close() {
    overlay?.classList.remove('open');
  }

  closeBtn?.addEventListener('click', close);
  closeActionBtn?.addEventListener('click', close);
  overlay?.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay?.classList.contains('open')) close();
  });
}
