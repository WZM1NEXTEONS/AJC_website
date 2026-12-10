/**
 * Investors View - AJC Jewel Manufacturers Limited
 * Light Editorial Stakeholder Portal matching the uploaded Figma design.
 * Shares the exact same hero, pill tab navigation, cream feature cards,
 * and statutory document row UI across Overview and all Investors subpages.
 */

import { COMPANY_INFO, INVESTOR_SECTIONS, INVESTOR_DOCUMENTS } from '../data/content.js';
import { openDocumentViewer } from '../components/DocumentModal.js';

export function renderInvestorsView(queryParams = {}) {
  const activeSection = queryParams.section || 'overview';

  return `
    <div class="page-investors-editorial">

      <!-- 01. FULL-BLEED GOLD RINGS HERO -->
      <section class="inv-ed-hero" aria-label="Investor Relations and Disclosures">
        <img
          src="/images/figma_downloaded/img_7224.png"
          alt="AJC Jewel Manufacturers Limited — Investor Relations and Disclosures"
          class="inv-ed-hero-bg"
          loading="eager"
        >
        <div class="inv-ed-hero-scrim" aria-hidden="true"></div>
        <div class="inv-ed-hero-bottom-fade" aria-hidden="true"></div>

        <div class="container inv-ed-hero-container">
          <div class="inv-ed-hero-content">
            <div class="inv-ed-hero-meta">
              <span class="inv-ed-meta-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
                  <path d="M9 22v-4h6v4"></path>
                  <path d="M8 6h.01"></path>
                  <path d="M16 6h.01"></path>
                  <path d="M12 6h.01"></path>
                  <path d="M12 10h.01"></path>
                  <path d="M12 14h.01"></path>
                  <path d="M16 10h.01"></path>
                  <path d="M16 14h.01"></path>
                  <path d="M8 10h.01"></path>
                  <path d="M8 14h.01"></path>
                </svg>
              </span>
              <div class="inv-ed-meta-text">
                <div class="inv-ed-meta-company">${COMPANY_INFO.legalName}</div>
                <div class="inv-ed-meta-cin">Public Company CIN: ${COMPANY_INFO.cin}</div>
              </div>
            </div>

            <h1 class="inv-ed-hero-title">
              Investor Relations &amp;<br>Disclosures
            </h1>
            <p class="inv-ed-hero-desc">
              Official stakeholder portal for AJC Jewel Manufacturers Limited. Access statutory filings, financial statements, shareholding patterns, corporate governance policies, and grievance redressal contacts.
            </p>
          </div>
        </div>
      </section>

      <!-- 02. HORIZONTAL PILL TABS NAVIGATION -->
      <section class="inv-ed-tabs-section" aria-label="Investor Portal Sections">
        <div class="container">
          <div class="inv-ed-tabs-row" role="tablist">
            ${INVESTOR_SECTIONS.map(sec => {
              const isActive = activeSection === sec.id;
              return `
                <a
                  href="#/investors${sec.id === 'overview' ? '' : `?section=${sec.id}`}"
                  class="inv-ed-tab-pill ${isActive ? 'active' : ''}"
                  role="tab"
                  aria-selected="${isActive ? 'true' : 'false'}"
                >
                  ${sec.title}
                </a>
              `;
            }).join('')}
          </div>
        </div>
      </section>

      <!-- 03. ACTIVE SECTION CONTENT -->
      <section class="inv-ed-main-section">
        <div class="container">
          ${renderSectionContent(activeSection)}
        </div>
      </section>

    </div>
  `;
}

