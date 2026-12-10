/**
 * Footer Component - AJC Jewel Manufacturers Limited
 * Exact match to the uploaded dark espresso-to-black footer design:
 * Brand & B2B CTA column + 5 Navigation Groups (Products, Collections, Manufacturing, About AJC, Investors)
 * Clean 3-column Corporate Registry Strip + Copyright Bar
 */

import { COMPANY_INFO } from '../data/content.js';

export function renderFooter() {
  const pinCode = COMPANY_INFO.registeredAddress.pin || COMPANY_INFO.registeredAddress.pincode || '676519';

  return `
    <footer class="site-footer-ref site-footer-editorial" id="main-footer" role="contentinfo">
      <div class="container">
        <!-- Top Sitemap Grid: Brand + 5 Groups -->
        <div class="footer-ed-grid">
          <!-- Brand & B2B Action Column -->
          <div class="footer-ed-brand">
            <div class="footer-ed-brand-row">
              <a href="#/" class="footer-ed-logo">AJC</a>
              <span class="footer-ed-dot" aria-hidden="true"></span>
              <span class="footer-ed-status">${COMPANY_INFO.status}</span>
            </div>
            <p class="footer-ed-bio">
              Jewellery manufacturer and wholesale B2B supplier based in Malappuram, Kerala. Delivering in-house CAD, modern manufacturing, and skilled craftsmanship.
            </p>
            <div class="footer-ed-ctas">
              <a href="#/enquiry" class="footer-ed-btn-white">Start a Business Enquiry &rarr;</a>
              <a href="#/contact" class="footer-ed-btn-outline">Contact Office &rarr;</a>
            </div>
          </div>

          <!-- GROUP 1: PRODUCTS -->
          <div class="footer-ed-col">
            <h4 class="footer-ed-heading">Products</h4>
            <ul class="footer-ed-list">
              <li><a href="#/collections">All Products</a></li>
              <li><a href="#/collections?category=rings">Rings</a></li>
              <li><a href="#/collections?category=earrings">Earrings</a></li>
              <li><a href="#/collections?category=necklaces">Necklaces</a></li>
              <li><a href="#/collections?category=bracelets">Bracelets</a></li>
              <li><a href="#/collections?category=bangles">Bangles</a></li>
              <li><a href="#/collections?category=anklets">Anklets</a></li>
              <li><a href="#/collections?category=nose-pins">Nose Pins</a></li>
              <li><a href="#/collections?id=name-jewellery-collection">Name Jewellery</a></li>
            </ul>
          </div>

          <!-- GROUP 2: COLLECTIONS -->
          <div class="footer-ed-col">
            <h4 class="footer-ed-heading">Collections</h4>
            <ul class="footer-ed-list">
              <li><a href="#/collections">Featured Collections</a></li>
              <li><a href="#/collections?id=new-designs">New Designs</a></li>
              <li><a href="#/collections?id=mens-collection">Men&rsquo;s Collection</a></li>
              <li><a href="#/collections?id=name-jewellery-collection">Name Jewellery</a></li>
            </ul>
          </div>

          <!-- GROUP 3: MANUFACTURING -->
          <div class="footer-ed-col">
            <h4 class="footer-ed-heading">Manufacturing</h4>
            <ul class="footer-ed-list">
              <li><a href="#/manufacturing?tab=overview">Overview</a></li>
              <li><a href="#/manufacturing?tab=cad">Design &amp; CAD</a></li>
              <li><a href="#/manufacturing?tab=process">Manufacturing Process</a></li>
              <li><a href="#/manufacturing?tab=custom">Custom Jewellery</a></li>
              <li><a href="#/manufacturing?tab=craftsmanship">Craftsmanship</a></li>
              <li><a href="#/manufacturing?tab=craftsmanship">Quality</a></li>
              <li><a href="#/manufacturing?tab=facilities">Facilities</a></li>
            </ul>
          </div>

          <!-- GROUP 4: ABOUT AJC -->
          <div class="footer-ed-col">
            <h4 class="footer-ed-heading">About AJC</h4>
            <ul class="footer-ed-list">
              <li><a href="#/about">Who We Are</a></li>
              <li><a href="#/about?section=story">Our Story</a></li>
              <li><a href="#/about?section=leadership">Leadership</a></li>
              <li><a href="#/about?section=values">Our Values</a></li>
            </ul>
          </div>

          <!-- GROUP 5: INVESTORS -->
          <div class="footer-ed-col">
            <h4 class="footer-ed-heading">Investors</h4>
            <ul class="footer-ed-list">
              <li><a href="#/investors">Investor Relations</a></li>
              <li><a href="#/investors?section=ipo-listing">IPO &amp; Listing</a></li>
              <li><a href="#/investors?section=financials">Financial Information</a></li>
              <li><a href="#/investors?section=shareholding">Shareholder Information</a></li>
              <li><a href="#/investors?section=disclosures">Disclosures</a></li>
              <li><a href="#/investors?section=governance">Corporate Governance</a></li>
              <li><a href="#/investors?section=contact">Investor Contact</a></li>
            </ul>
          </div>
        </div>

        <!-- Corporate Registry Row -->
        <div class="footer-ed-registry">
          <div class="footer-ed-reg-col">
            <h5 class="footer-ed-reg-heading">Registered Office &amp; Manufacturing Plant</h5>
            <p class="footer-ed-reg-text">
              ${COMPANY_INFO.registeredAddress.line1},<br>
              ${COMPANY_INFO.registeredAddress.line2},<br>
              ${COMPANY_INFO.registeredAddress.city}, ${COMPANY_INFO.registeredAddress.state}, ${COMPANY_INFO.registeredAddress.country} - ${pinCode}
            </p>
          </div>

          <div class="footer-ed-reg-col">
            <h5 class="footer-ed-reg-heading">Corporate Identifiers</h5>
            <p class="footer-ed-reg-text">
              <strong>CIN:</strong> ${COMPANY_INFO.cin}<br>
              <strong>GSTIN:</strong> ${COMPANY_INFO.gstin}<br>
              <strong>Status:</strong> ${COMPANY_INFO.status}
            </p>
          </div>

          <div class="footer-ed-reg-col">
            <h5 class="footer-ed-reg-heading">Verified Scale</h5>
            <p class="footer-ed-reg-text">
              ${COMPANY_INFO.facilitySize}<br>
              ${COMPANY_INFO.employeeCount}<br>
              Inkel Industrial Park Context
            </p>
          </div>
        </div>

        <!-- Bottom Copyright Row -->
        <div class="footer-ed-bottom">
          <div>
            &copy; ${new Date().getFullYear()} ${COMPANY_INFO.name}. All rights reserved. B2B Jewellery Manufacturer.
          </div>
          <div>
            Quiet Luxury &middot; Manufacturing Precision &middot; Corporate Credibility
          </div>
        </div>
      </div>
    </footer>
  `;
}
