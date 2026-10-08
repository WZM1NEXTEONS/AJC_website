/**
 * Investors View - Public Corporate Entity Stakeholder Portal
 * Dark Aesthetic matching UI reference
 */

import { COMPANY_INFO, INVESTOR_SECTIONS, INVESTOR_DOCUMENTS } from '../data/content.js';
import { renderBreadcrumbs } from '../components/Breadcrumbs.js';
import { openDocumentViewer } from '../components/DocumentModal.js';

export function renderInvestorsView(queryParams = {}) {
  const activeSection = queryParams.section || 'overview';

  return `
    <div class="page-investors" style="background-color: var(--color-dark-bg); min-height: 80vh;">
      <!-- Investor Portal Header -->
      <section class="page-hero-dark">
        <div class="container">
          ${renderBreadcrumbs([
            { label: 'Corporate & Investors', href: '#/investors' },
            ...(activeSection !== 'overview' ? [{ label: getSectionTitle(activeSection), href: `#/investors?section=${activeSection}` }] : [])
          ])}

          <div style="max-width: 860px; margin-top: 16px;">
            <div style="display: flex; gap: 12px; align-items: center; margin-bottom: 8px;">
              <span class="badge badge-gold">${COMPANY_INFO.status}</span>
              <span class="mono-tag" style="color: #8E8E8E;">CIN: ${COMPANY_INFO.cin}</span>
            </div>
            <h1 class="section-title" style="font-size: clamp(2.4rem, 4vw, 3.4rem); margin-bottom: 12px;">
              Investor Relations & Disclosures
            </h1>
            <p class="lead-text">
              Official stakeholder portal for AJC Jewel Manufacturers Limited. Access statutory filings, financial statements, shareholding patterns, corporate governance policies, and grievance redressal contacts.
            </p>
          </div>

          <!-- Section Navigation Pills -->
          <div style="display: flex; gap: 8px; margin-top: 32px; overflow-x: auto; padding-bottom: 8px;" role="tablist">
            ${INVESTOR_SECTIONS.map(sec => `
              <a href="#/investors?section=${sec.id}" class="btn-pill-dark btn-sm" style="background-color: ${activeSection === sec.id ? '#FFFFFF' : 'var(--color-dark-card)'}; color: ${activeSection === sec.id ? '#111111' : '#CCCCCC'}; border: 1px solid var(--color-dark-border);">
                ${sec.title}
              </a>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Main Section Content -->
      <section style="padding: var(--space-4xl) 0 var(--space-5xl);">
        <div class="container">
          ${renderSectionContent(activeSection)}
        </div>
      </section>
    </div>
  `;
}

function getSectionTitle(secId) {
  const s = INVESTOR_SECTIONS.find(item => item.id === secId);
  return s ? s.title : 'Overview';
}

function renderSectionContent(section) {
  switch (section) {
    case 'ipo-listing':
      return `
        <div>
          <div style="max-width: 800px; margin-bottom: 32px;">
            <span class="mono-tag" style="color: var(--color-gold-bright);">CAPITAL MARKETS</span>
            <h2 style="font-size: 2.2rem; font-weight: 700; color: #FFFFFF; margin: 8px 0 16px;">IPO & Listing Formalities</h2>
            <p class="lead-text">
              Official statutory documentation and regulatory disclosures regarding the company's Initial Public Offering, listing compliance, and statutory issue records.
            </p>
          </div>

          <div style="margin-bottom: 48px;">
            <h3 style="font-size: 1.4rem; font-weight: 700; color: #FFFFFF; margin-bottom: 16px;">
              Issue & Regulatory Documents
            </h3>
            ${renderDocumentTable(INVESTOR_DOCUMENTS.filter(d => d.category === 'ipo-listing'))}
          </div>

          <div style="background-color: var(--color-dark-card); border: 1px solid var(--color-dark-border); padding: 24px; border-radius: 12px;">
            <h4 style="font-size: 1.15rem; font-weight: 700; color: #FFFFFF; margin-bottom: 8px;">
              Regulatory Note on Capital History
            </h4>
            <p style="font-size: 0.88rem; color: #8E8E8E; line-height: 1.6;">
              Statutory issue documents, red herring prospectus, and subsequent listing approvals are maintained as public records in compliance with Indian capital market regulations. For specific queries regarding share transfers, dematerialization, or issue allotments, contact the Company Secretary & Compliance Desk.
            </p>
          </div>
        </div>
      `;

    case 'financials':
      return `
        <div>
          <div style="max-width: 800px; margin-bottom: 32px;">
            <span class="mono-tag" style="color: var(--color-gold-bright);">STATUTORY REPORTING</span>
            <h2 style="font-size: 2.2rem; font-weight: 700; color: #FFFFFF; margin: 8px 0 16px;">Financial Information</h2>
            <p class="lead-text">
              Comprehensive financial statements, quarterly audited/unaudited financial results, and statutory annual reports published in accordance with applicable accounting standards.
            </p>
          </div>

          <div style="margin-bottom: 48px;">
            <h3 style="font-size: 1.4rem; font-weight: 700; color: #FFFFFF; margin-bottom: 16px;">
              Financial Results & Annual Reports Archive
            </h3>
            ${renderDocumentTable(INVESTOR_DOCUMENTS.filter(d => d.category === 'financials'))}
          </div>

          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px;">
            <div class="ref-bento-card">
              <span class="mono-tag">REPORTING CATEGORY</span>
              <h4 style="font-size: 1.25rem; font-weight: 700; color: #FFFFFF; margin: 8px 0;">Annual Reports</h4>
              <p style="font-size: 0.85rem; color: #8E8E8E; line-height: 1.5;">Complete annual filings including Directors' Report, MD&A, and Auditor's statements.</p>
            </div>
            <div class="ref-bento-card">
              <span class="mono-tag">REPORTING CATEGORY</span>
              <h4 style="font-size: 1.25rem; font-weight: 700; color: #FFFFFF; margin: 8px 0;">Quarterly Statements</h4>
              <p style="font-size: 0.85rem; color: #8E8E8E; line-height: 1.5;">Unaudited and audited standalone quarterly balance sheets and P&L statements.</p>
            </div>
            <div class="ref-bento-card">
              <span class="mono-tag">REPORTING CATEGORY</span>
              <h4 style="font-size: 1.25rem; font-weight: 700; color: #FFFFFF; margin: 8px 0;">Earnings Commentary</h4>
              <p style="font-size: 0.85rem; color: #8E8E8E; line-height: 1.5;">Official commentary on operational milestones and capital expenditure.</p>
            </div>
          </div>
        </div>
      `;

    case 'shareholding':
      return `
        <div>
          <div style="max-width: 800px; margin-bottom: 32px;">
            <span class="mono-tag" style="color: var(--color-gold-bright);">OWNERSHIP DISTRIBUTION</span>
            <h2 style="font-size: 2.2rem; font-weight: 700; color: #FFFFFF; margin: 8px 0 16px;">Shareholder Information</h2>
            <p class="lead-text">
              Official shareholding patterns filed pursuant to Regulation 31 of SEBI Listing Regulations, documenting promoter, public, and non-promoter share capital distribution.
            </p>
          </div>

          <div style="margin-bottom: 48px;">
            <h3 style="font-size: 1.4rem; font-weight: 700; color: #FFFFFF; margin-bottom: 16px;">
              Shareholding Pattern Disclosures
            </h3>
            ${renderDocumentTable(INVESTOR_DOCUMENTS.filter(d => d.category === 'shareholding'))}
          </div>

          <div style="background-color: var(--color-dark-card); border: 1px solid var(--color-dark-border); padding: 24px; border-radius: 12px;">
            <h4 style="font-size: 1.15rem; font-weight: 700; color: #FFFFFF; margin-bottom: 8px;">
              Statutory Clarification
            </h4>
            <p style="font-size: 0.88rem; color: #8E8E8E; line-height: 1.6;">
              In accordance with confidentiality standards and regulatory guidelines, individual shareholder names are disclosed strictly as prescribed in public regulatory filings. This archive reflects formal quarterly distribution patterns filed with relevant authorities.
            </p>
          </div>
        </div>
      `;

    case 'disclosures':
      return `
        <div>
          <div style="max-width: 800px; margin-bottom: 32px;">
            <span class="mono-tag" style="color: var(--color-gold-bright);">REGULATORY COMPLIANCE</span>
            <h2 style="font-size: 2.2rem; font-weight: 700; color: #FFFFFF; margin: 8px 0 16px;">Disclosures & Filings</h2>
            <p class="lead-text">
              Statutory notifications, outcome of board meetings, press statements, and schedules of material contracts made publicly available for stakeholder review.
            </p>
          </div>

          <div style="margin-bottom: 48px;">
            <h3 style="font-size: 1.4rem; font-weight: 700; color: #FFFFFF; margin-bottom: 16px;">
              Recent Regulatory Submissions & Material Files
            </h3>
            ${renderDocumentTable(INVESTOR_DOCUMENTS.filter(d => d.category === 'disclosures'))}
          </div>
        </div>
      `;

    case 'governance':
      return `
        <div>
          <div style="max-width: 800px; margin-bottom: 32px;">
            <span class="mono-tag" style="color: var(--color-gold-bright);">BOARD OVERSIGHT</span>
            <h2 style="font-size: 2.2rem; font-weight: 700; color: #FFFFFF; margin: 8px 0 16px;">Corporate Governance</h2>
            <p class="lead-text">
              Policies, committee charters, and ethical frameworks ensuring high fiduciary standards and stakeholder protection.
            </p>
          </div>

          <!-- Board of Directors Summary using verified names -->
          <div style="margin-bottom: 48px;">
            <h3 style="font-size: 1.4rem; font-weight: 700; color: #FFFFFF; margin-bottom: 16px;">
              Board of Directors
            </h3>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px;">
              ${COMPANY_INFO.leadership.map(l => `
                <div class="ref-bento-card">
                  <span class="mono-tag">${l.role}</span>
                  <h4 style="font-size: 1.4rem; font-weight: 700; color: #FFFFFF; margin: 8px 0 8px;">${l.name}</h4>
                  <p style="font-size: 0.88rem; color: #8E8E8E; line-height: 1.5;">${l.summary}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Statutory Policies -->
          <div style="margin-bottom: 48px;">
            <h3 style="font-size: 1.4rem; font-weight: 700; color: #FFFFFF; margin-bottom: 16px;">
              Corporate Policies & Codes
            </h3>
            ${renderDocumentTable(INVESTOR_DOCUMENTS.filter(d => d.category === 'governance'))}
          </div>
        </div>
      `;

    case 'contact':
      return `
        <div style="max-width: 900px; margin: 0 auto;">
          <span class="mono-tag" style="color: var(--color-gold-bright);">STAKEHOLDER REDRESSAL</span>
          <h2 style="font-size: 2.2rem; font-weight: 700; color: #FFFFFF; margin: 8px 0 16px;">Investor Contact & Grievance Mechanism</h2>
          <p class="lead-text" style="margin-bottom: 36px;">
            In compliance with statutory requirements, this portal provides dedicated points of contact for shareholder queries, share transfer requests, and investor grievance redressal.
          </p>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 32px; margin-bottom: 40px;">
            <!-- Secretarial Contact -->
            <div class="ref-bento-card">
              <span class="mono-tag">SECRETARIAL DESK</span>
              <h3 style="font-size: 1.35rem; font-weight: 700; color: #FFFFFF; margin: 8px 0 12px;">Company Secretary & Compliance Officer</h3>
              <p style="font-size: 0.88rem; color: #8E8E8E; line-height: 1.6; margin-bottom: 16px;">
                For statutory filings, annual general meeting queries, and corporate governance disclosures:
              </p>
              <div style="font-size: 0.92rem; color: #FFFFFF; display: flex; flex-direction: column; gap: 6px;">
                <div><strong>Email:</strong> ${COMPANY_INFO.contacts.complianceEmail}</div>
                <div><strong>Desk:</strong> ${COMPANY_INFO.contacts.investorEmail}</div>
                <div><strong>Phone:</strong> ${COMPANY_INFO.contacts.phone}</div>
              </div>
            </div>

            <!-- Grievance Redressal -->
            <div class="ref-bento-card">
              <span class="mono-tag" style="color: var(--color-accent-red);">INVESTOR GRIEVANCES</span>
              <h3 style="font-size: 1.35rem; font-weight: 700; color: #FFFFFF; margin: 8px 0 12px;">Grievance Officer</h3>
              <p style="font-size: 0.88rem; color: #8E8E8E; line-height: 1.6; margin-bottom: 16px;">
                Designated cell for prompt resolution of shareholder grievances, non-receipt of statutory notices, or equity queries:
              </p>
              <div style="font-size: 0.92rem; color: #FFFFFF; display: flex; flex-direction: column; gap: 6px;">
                <div><strong>Designated Email:</strong> ${COMPANY_INFO.contacts.grievanceEmail}</div>
                <div><strong>Response SLA:</strong> Within statutory working day guidelines</div>
                <div><strong>Address:</strong> Registered Office, Malappuram</div>
              </div>
            </div>
          </div>
        </div>
      `;

    default: // overview
      return `
        <div>
          <!-- Promoters Message (Unique per spec) -->
          <div style="background-color: var(--color-dark-card); border: 1px solid var(--color-dark-border); padding: 40px; border-radius: 14px; margin-bottom: 56px;">
            <div style="max-width: 820px;">
              <span class="mono-tag" style="color: var(--color-gold-bright);">PROMOTERS MESSAGE</span>
              <h2 style="font-size: 2rem; font-weight: 700; color: #FFFFFF; margin: 8px 0 16px;">
                Committed to Long-Term Manufacturing Excellence & Value
              </h2>
              <blockquote style="font-size: 1.05rem; color: #BBBBBB; line-height: 1.7; font-style: italic; margin-bottom: 24px; border-left: 3px solid var(--color-gold-bright); padding-left: 20px;">
                "From our retail beginnings in Vengara in 1999 to setting up Vismaya Gold in 2014, and subsequently establishing AJC Jewel Manufacturers Limited at Inkel Industrial Park, our focus has always been steadfast: disciplined craftsmanship, modern industrial capacity, and transparent corporate governance. As a public corporate entity, we remain committed to sustainable growth and upholding the trust of our partners and stakeholders."
              </blockquote>
              <div style="display: flex; gap: 32px; border-top: 1px solid var(--color-dark-border-subtle); padding-top: 16px;">
                <div>
                  <div style="font-weight: 700; color: #FFFFFF;">Mr. Kunhimohamed Perinkadakkad</div>
                  <div class="mono-tag">Founder</div>
                </div>
                <div>
                  <div style="font-weight: 700; color: #FFFFFF;">Mr. Ashraf Peringadakkat</div>
                  <div class="mono-tag">Promoter & Director</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Latest Documents Utility Section -->
          <div style="margin-bottom: 56px;">
            <div class="section-header-row-ref">
              <div>
                <span class="eyebrow">Utility Archive</span>
                <h3 class="section-title" style="font-size: 1.85rem;">Latest Statutory Documents</h3>
              </div>
              <span style="font-size: 0.85rem; color: #8E8E8E;">View or download certified files</span>
            </div>

            ${renderDocumentTable(INVESTOR_DOCUMENTS.slice(0, 5))}
          </div>

          <!-- Quick Navigation into other sections -->
          <div>
            <h3 style="font-size: 1.45rem; font-weight: 700; color: #FFFFFF; margin-bottom: 20px;">
              Explore Statutory Portals
            </h3>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;">
              ${INVESTOR_SECTIONS.filter(s => s.id !== 'overview').map(sec => `
                <a href="#/investors?section=${sec.id}" class="ref-bento-card" style="text-decoration: none;">
                  <span class="mono-tag">${sec.title}</span>
                  <h4 style="font-size: 1.25rem; font-weight: 700; color: #FFFFFF; margin: 8px 0 6px;">${sec.subtitle}</h4>
                  <span class="btn-text" style="font-size: 0.8rem; margin-top: auto;">Access Section &rarr;</span>
                </a>
              `).join('')}
            </div>
          </div>
        </div>
      `;
  }
}

function renderDocumentTable(docs) {
  if (docs.length === 0) {
    return `<div style="padding: 32px; text-align: center; color: #8E8E8E;">No documents listed in this section.</div>`;
  }

  return `
    <div style="overflow-x: auto;">
      <table class="document-table-dark">
        <thead>
          <tr>
            <th style="width: 50%;">Document Title</th>
            <th>Category</th>
            <th>Filing Date</th>
            <th>Format</th>
            <th style="text-align: right;">Action</th>
          </tr>
        </thead>
        <tbody>
          ${docs.map(doc => `
            <tr>
              <td>
                <div style="font-weight: 600; color: #FFFFFF;">${doc.title}</div>
                <div style="font-size: 0.8rem; color: #8E8E8E; margin-top: 4px;">${doc.description || ''}</div>
              </td>
              <td><span class="badge badge-corporate">${doc.categoryLabel}</span></td>
              <td><span style="font-family: var(--font-mono); font-size: 0.82rem; color: #AAAAAA;">${doc.date}</span></td>
              <td><span class="mono-tag">${doc.type} (${doc.size})</span></td>
              <td style="text-align: right;">
                <div style="display: inline-flex; gap: 8px;">
                  <button type="button" class="btn-pill-outline-white btn-sm doc-view-trigger" data-doc-id="${doc.id}">
                    View
                  </button>
                  <button type="button" class="btn-pill-white btn-sm doc-download-trigger" data-doc-id="${doc.id}">
                    Download
                  </button>
                </div>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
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