function renderSectionContent(section) {
  switch (section) {
    case 'ipo-listing':
      return `
        <div class="inv-ed-subpage">
          <div class="inv-ed-intro-card">
            <div class="inv-ed-eyebrow">
              <span class="inv-ed-dot"></span>
              <span>Capital Markets</span>
            </div>
            <h2 class="inv-ed-heading">
              IPO &amp; Listing <span class="serif-gold-accent">Formalities</span>
            </h2>
            <p class="inv-ed-body">
              Official statutory documentation and regulatory disclosures regarding the company&rsquo;s Initial Public Offering, listing compliance, and statutory issue records.
            </p>
          </div>

          <div class="inv-ed-archive-block">
            <div class="inv-ed-eyebrow">
              <span class="inv-ed-dot"></span>
              <span>Statutory Filings</span>
            </div>
            <h3 class="inv-ed-archive-title">
              Issue &amp; Regulatory <span class="serif-gold-accent">Documents</span>
            </h3>
            ${renderDocumentList(INVESTOR_DOCUMENTS.filter(d => d.category === 'ipo-listing'))}
          </div>

          <div class="inv-ed-note-card">
            <h4 class="inv-ed-note-title">Regulatory Note on Capital History</h4>
            <p class="inv-ed-note-text">
              Statutory issue documents, red herring prospectus, and subsequent listing approvals are maintained as public records in compliance with Indian capital market regulations. For specific queries regarding share transfers, dematerialization, or issue allotments, contact the Company Secretary &amp; Compliance Desk.
            </p>
          </div>
        </div>
      `;

    case 'financials':
      return `
        <div class="inv-ed-subpage">
          <div class="inv-ed-intro-card">
            <div class="inv-ed-eyebrow">
              <span class="inv-ed-dot"></span>
              <span>Statutory Reporting</span>
            </div>
            <h2 class="inv-ed-heading">
              Financial <span class="serif-gold-accent">Information</span>
            </h2>
            <p class="inv-ed-body">
              Comprehensive financial statements, quarterly audited and unaudited financial results, and statutory annual reports published in accordance with applicable accounting standards.
            </p>
          </div>

          <div class="inv-ed-archive-block">
            <div class="inv-ed-eyebrow">
              <span class="inv-ed-dot"></span>
              <span>Utility Archive</span>
            </div>
            <h3 class="inv-ed-archive-title">
              Financial Results &amp; <span class="serif-gold-accent">Annual Reports</span>
            </h3>
            ${renderDocumentList(INVESTOR_DOCUMENTS.filter(d => d.category === 'financials'))}
          </div>

          <div class="inv-ed-cards-grid inv-ed-cards-3">
            <article class="inv-ed-info-card">
              <div class="inv-ed-card-kicker">Reporting Category</div>
              <h4 class="inv-ed-card-title">Annual Reports</h4>
              <p class="inv-ed-card-desc">Complete annual filings including Directors&rsquo; Report, MD&amp;A, and Auditor&rsquo;s statements.</p>
            </article>
            <article class="inv-ed-info-card">
              <div class="inv-ed-card-kicker">Reporting Category</div>
              <h4 class="inv-ed-card-title">Quarterly Statements</h4>
              <p class="inv-ed-card-desc">Unaudited and audited standalone quarterly balance sheets and profit &amp; loss statements.</p>
            </article>
            <article class="inv-ed-info-card">
              <div class="inv-ed-card-kicker">Reporting Category</div>
              <h4 class="inv-ed-card-title">Earnings Commentary</h4>
              <p class="inv-ed-card-desc">Official commentary on operational milestones, capacity utilization, and capital expenditure.</p>
            </article>
          </div>
        </div>
      `;

    case 'shareholding':
      return `
        <div class="inv-ed-subpage">
          <div class="inv-ed-intro-card">
            <div class="inv-ed-eyebrow">
              <span class="inv-ed-dot"></span>
              <span>Ownership Distribution</span>
            </div>
            <h2 class="inv-ed-heading">
              Shareholder <span class="serif-gold-accent">Information</span>
            </h2>
            <p class="inv-ed-body">
              Official shareholding patterns filed pursuant to Regulation 31 of SEBI Listing Regulations, documenting promoter, public, and non-promoter share capital distribution.
            </p>
          </div>

          <div class="inv-ed-archive-block">
            <div class="inv-ed-eyebrow">
              <span class="inv-ed-dot"></span>
              <span>Utility Archive</span>
            </div>
            <h3 class="inv-ed-archive-title">
              Shareholding Pattern <span class="serif-gold-accent">Disclosures</span>
            </h3>
            ${renderDocumentList(INVESTOR_DOCUMENTS.filter(d => d.category === 'shareholding'))}
          </div>

          <div class="inv-ed-note-card">
            <h4 class="inv-ed-note-title">Statutory Clarification</h4>
            <p class="inv-ed-note-text">
              In accordance with confidentiality standards and regulatory guidelines, individual shareholder names are disclosed strictly as prescribed in public regulatory filings. This archive reflects formal quarterly distribution patterns filed with relevant authorities.
            </p>
          </div>
        </div>
      `;

    case 'disclosures':
      return `
        <div class="inv-ed-subpage">
          <div class="inv-ed-intro-card">
            <div class="inv-ed-eyebrow">
              <span class="inv-ed-dot"></span>
              <span>Regulatory Compliance</span>
            </div>
            <h2 class="inv-ed-heading">
              Disclosures &amp; <span class="serif-gold-accent">Filings</span>
            </h2>
            <p class="inv-ed-body">
              Statutory notifications, outcomes of board meetings, press statements, and schedules of material contracts made publicly available for stakeholder review.
            </p>
          </div>

          <div class="inv-ed-archive-block">
            <div class="inv-ed-eyebrow">
              <span class="inv-ed-dot"></span>
              <span>Utility Archive</span>
            </div>
            <h3 class="inv-ed-archive-title">
              Recent Regulatory <span class="serif-gold-accent">Submissions</span>
            </h3>
            ${renderDocumentList(INVESTOR_DOCUMENTS.filter(d => d.category === 'disclosures'))}
          </div>
        </div>
      `;

    case 'governance':
      return `
        <div class="inv-ed-subpage">
          <div class="inv-ed-intro-card">
            <div class="inv-ed-eyebrow">
              <span class="inv-ed-dot"></span>
              <span>Board Oversight</span>
            </div>
            <h2 class="inv-ed-heading">
              Corporate <span class="serif-gold-accent">Governance</span>
            </h2>
            <p class="inv-ed-body">
              Policies, committee charters, and ethical frameworks ensuring high fiduciary standards, board independence, and stakeholder protection.
            </p>
          </div>

          <div class="inv-ed-archive-block">
            <div class="inv-ed-eyebrow">
              <span class="inv-ed-dot"></span>
              <span>Leadership</span>
            </div>
            <h3 class="inv-ed-archive-title">
              Board of <span class="serif-gold-accent">Directors</span>
            </h3>
            <div class="inv-ed-cards-grid inv-ed-cards-2">
              ${COMPANY_INFO.leadership.map(l => `
                <article class="inv-ed-info-card">
                  <div class="inv-ed-card-kicker">${l.role}</div>
                  <h4 class="inv-ed-card-title">${l.name}</h4>
                  <p class="inv-ed-card-desc">${l.summary}</p>
                </article>
              `).join('')}
            </div>
          </div>

          <div class="inv-ed-archive-block">
            <div class="inv-ed-eyebrow">
              <span class="inv-ed-dot"></span>
              <span>Utility Archive</span>
            </div>
            <h3 class="inv-ed-archive-title">
              Corporate Policies &amp; <span class="serif-gold-accent">Codes</span>
            </h3>
            ${renderDocumentList(INVESTOR_DOCUMENTS.filter(d => d.category === 'governance'))}
          </div>
        </div>
      `;

    case 'contact':
      return `
        <div class="inv-ed-subpage">
          <div class="inv-ed-intro-card">
            <div class="inv-ed-eyebrow">
              <span class="inv-ed-dot"></span>
              <span>Stakeholder Redressal</span>
            </div>
            <h2 class="inv-ed-heading">
              Investor Contact &amp; <span class="serif-gold-accent">Grievance Mechanism</span>
            </h2>
            <p class="inv-ed-body">
              In compliance with statutory requirements, this portal provides dedicated points of contact for shareholder queries, share transfer requests, and investor grievance redressal.
            </p>
          </div>

          <div class="inv-ed-cards-grid inv-ed-cards-2">
            <article class="inv-ed-info-card inv-ed-contact-card">
              <div class="inv-ed-card-kicker">Secretarial Desk</div>
              <h3 class="inv-ed-card-title">Company Secretary &amp; Compliance Officer</h3>
              <p class="inv-ed-card-desc">
                For statutory filings, annual general meeting queries, and corporate governance disclosures:
              </p>
              <div class="inv-ed-contact-lines">
                <div><strong>Email:</strong> ${COMPANY_INFO.contacts.complianceEmail}</div>
                <div><strong>Investor Desk:</strong> ${COMPANY_INFO.contacts.investorEmail}</div>
                <div><strong>Phone:</strong> ${COMPANY_INFO.contacts.phone}</div>
              </div>
            </article>

            <article class="inv-ed-info-card inv-ed-contact-card">
              <div class="inv-ed-card-kicker inv-ed-kicker-accent">Investor Grievances</div>
              <h3 class="inv-ed-card-title">Grievance Officer</h3>
              <p class="inv-ed-card-desc">
                Designated cell for prompt resolution of shareholder grievances, non-receipt of statutory notices, or equity queries:
              </p>
              <div class="inv-ed-contact-lines">
                <div><strong>Designated Email:</strong> ${COMPANY_INFO.contacts.grievanceEmail}</div>
                <div><strong>Response SLA:</strong> Within statutory working day guidelines</div>
                <div><strong>Office:</strong> Registered Office, Inkel Greens Educity, Malappuram</div>
              </div>
            </article>
          </div>
        </div>
      `;

    default: // overview
      return `
        <div class="inv-ed-overview">
          <!-- Promoters Message Banner Card -->
          <div class="inv-ed-promoter-card">
            <div class="inv-ed-promoter-quote-mark" aria-hidden="true">&ldquo;</div>
            <div class="inv-ed-promoter-copy">
              <div class="inv-ed-eyebrow">
                <span class="inv-ed-dot"></span>
                <span>Promoters Message</span>
              </div>
              <h2 class="inv-ed-promoter-heading">
                Committed to Long-Term<br>
                <span class="serif-gold-accent">Manufacturing Excellence &amp; Value</span>
              </h2>
              <p class="inv-ed-promoter-text">
                From our retail beginnings in Vengara in 1999 to setting up Vismaya Gold in 2014, and subsequently establishing AJC Jewel Manufacturers Limited at Inkel Industrial Park, our focus has always been steadfast: disciplined craftsmanship, modern industrial capacity, and transparent corporate governance. As a public corporate entity, we remain committed to sustainable growth and upholding the trust of our partners and stakeholders.
              </p>

              <div class="inv-ed-promoter-signatures">
                <div class="inv-ed-signature-item">
                  <div class="inv-ed-signature-name">Mr. Kunhimohamed Perinkadakkad</div>
                  <div class="inv-ed-signature-role">Founder</div>
                </div>
                <div class="inv-ed-signature-item">
                  <div class="inv-ed-signature-name">Mr. Ashraf Peringadakkat</div>
                  <div class="inv-ed-signature-role">Promoter &amp; Director</div>
                </div>
              </div>
            </div>

            <div class="inv-ed-promoter-media">
              <img
                src="/images/figma_downloaded/img_9109.png"
                alt="Mr. Kunhimohamed Perinkadakkad, Founder of AJC Jewel Manufacturers Limited"
                class="inv-ed-promoter-img"
                loading="lazy"
              >
            </div>
          </div>

          <!-- Utility Archive: Latest Statutory Documents -->
          <div class="inv-ed-archive-block">
            <div class="inv-ed-eyebrow">
              <span class="inv-ed-dot"></span>
              <span>Utility Archive</span>
            </div>
            <h2 class="inv-ed-archive-title">
              Latest Statutory <span class="serif-gold-accent">Documents</span>
            </h2>
            ${renderDocumentList(INVESTOR_DOCUMENTS.slice(0, 7))}
          </div>
        </div>
      `;
  }
}

