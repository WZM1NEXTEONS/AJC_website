/**
 * Footer Component - AJC Jewel Manufacturers Limited
 * Strictly follows Section 14 Approved Information Architecture:
 * Group 1: Products
 * Group 2: Collections
 * Group 3: Manufacturing
 * Group 4: About AJC
 * Group 5: Investors
 * Commercial Conversion & Contact Destinations
 * Corporate Registry & Identifiers
 */

import { COMPANY_INFO } from '../data/content.js';

export function renderFooter() {
  return `
    <footer class="site-footer-ref" id="main-footer" role="contentinfo">
      <div class="container">
        <!-- Top Sitemap Grid: Brand + 5 Approved IA Groups -->
        <div class="footer-grid-ref">
          <!-- Brand & B2B Action Column -->
          <div class="footer-brand-col">
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 16px;">
              <span style="font-size: 1.45rem; font-weight: 800; color: #FFFFFF; letter-spacing: -0.02em;">AJC<span class="brand-dot"></span></span>
              <span style="font-size: 0.72rem; color: #888888; font-family: var(--font-mono);">${COMPANY_INFO.status}</span>
            </div>
            <p style="font-size: 0.88rem; color: #8C8C8C; line-height: 1.6; max-width: 300px; margin-bottom: 20px;">
              Jewellery manufacturer and wholesale B2B supplier based in Malappuram, Kerala. Delivering in-house CAD, modern manufacturing, and skilled craftsmanship.
            </p>
            <div style="display: flex; flex-direction: column; gap: 10px; align-items: flex-start;">
              <a href="#/enquiry" class="btn-pill-white btn-sm">Start a Business Enquiry &rarr;</a>
              <a href="#/contact" class="btn-pill-outline-white btn-sm">Contact Office &rarr;</a>
            </div>
          </div>

          <!-- FOOTER GROUP 1: PRODUCTS -->
          <div>
            <h4 class="footer-heading-ref">
              Products
            </h4>
            <ul class="footer-nav-list-ref">
              <li><a href="#/products">All Products</a></li>
              <li><a href="#/products?category=rings">Rings</a></li>
              <li><a href="#/products?category=earrings">Earrings</a></li>
              <li><a href="#/products?category=necklaces">Necklaces</a></li>
              <li><a href="#/products?category=bracelets">Bracelets</a></li>
              <li><a href="#/products?category=bangles">Bangles</a></li>
              <li><a href="#/products?category=anklets">Anklets</a></li>
              <li><a href="#/products?category=nose-pins">Nose Pins</a></li>
              <li><a href="#/products?category=name-jewellery">Name Jewellery</a></li>
            </ul>
          </div>

          <!-- FOOTER GROUP 2: COLLECTIONS -->
          <div>
            <h4 class="footer-heading-ref">
              Collections
            </h4>
            <ul class="footer-nav-list-ref">
              <li><a href="#/collections">Featured Collections</a></li>
              <li><a href="#/collections?id=new-designs">New Designs</a></li>
              <li><a href="#/collections?id=mens-collection">Men's Collection</a></li>
              <li><a href="#/collections?id=name-jewellery-collection">Name Jewellery</a></li>
            </ul>
          </div>

          <!-- FOOTER GROUP 3: MANUFACTURING -->
          <div>
            <h4 class="footer-heading-ref">
              Manufacturing
            </h4>
            <ul class="footer-nav-list-ref">
              <li><a href="#/manufacturing?tab=overview">Overview</a></li>
              <li><a href="#/manufacturing?tab=cad">Design &amp; CAD</a></li>
              <li><a href="#/manufacturing?tab=process">Manufacturing Process</a></li>
              <li><a href="#/manufacturing?tab=custom">Custom Jewellery</a></li>
              <li><a href="#/manufacturing?tab=craftsmanship">Craftsmanship</a></li>
              <li><a href="#/manufacturing?tab=craftsmanship">Quality</a></li>
              <li><a href="#/manufacturing?tab=facilities">Facilities</a></li>
            </ul>
          </div>

          <!-- FOOTER GROUP 4: ABOUT AJC -->
          <div>
            <h4 class="footer-heading-ref">
              About AJC
            </h4>
            <ul class="footer-nav-list-ref">
              <li><a href="#/about">Who We Are</a></li>
              <li><a href="#/about">Our Story</a></li>
              <li><a href="#/about">Leadership</a></li>
              <li><a href="#/about">Our Values</a></li>
            </ul>
          </div>

          <!-- FOOTER GROUP 5: INVESTORS -->
          <div>
            <h4 class="footer-heading-ref">
              Investors
            </h4>
            <ul class="footer-nav-list-ref">
              <li><a href="#/investors?section=overview">Investor Relations</a></li>
              <li><a href="#/investors?section=ipo-listing">IPO &amp; Listing</a></li>
              <li><a href="#/investors?section=financials">Financial Information</a></li>
              <li><a href="#/investors?section=shareholding">Shareholder Information</a></li>
              <li><a href="#/investors?section=disclosures">Disclosures</a></li>
              <li><a href="#/investors?section=governance">Corporate Governance</a></li>
              <li><a href="#/investors?section=contact">Investor Contact</a></li>
            </ul>
          </div>
        </div>

        <!-- Verified Corporate Registry Details -->
        <div class="footer-registered-card-ref">
          <div>
            <h5 style="font-family: var(--font-mono); font-size: 0.72rem; text-transform: uppercase; color: var(--color-gold-bright); margin-bottom: 6px;">
              Registered Office &amp; Manufacturing Plant
            </h5>
            <p style="font-size: 0.85rem; color: #CCCCCC; line-height: 1.5;">
              ${COMPANY_INFO.registeredAddress.line1},<br>
              ${COMPANY_INFO.registeredAddress.line2},<br>
              ${COMPANY_INFO.registeredAddress.city}, ${COMPANY_INFO.registeredAddress.state}, ${COMPANY_INFO.registeredAddress.country} - ${COMPANY_INFO.registeredAddress.pin}
            </p>
          </div>
          <div>
            <h5 style="font-family: var(--font-mono); font-size: 0.72rem; text-transform: uppercase; color: var(--color-gold-bright); margin-bottom: 6px;">
              Corporate Identifiers
            </h5>
            <p style="font-size: 0.85rem; color: #CCCCCC; line-height: 1.5;">
              <strong>CIN:</strong> ${COMPANY_INFO.cin}<br>
              <strong>GSTIN:</strong> ${COMPANY_INFO.gstin}<br>
              <strong>Status:</strong> ${COMPANY_INFO.status}
            </p>
          </div>
          <div>
            <h5 style="font-family: var(--font-mono); font-size: 0.72rem; text-transform: uppercase; color: var(--color-gold-bright); margin-bottom: 6px;">
              Verified Scale
            </h5>
            <p style="font-size: 0.85rem; color: #CCCCCC; line-height: 1.5;">
              ${COMPANY_INFO.facilitySize}<br>
              ${COMPANY_INFO.employeeCount}<br>
              Inkel Industrial Park Context
            </p>
          </div>
        </div>

        <!-- Copyright -->
        <div style="margin-top: 32px; display: flex; justify-content: space-between; align-items: center; font-size: 0.8rem; color: #707070; flex-wrap: wrap; gap: 12px;">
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
