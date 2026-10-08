/**
 * Manufacturing View - Technical Infrastructure with Sleek Dark Theme
 */

import { MANUFACTURING_STEPS, COMPANY_INFO } from '../data/content.js';
import { renderBreadcrumbs } from '../components/Breadcrumbs.js';

export function renderManufacturingView(queryParams = {}) {
  const activeTab = queryParams.tab || 'overview';

  return `
    <div class="page-manufacturing" style="background-color: var(--color-dark-bg); min-height: 80vh;">
      <!-- Page Hero -->
      <section class="page-hero-dark">
        <div class="container">
          ${renderBreadcrumbs([
            { label: 'Manufacturing', href: '#/manufacturing' },
            ...(activeTab !== 'overview' ? [{ label: getTabLabel(activeTab), href: `#/manufacturing?tab=${activeTab}` }] : [])
          ])}

          <div style="max-width: 860px; margin-top: 16px;">
            <div class="eyebrow-badge">
              <span class="red-square"></span> Production Infrastructure & Trust
            </div>
            <h1 class="section-title" style="font-size: clamp(2.4rem, 4vw, 3.4rem); margin-bottom: 12px;">
              Manufacturing Precision
            </h1>
            <p class="lead-text">
              AJC Jewel Manufacturers Limited operates an integrated ${COMPANY_INFO.facilitySize} in Malappuram, Kerala. Leveraging in-house CAD studios, vacuum investment casting, and bench craftsmanship to supply high-integrity gold jewellery to retail businesses.
            </p>
          </div>

          <!-- Section Tabs Navigation with Pill Buttons -->
          <div style="display: flex; gap: 8px; margin-top: 32px; overflow-x: auto; padding-bottom: 8px;" role="tablist">
            <a href="#/manufacturing?tab=overview" class="btn-pill-dark btn-sm" style="background-color: ${activeTab === 'overview' ? '#FFFFFF' : 'var(--color-dark-card)'}; color: ${activeTab === 'overview' ? '#111111' : '#CCCCCC'}; border: 1px solid var(--color-dark-border);">Overview</a>
            <a href="#/manufacturing?tab=cad" class="btn-pill-dark btn-sm" style="background-color: ${activeTab === 'cad' ? '#FFFFFF' : 'var(--color-dark-card)'}; color: ${activeTab === 'cad' ? '#111111' : '#CCCCCC'}; border: 1px solid var(--color-dark-border);">Design & CAD</a>
            <a href="#/manufacturing?tab=process" class="btn-pill-dark btn-sm" style="background-color: ${activeTab === 'process' ? '#FFFFFF' : 'var(--color-dark-card)'}; color: ${activeTab === 'process' ? '#111111' : '#CCCCCC'}; border: 1px solid var(--color-dark-border);">Manufacturing Process</a>
            <a href="#/manufacturing?tab=custom" class="btn-pill-dark btn-sm" style="background-color: ${activeTab === 'custom' ? '#FFFFFF' : 'var(--color-dark-card)'}; color: ${activeTab === 'custom' ? '#111111' : '#CCCCCC'}; border: 1px solid var(--color-dark-border);">Custom Jewellery</a>
            <a href="#/manufacturing?tab=craftsmanship" class="btn-pill-dark btn-sm" style="background-color: ${activeTab === 'craftsmanship' ? '#FFFFFF' : 'var(--color-dark-card)'}; color: ${activeTab === 'craftsmanship' ? '#111111' : '#CCCCCC'}; border: 1px solid var(--color-dark-border);">Craftsmanship & Quality</a>
            <a href="#/manufacturing?tab=facilities" class="btn-pill-dark btn-sm" style="background-color: ${activeTab === 'facilities' ? '#FFFFFF' : 'var(--color-dark-card)'}; color: ${activeTab === 'facilities' ? '#111111' : '#CCCCCC'}; border: 1px solid var(--color-dark-border);">Facilities & Infrastructure</a>
          </div>
        </div>
      </section>

      <!-- Tab Content Area -->
      <section style="padding: var(--space-4xl) 0 var(--space-5xl);">
        <div class="container">
          ${renderTabContent(activeTab)}
        </div>
      </section>
    </div>
  `;
}

function getTabLabel(tab) {
  switch (tab) {
    case 'cad': return 'Design & CAD';
    case 'process': return 'Manufacturing Process';
    case 'custom': return 'Custom Jewellery';
    case 'craftsmanship': return 'Craftsmanship & Quality';
    case 'facilities': return 'Facilities';
    default: return 'Overview';
  }
}

function renderTabContent(tab) {
  switch (tab) {
    case 'cad':
      return `
        <div style="max-width: 960px; margin: 0 auto;">
          <span class="mono-tag" style="color: var(--color-gold-bright);">R&D & DIGITAL ENGINEERING</span>
          <h2 style="font-size: 2.2rem; font-weight: 700; color: #FFFFFF; margin: 8px 0 16px;">In-House Design & 3D CAD Modeling</h2>
          <p class="lead-text" style="margin-bottom: 36px;">
            Our dedicated design and CAD studio bridges creative aesthetics with mechanical jewellery engineering. We develop proprietary collections and adapt client concepts for optimized gold weight and stone setting security.
          </p>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 32px; align-items: center; margin-bottom: 48px;">
            <div style="border-radius: 12px; overflow: hidden; border: 1px solid var(--color-dark-border); aspect-ratio: 4/3; background: #000;">
              <img src="/images/mood_9.png" alt="In-house CAD and 3D modeling" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div>
              <h3 style="font-size: 1.45rem; font-weight: 700; color: #FFFFFF; margin-bottom: 12px;">
                Virtual Prototype Validation
              </h3>
              <p style="font-size: 0.95rem; color: #8E8E8E; line-height: 1.6; margin-bottom: 20px;">
                Before any model is sprued or cast, our CAD engineers calculate wall thickness, structural stress points, and stone seat tolerances. This pre-production simulation prevents casting voids and ensures repeatable mass production.
              </p>
              <ul style="display: flex; flex-direction: column; gap: 8px; font-size: 0.9rem; color: #CCCCCC;">
                <li>✓ Full 3D rendering and volumetric gold weight estimation</li>
                <li>✓ Micro-prong and micro-pave seat calibration</li>
                <li>✓ Multi-part articulation and hinge engineering</li>
              </ul>
            </div>
          </div>

          <div style="background-color: var(--color-dark-card); border: 1px solid var(--color-dark-border); padding: 36px; border-radius: 14px; text-align: center;">
            <h4 style="font-size: 1.4rem; font-weight: 700; color: #FFFFFF; margin-bottom: 8px;">
              Have a Proprietary CAD Design Brief?
            </h4>
            <p style="color: #8E8E8E; margin-bottom: 24px;">
              Our engineers collaborate directly with retail chain design departments under full NDA compliance.
            </p>
            <a href="#/enquiry?type=custom" class="btn-pill-white">Submit CAD Brief &rarr;</a>
          </div>
        </div>
      `;

    case 'process':
      return `
        <div>
          <div style="max-width: 800px; margin-bottom: 48px;">
            <span class="mono-tag" style="color: var(--color-gold-bright);">STEP-BY-STEP PRODUCTION PROTOCOL</span>
            <h2 style="font-size: 2.2rem; font-weight: 700; color: #FFFFFF; margin: 8px 0 16px;">The 7-Stage Manufacturing Flow</h2>
            <p class="lead-text">
              Each gold jewellery piece passes through documented checkpoints from investment casting to final ultrasonic cleaning and hallmark preparation.
            </p>
          </div>

          <div style="display: flex; flex-direction: column; gap: 48px;">
            ${MANUFACTURING_STEPS.map((step, idx) => `
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: center; border-bottom: 1px solid var(--color-dark-border); padding-bottom: 48px;">
                <div style="border-radius: 12px; overflow: hidden; border: 1px solid var(--color-dark-border); aspect-ratio: 16/10; background: #000;">
                  <img src="${step.image}" alt="${step.title}" style="width: 100%; height: 100%; object-fit: cover;">
                </div>
                <div>
                  <span class="mono-tag" style="margin-bottom: 8px; display: block;">STAGE ${step.step}</span>
                  <h3 style="font-size: 1.75rem; font-weight: 700; color: #FFFFFF; margin-bottom: 12px;">
                    ${step.title}
                  </h3>
                  <p style="font-size: 1.05rem; color: #8E8E8E; line-height: 1.65; margin-bottom: 16px;">
                    ${step.detail}
                  </p>
                  <div style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--color-gold-bright); background-color: var(--color-dark-card); border: 1px solid var(--color-dark-border); padding: 8px 14px; display: inline-block; border-radius: 9999px;">
                    VERIFIED CHECKPOINT AT STAGE ${step.step}
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;

    case 'custom':
      return `
        <div style="max-width: 900px; margin: 0 auto;">
          <span class="mono-tag" style="color: var(--color-gold-bright);">BESPOKE B2B SERVICE</span>
          <h2 style="font-size: 2.2rem; font-weight: 700; color: #FFFFFF; margin: 8px 0 16px;">Custom Jewellery Manufacturing</h2>
          <p class="lead-text" style="margin-bottom: 36px;">
            Custom Jewellery at AJC is an industrial manufacturing capability, not a consumer customizer. We engineer private-label collections, bespoke corporate orders, and specialized regional lines directly for jewellery retailers and brand houses.
          </p>

          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-bottom: 48px;">
            <div class="ref-bento-card">
              <span class="mono-tag">CAPABILITY 01</span>
              <h4 style="font-size: 1.2rem; font-weight: 700; color: #FFFFFF; margin: 12px 0 8px;">Client CAD Adaptation</h4>
              <p style="font-size: 0.85rem; color: #8E8E8E; line-height: 1.5;">
                Supply your 3D CAD files (.3dm, .stl) for mass-production casting optimization and batch manufacturing.
              </p>
            </div>
            <div class="ref-bento-card">
              <span class="mono-tag">CAPABILITY 02</span>
              <h4 style="font-size: 1.2rem; font-weight: 700; color: #FFFFFF; margin: 12px 0 8px;">Concept-to-Casting</h4>
              <p style="font-size: 0.85rem; color: #8E8E8E; line-height: 1.5;">
                Provide rough sketches or design briefs; our R&D designers generate complete CAD specifications for approval.
              </p>
            </div>
            <div class="ref-bento-card">
              <span class="mono-tag">CAPABILITY 03</span>
              <h4 style="font-size: 1.2rem; font-weight: 700; color: #FFFFFF; margin: 12px 0 8px;">Typographic Name Lines</h4>
              <p style="font-size: 0.85rem; color: #8E8E8E; line-height: 1.5;">
                Multi-script laser cutting and micro-assembly for high-volume customized nameplate and monogram jewellery.
              </p>
            </div>
          </div>

          <!-- Primary Custom Jewellery CTA per spec -->
          <div style="background: linear-gradient(180deg, #181818 0%, #111111 100%); border: 1px solid var(--color-dark-border); padding: 48px 36px; border-radius: 14px; text-align: center;">
            <span class="mono-tag" style="margin-bottom: 8px; display: block;">DIRECT PRODUCTION COLLABORATION</span>
            <h3 style="font-size: 2rem; font-weight: 700; color: #FFFFFF; margin-bottom: 12px;">
              Discuss Your Requirement
            </h3>
            <p style="color: #A0A0A0; max-width: 600px; margin: 0 auto 24px; font-size: 1.05rem;">
              Initiate a confidential discussion with our production engineers regarding technical parameters, batch sizes, and lead times.
            </p>
            <a href="#/enquiry?type=custom" class="btn-pill-white">
              Discuss Your Requirement &rarr;
            </a>
          </div>
        </div>
      `;

    case 'craftsmanship':
      return `
        <div style="max-width: 960px; margin: 0 auto;">
          <span class="mono-tag" style="color: var(--color-gold-bright);">ARTISAN PRECISION</span>
          <h2 style="font-size: 2.2rem; font-weight: 700; color: #FFFFFF; margin: 8px 0 16px;">Craftsmanship & Quality Control</h2>
          <p class="lead-text" style="margin-bottom: 36px;">
            While CAD and casting provide repeatable geometry, the tactile refinement of every piece relies on our approximately 100 skilled craftsmen and multi-tier quality inspectors.
          </p>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 32px; margin-bottom: 40px;">
            <div class="ref-bento-card">
              <span class="mono-tag">BENCH EXPERTISE</span>
              <h3 style="font-size: 1.4rem; font-weight: 700; color: #FFFFFF; margin: 12px 0 8px;">Master Bench Workers</h3>
              <p style="font-size: 0.9rem; color: #8E8E8E; line-height: 1.6;">
                Our filing and assembly bench specialists bring decades of regional goldsmithing tradition to the finishing table, executing delicate filigree joinery, smooth hinge pinning, and micro-claw stone setting.
              </p>
            </div>

            <div class="ref-bento-card">
              <span class="mono-tag">INSPECTION PROTOCOL</span>
              <h3 style="font-size: 1.4rem; font-weight: 700; color: #FFFFFF; margin: 12px 0 8px;">Multi-Stage Quality Verification</h3>
              <p style="font-size: 0.9rem; color: #8E8E8E; line-height: 1.6;">
                Every batch undergoes structured visual microscopy, dimensional caliper measurement, weight tolerance logging, and clasp tension stress testing prior to packaging.
              </p>
            </div>
          </div>

          <div style="border-radius: 14px; overflow: hidden; border: 1px solid var(--color-dark-border); height: 380px; background: #000;">
            <img src="/images/mood_7.png" alt="Craftsmanship and quality inspection" style="width: 100%; height: 100%; object-fit: cover;">
          </div>
        </div>
      `;

    case 'facilities':
      return `
        <div style="max-width: 960px; margin: 0 auto;">
          <span class="mono-tag" style="color: var(--color-gold-bright);">PHYSICAL INFRASTRUCTURE</span>
          <h2 style="font-size: 2.2rem; font-weight: 700; color: #FFFFFF; margin: 8px 0 16px;">Facilities & Industrial Premises</h2>
          <p class="lead-text" style="margin-bottom: 36px;">
            AJC Jewel Manufacturers Limited operates from an institutional manufacturing facility established at Inkel Industrial Park, Malappuram, Kerala.
          </p>

          <div style="display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 36px; align-items: center; margin-bottom: 40px;">
            <div style="border-radius: 14px; overflow: hidden; border: 1px solid var(--color-dark-border); aspect-ratio: 16/11; background: #000;">
              <img src="/images/cat_15.png" alt="Facility premises context" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div>
              <h3 style="font-size: 1.5rem; font-weight: 700; color: #FFFFFF; margin-bottom: 12px;">
                Inkel Greens Educity Location
              </h3>
              <p style="font-size: 0.95rem; color: #8E8E8E; line-height: 1.6; margin-bottom: 20px;">
                Our plant is located within the structured industrial environment of Inkel Greens, equipped with modern electrical stabilization, exhaust scrubbers, and high-security vaulting infrastructure.
              </p>
              <div style="background-color: var(--color-dark-card); border: 1px solid var(--color-dark-border); padding: 20px; border-radius: 10px;">
                <div style="font-size: 0.88rem; color: #FFFFFF; margin-bottom: 6px;"><strong>Plant Dimensions:</strong> ${COMPANY_INFO.facilitySize}</div>
                <div style="font-size: 0.88rem; color: #FFFFFF; margin-bottom: 6px;"><strong>Workforce:</strong> ${COMPANY_INFO.employeeCount}</div>
                <div style="font-size: 0.88rem; color: #A0A0A0;"><strong>Address:</strong> ${COMPANY_INFO.registeredAddress.line1}, ${COMPANY_INFO.registeredAddress.line2}, ${COMPANY_INFO.registeredAddress.city}, Kerala</div>
              </div>
            </div>
          </div>
        </div>
      `;

    default: // overview
      return `
        <div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; margin-bottom: 64px;">
            <div>
              <span class="mono-tag" style="color: var(--color-gold-bright);">FACILITY & CAPACITY</span>
              <h2 style="font-size: 2.2rem; font-weight: 700; color: #FFFFFF; margin: 8px 0 16px;">Modern Gold Production for Discerning B2B Partners</h2>
              <p class="lead-text" style="margin-bottom: 24px;">
                Founded on decades of goldsmithing heritage and scaled into an institutional manufacturing enterprise, AJC bridges digital CAD innovation with vacuum-assisted induction casting and meticulous hand finishing.
              </p>
              <div style="display: flex; gap: 14px;">
                <a href="#/manufacturing?tab=process" class="btn-pill-white">See 7-Stage Process &rarr;</a>
                <a href="#/enquiry" class="btn-pill-outline-white">Start an Enquiry</a>
              </div>
            </div>
            <div style="border-radius: 14px; overflow: hidden; border: 1px solid var(--color-dark-border); aspect-ratio: 4/3; background: #000;">
              <img src="/images/hero_2.png" alt="Jewellery manufacturing facility" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
          </div>

          <div class="mfg-steps-grid-ref">
            ${MANUFACTURING_STEPS.map(step => `
              <div class="mfg-step-card-ref">
                <div class="mfg-step-media-ref">
                  <img src="${step.image}" alt="${step.title}">
                </div>
                <div class="mfg-step-body-ref">
                  <span class="mono-tag">STAGE ${step.step}</span>
                  <h3 style="font-size: 1.35rem; font-weight: 700; color: #FFFFFF; margin: 8px 0 10px;">${step.title}</h3>
                  <p style="font-size: 0.88rem; color: #8E8E8E; line-height: 1.55; margin-bottom: 16px;">
                    ${step.summary}
                  </p>
                  <a href="#/manufacturing?tab=process" class="btn-text" style="margin-top: auto;">
                    Read Details &rarr;
                  </a>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
  }
}
