/**
 * About View - Sleek Dark Aesthetic matching UI reference
 */

import { COMPANY_INFO, MILESTONES } from '../data/content.js';
import { renderBreadcrumbs } from '../components/Breadcrumbs.js';

export function renderAboutView() {
  return `
    <div class="page-about" style="background-color: var(--color-dark-bg); min-height: 80vh;">
      <!-- Page Hero -->
      <section class="page-hero-dark">
        <div class="container">
          ${renderBreadcrumbs([
            { label: 'About AJC', href: '#/about' }
          ])}

          <div style="max-width: 860px; margin-top: 16px;">
            <div class="eyebrow-badge">
              <span class="red-square"></span> Corporate Heritage & Identity
            </div>
            <h1 class="section-title" style="font-size: clamp(2.4rem, 4vw, 3.4rem); margin-bottom: 12px;">
              Who We Are
            </h1>
            <p class="lead-text">
              AJC Jewel Manufacturers Limited is a dedicated gold jewellery manufacturer and wholesale B2B supplier based in Malappuram, Kerala. From our retail foundations to institutional manufacturing scale, we combine artisanal expertise with modern industrial precision.
            </p>
          </div>
        </div>
      </section>

      <!-- Main Editorial Content -->
      <section style="padding: var(--space-4xl) 0 var(--space-5xl);">
        <div class="container">
          <!-- Who We Are Deep Dive -->
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; margin-bottom: 80px;">
            <div>
              <span class="mono-tag" style="color: var(--color-gold-bright);">ENTERPRISE OVERVIEW</span>
              <h2 style="font-size: 2.2rem; font-weight: 700; color: #FFFFFF; margin: 8px 0 16px;">
                Manufacturing Scale Backed by Craftsmanship
              </h2>
              <p style="font-size: 1.05rem; color: #9E9E9E; line-height: 1.65; margin-bottom: 16px;">
                AJC Jewel Manufacturers Limited is structured as a dedicated B2B enterprise supplying retail jewelers, wholesale distributors, and multi-store chains. We do not operate consumer retail storefronts or e-commerce shopping carts; our entire focus is on precision manufacturing, reliable delivery cycles, and metallurgical purity.
              </p>
              <p style="font-size: 0.95rem; color: #8E8E8E; line-height: 1.6; margin-bottom: 24px;">
                Located within Inkel Greens Educity at Inkel Industrial Park, Malappuram, our facility houses CAD modeling studios, automated waxing stations, vacuum casting machines, and hand finishing benches operating under documented quality protocols.
              </p>
              <div style="display: flex; gap: 32px; border-top: 1px solid var(--color-dark-border); padding-top: 20px;">
                <div>
                  <div style="font-size: 2rem; font-weight: 800; color: #FFFFFF;">15,000 sq ft</div>
                  <div class="mono-tag">Modern Facility</div>
                </div>
                <div>
                  <div style="font-size: 2rem; font-weight: 800; color: #FFFFFF;">~100</div>
                  <div class="mono-tag">Skilled Employees</div>
                </div>
                <div>
                  <div style="font-size: 2rem; font-weight: 800; color: #FFFFFF;">1999</div>
                  <div class="mono-tag">Root Heritage</div>
                </div>
              </div>
            </div>

            <div style="border-radius: 14px; overflow: hidden; border: 1px solid var(--color-dark-border); height: 460px; background: #000;">
              <img src="/images/mood_8.png" alt="AJC Heritage craftsmanship and workshop" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
          </div>

          <!-- Our Story (Strictly Verified Timeline) -->
          <div style="margin-bottom: 80px; background-color: var(--color-dark-card); border: 1px solid var(--color-dark-border); padding: 48px; border-radius: 14px;">
            <div style="max-width: 720px; margin-bottom: 40px;">
              <span class="mono-tag" style="color: var(--color-gold-bright);">VERIFIED MILESTONES</span>
              <h2 style="font-size: 2.2rem; font-weight: 700; color: #FFFFFF; margin: 8px 0 12px;">Our Story & Evolution</h2>
              <p style="color: #8E8E8E;">
                Our path reflects measured, organic evolution from retail beginnings in Malappuram to institutional manufacturing scale.
              </p>
            </div>

            <div class="timeline-grid-ref">
              ${MILESTONES.map(m => `
                <div class="milestone-item-ref">
                  <div class="milestone-year-bubble-ref">${m.year}</div>
                  <h3 style="font-size: 1.25rem; font-weight: 700; color: #FFFFFF; margin-bottom: 8px;">${m.title}</h3>
                  <p style="font-size: 0.85rem; color: #8E8E8E; line-height: 1.6;">${m.description}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Leadership (Supplied Names Only) -->
          <div style="margin-bottom: 80px;">
            <div style="max-width: 720px; margin-bottom: 32px;">
              <span class="mono-tag" style="color: var(--color-gold-bright);">BOARD OVERSIGHT</span>
              <h2 style="font-size: 2.2rem; font-weight: 700; color: #FFFFFF; margin: 8px 0 8px;">Leadership</h2>
              <p style="color: #8E8E8E;">
                Steered by the founding promoter family who established the manufacturing enterprise.
              </p>
            </div>

            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px;">
              ${COMPANY_INFO.leadership.map(leader => `
                <div class="ref-bento-card">
                  <span class="mono-tag">${leader.role}</span>
                  <h3 style="font-size: 1.6rem; font-weight: 700; color: #FFFFFF; margin: 12px 0 8px;">
                    ${leader.name}
                  </h3>
                  <p style="font-size: 0.92rem; color: #8E8E8E; line-height: 1.6;">
                    ${leader.summary}
                  </p>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Our Values -->
          <div>
            <div style="max-width: 720px; margin-bottom: 32px;">
              <span class="mono-tag" style="color: var(--color-gold-bright);">CORE PRINCIPLES</span>
              <h2 style="font-size: 2.2rem; font-weight: 700; color: #FFFFFF; margin: 8px 0 8px;">Our Values</h2>
            </div>

            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px;">
              <div class="ref-bento-card" style="min-height: 200px;">
                <span class="mono-tag">VALUE 01</span>
                <h4 style="font-size: 1.2rem; font-weight: 700; color: #FFFFFF; margin: 12px 0 6px;">Manufacturing Precision</h4>
                <p style="font-size: 0.84rem; color: #8E8E8E; line-height: 1.5;">Zero-tolerance dimensional accuracy and calibrated wall thickness across all production batches.</p>
              </div>

              <div class="ref-bento-card" style="min-height: 200px;">
                <span class="mono-tag">VALUE 02</span>
                <h4 style="font-size: 1.2rem; font-weight: 700; color: #FFFFFF; margin: 12px 0 6px;">Artisanal Detailing</h4>
                <p style="font-size: 0.84rem; color: #8E8E8E; line-height: 1.5;">Honoring traditional goldsmithing hand skills at the filing, stone setting, and polishing benches.</p>
              </div>

              <div class="ref-bento-card" style="min-height: 200px;">
                <span class="mono-tag">VALUE 03</span>
                <h4 style="font-size: 1.2rem; font-weight: 700; color: #FFFFFF; margin: 12px 0 6px;">B2B Reliability</h4>
                <p style="font-size: 0.84rem; color: #8E8E8E; line-height: 1.5;">Dependable fulfillment cycles, strict trade confidentiality, and transparent commercial commitments.</p>
              </div>

              <div class="ref-bento-card" style="min-height: 200px;">
                <span class="mono-tag">VALUE 04</span>
                <h4 style="font-size: 1.2rem; font-weight: 700; color: #FFFFFF; margin: 12px 0 6px;">Statutory Integrity</h4>
                <p style="font-size: 0.84rem; color: #8E8E8E; line-height: 1.5;">Rigorous corporate governance, hallmarked alloy compliance, and transparent public reporting.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}
