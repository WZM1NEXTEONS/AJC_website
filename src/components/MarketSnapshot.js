/**
 * MarketSnapshot Utility Component - AJC Jewel Manufacturers Limited
 *
 * Exports:
 *   renderMarketPill()       — Thin horizontal hero pill (investor market signal)
 *   setupMarketPillDemo()    — Simulated rotating demo values for the hero pill
 *   renderMarketSnapshot()   — Compact card widget in Investor Relations section (unchanged)
 *
 * Compliance notes:
 *   - No invented exchange, NSE/BSE listing, market cap, volume, or IPO data.
 *   - No "Bullish" / "Bearish" language.
 *   - Demo values are clearly labelled as not real AJC market data.
 *   - No trading controls: no Buy/Sell/Trade/Invest Now CTAs.
 *   - Clicking navigates to Investor Relations (#/investors).
 */

/* ============================================================
   HERO MARKET PILL
   A thin, horizontal, fully-rounded pill that sits inside the
   Hero as a restrained public-company market signal.
   ============================================================ */

export function renderMarketPill() {
  return `
    <a href="#/investors"
       id="market-pill-link"
       class="market-pill"
       title="Simulated Demo · Not real AJC market data · Click to view Investor Relations"
       aria-label="AJC Market Signal — simulated demo values, not real AJC market data. Click to view Investor Relations.">
      <span class="market-pill-live-dot" aria-hidden="true"></span>
      <span class="market-pill-label">LIVE MARKET</span>
      <span class="market-pill-divider" aria-hidden="true"></span>
      <span class="market-pill-symbol">AJC</span>
      <span class="market-pill-price" id="market-pill-price">&#8377;1,249.20</span>
      <span class="market-pill-change up" id="market-pill-change">&#9650; +1.79%</span>
      <span class="market-pill-divider market-pill-divider-secondary" aria-hidden="true"></span>
      <span class="market-pill-status">MARKET OPEN</span>
      <span class="market-pill-disclaimer">Demo</span>
    </a>
  `;
}

/**
 * setupMarketPillDemo
 * Rotates through simulated demo values every 6 seconds (5-8s interval).
 * Uses a subtle opacity fade on changing numbers without layout shifting.
 * Pauses on hover/focus. Respects prefers-reduced-motion.
 */
export function setupMarketPillDemo() {
  const demoData = [
    { price: '\u20b91,249.20', change: '\u25b2 +1.79%', dir: 'up' },
    { price: '\u20b91,241.80', change: '\u25bc \u22120.60%', dir: 'down' },
    { price: '\u20b91,247.10', change: '\u25b2 +0.42%', dir: 'up' },
    { price: '\u20b91,245.60', change: '\u25b2 +1.50%', dir: 'up' }
  ];

  const priceEl  = document.getElementById('market-pill-price');
  const changeEl = document.getElementById('market-pill-change');
  const pillLink = document.getElementById('market-pill-link');

  if (!priceEl || !changeEl) return;

  // Honour prefers-reduced-motion: keep initial static value, no rotation.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let idx      = 0;
  const TICK   = 6000;   // ms between value changes (every 5-8 seconds)
  const FADE   = 220;    // ms fade duration (matches CSS transition)

  function tick() {
    idx = (idx + 1) % demoData.length;
    const snap = demoData[idx];

    priceEl.style.opacity  = '0';
    changeEl.style.opacity = '0';

    setTimeout(() => {
      priceEl.textContent    = snap.price;
      changeEl.textContent   = snap.change;
      changeEl.className     = `market-pill-change ${snap.dir}`;
      priceEl.style.opacity  = '1';
      changeEl.style.opacity = '1';
    }, FADE);
  }

  let timer = setInterval(tick, TICK);

  const pause  = () => { clearInterval(timer); timer = null; };
  const resume = () => { if (!timer) timer = setInterval(tick, TICK); };

  pillLink?.addEventListener('mouseenter', pause);
  pillLink?.addEventListener('mouseleave', resume);
  pillLink?.addEventListener('focusin',   pause);
  pillLink?.addEventListener('focusout',  resume);
}

/* ============================================================
   INVESTOR RELATIONS CARD (unchanged — used in section 09)
   ============================================================ */

export function renderMarketSnapshot(data = null) {
  // Configurable data object with fallback to compliant placeholder state
  const market = data || {
    symbol: "AJC",
    price: null,           // null triggers explicit "₹—.—" placeholder
    change: null,          // null triggers "—.—%"
    changeDirection: "neutral",   // 'up' | 'down' | 'neutral'
    marketStatus: "Market data placeholder",
    feedStatus: "Live exchange feed integration pending",
    timestamp: "Statutory Disclosures Mode"
  };

  const isLive       = market.price !== null && market.price !== undefined;
  const priceDisplay = isLive ? `\u20b9${market.price}` : "\u20b9\u2014.\u2014";
  const changeDisplay = isLive ? `${market.change > 0 ? '+' : ''}${market.change}%` : "\u2014.\u2014%";
  const arrowSymbol  = market.changeDirection === 'up' ? '\u25b2' : market.changeDirection === 'down' ? '\u25bc' : '\u2022';
  const statusNote   = isLive ? market.marketStatus : "Market data unavailable";

  return `
    <a href="#/investors" class="market-snapshot-card" aria-label="AJC Market Status - Click to view Investor Relations">
      <div class="market-snapshot-top">
        <div class="market-symbol-meta">
          <span class="market-ticker-code">${market.symbol}</span>
          <span class="market-asset-class">Public Equity</span>
        </div>
        <div class="market-live-pill" title="Status: ${statusNote}">
          <span class="market-status-dot ${isLive ? 'active' : 'placeholder'}"></span>
          <span class="market-status-text">${statusNote}</span>
        </div>
      </div>

      <div class="market-snapshot-values">
        <div class="market-price-val">${priceDisplay}</div>
        <div class="market-change-badge ${market.changeDirection}" aria-label="Today's movement: ${changeDisplay}">
          <span class="market-change-arrow" aria-hidden="true">${arrowSymbol}</span>
          <span class="market-change-val">${changeDisplay}</span>
        </div>
      </div>

      <div class="market-snapshot-subtext">
        <span>${isLive ? market.timestamp : 'Exchange API integration pending &middot; Click for official disclosures'}</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="margin-left: auto;">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </div>
    </a>
  `;
}