function renderDocumentList(docs) {
  if (!docs || docs.length === 0) {
    return `
      <div class="inv-ed-empty-docs">
        No statutory documents are currently listed in this section.
      </div>
    `;
  }

  return `
    <div class="inv-ed-doc-list">
      ${docs.map(doc => `
        <article class="inv-ed-doc-row">
          <div class="inv-ed-doc-main">
            <span class="inv-ed-doc-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
            </span>
            <div class="inv-ed-doc-text">
              <h4 class="inv-ed-doc-title">${doc.title}</h4>
              <p class="inv-ed-doc-desc">${doc.description || ''}</p>
            </div>
          </div>

          <div class="inv-ed-doc-meta">
            <span class="inv-ed-doc-category">${doc.categoryLabel}</span>
            <span class="inv-ed-doc-date">${doc.date}</span>
          </div>

          <div class="inv-ed-doc-actions">
            <button type="button" class="inv-ed-btn-view doc-view-trigger" data-doc-id="${doc.id}">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
              <span>View</span>
            </button>
            <button type="button" class="inv-ed-btn-download doc-download-trigger" data-doc-id="${doc.id}">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              <span>Download</span>
            </button>
          </div>
        </article>
      `).join('')}
    </div>
  `;
}

export function setupInvestorInteractions() {
  const viewButtons = document.querySelectorAll('.doc-view-trigger');
  const downloadButtons = document.querySelectorAll('.doc-download-trigger');

  viewButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const docId = btn.getAttribute('data-doc-id');
      const doc = INVESTOR_DOCUMENTS.find(d => d.id === docId);
      if (doc) openDocumentViewer(doc);
    });
  });

  downloadButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const docId = btn.getAttribute('data-doc-id');
      const doc = INVESTOR_DOCUMENTS.find(d => d.id === docId);
      if (doc) {
        alert(`Downloading statutory document: "${doc.title}" (${doc.size}). In production, this delivers the certified PDF.`);
      }
    });
  });
}
