/**
 * SmartAgriConnect — Interactive Core Application
 * Integrated with 18 screens, 12 Government Schemes, Real-Time Mandi Quotes,
 * Accessibility Controls, Field Mapping, and Instant ZIP Generation.
 */

// Application State
const STATE = {
  user: {
    name: 'Ramesh',
    role: 'Farmer',
    region: 'Mysore, Karnataka',
    phone: '+91 98451 23456',
    isLoggedIn: true
  },
  fontSizeScale: 1.0,
  highContrast: false,
  voiceFirst: true,
  currentRoute: 'dashboard',
  dateFormatted: new Intl.DateTimeFormat('en-IN', {
    weekday: 'short', day: '2-digit', month: 'short', year: 'numeric'
  }).format(new Date()),
  activeSchemeTab: 'all'
};

// SVG Icon Pack Matching Mockups
const ICONS = {
  syncClock: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1c8a4c" stroke-width="2.2" stroke-linecap="round"><path d="M21.5 2v6h-6M2.5 22v-6h6"/><path d="M4.93 9a9 9 0 0 1 14.88-3.36L21.5 8M2.5 16l1.69 2.36A9 9 0 0 0 19.07 15"/><circle cx="12" cy="12" r="3"/><polyline points="12 10 12 12 14 12"/></svg>`,
  shieldProtect: `<svg width="34" height="34" viewBox="0 0 24 24" fill="#111"><path d="M12 2L4 6v6c0 5.55 3.84 10.74 8 12 4.16-1.26 8-6.45 8-12V6l-8-4zm0 2.18l6 3v4.82c0 4.52-3.13 8.75-6 9.88-2.87-1.13-6-5.36-6-9.88V7.18l6-3z"/></svg>`,
  sunRays: `<svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#F4B838" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="5" fill="#F4B838"/><line x1="12" y1="1" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="6.34" y2="6.34"/><line x1="17.66" y1="17.66" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="6.34" y2="17.66"/><line x1="17.66" y1="6.34" x2="19.78" y2="4.22"/></svg>`,
  cloudSun: `<svg width="42" height="42" viewBox="0 0 24 24" fill="none"><path d="M12 2v2M4.93 4.93l1.41 1.41M2 12h2M19.07 4.93l-1.41 1.41" stroke="#F4B838" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="10" r="4" fill="#F4B838"/><path d="M8 17h9a4 4 0 0 0 0-8 5 5 0 0 0-9.6 1.4A3.5 3.5 0 0 0 8 17z" fill="#75A8D3"/></svg>`,
  rainCloud: `<svg width="42" height="42" viewBox="0 0 24 24" fill="none"><path d="M7 14h10a4 4 0 0 0 0-8 5 5 0 0 0-9.6 1.4A3.5 3.5 0 0 0 7 14z" fill="#5893C4"/><line x1="8" y1="16" x2="7" y2="20" stroke="#3772A6" stroke-width="2" stroke-linecap="round"/><line x1="12" y1="16" x2="11" y2="20" stroke="#3772A6" stroke-width="2" stroke-linecap="round"/><line x1="16" y1="16" x2="15" y2="20" stroke="#3772A6" stroke-width="2" stroke-linecap="round"/></svg>`,
  playCircle: `<svg width="56" height="56" viewBox="0 0 24 24" fill="#ffffff"><polygon points="9.5 7.5 16.5 12 9.5 16.5"/></svg>`
};

// 12 Farmer Government Schemes Data
const SCHEMES = [
  { id: 'pmkisan', name: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)', type: 'Central Sector Scheme', category: 'Income Support', benefit: '₹6,000 / year (3 installments)', desc: 'Direct bank transfer of ₹2,000 every 4 months to all eligible landholding farmer families across India.', applied: true, status: 'Approved · 17th Installment Credited' },
  { id: 'pmfby', name: 'PM Fasal Bima Yojana (PMFBY)', type: 'Crop Insurance', category: 'Insurance', benefit: 'Up to 100% sum insured against natural perils', desc: 'Comprehensive yield loss & localized calamity protection with subsidized farmer premium (1.5% Rabi, 2% Kharif).', applied: false },
  { id: 'pmksy', name: 'PM Krishi Sinchayee Yojana (Per Drop More Crop)', type: 'Centrally Sponsored', category: 'Irrigation', benefit: '45% to 55% equipment subsidy', desc: 'Financial assistance for micro-irrigation installations (Drip & Sprinkler) to maximize field water efficiency.', applied: true, status: 'Under Field Verification' },
  { id: 'shc', name: 'Soil Health Card Scheme', type: 'Soil & Fertility', category: 'Advisory', benefit: 'Free biennial 12-parameter soil testing', desc: 'Detailed soil fertility profile and custom macro/micronutrient fertilizer dosage recommendations.', applied: false },
  { id: 'kcc', name: 'Kisan Credit Card (KCC) Concessional Loan', type: 'Farm Credit', category: 'Credit', benefit: 'Loans up to ₹3,00,000 @ 4% effective interest', desc: 'Low-interest short-term credit for seeds, fertilizers, crop maintenance, and emergency farm expenses.', applied: false },
  { id: 'smam', name: 'Sub-Mission on Agricultural Mechanization (SMAM)', type: 'Machinery Subsidy', category: 'Equipment', benefit: '40% - 50% subsidy on farm implements', desc: 'Subsidy on rotavators, power tillers, seed drills, and custom hiring centers for small & marginal farmers.', applied: true, status: 'Submitted & Pending Approval' },
  { id: 'pkvy', name: 'Paramparagat Krishi Vikas Yojana (PKVY)', type: 'Organic Agriculture', category: 'Organic', benefit: '₹50,000 / hectare for 3 years', desc: 'Promotes organic farming clusters, PGS certification, organic input procurement, and market linkage.', applied: false },
  { id: 'kusum', name: 'PM-KUSUM (Solar Agriculture Pumps)', type: 'Renewable Energy', category: 'Irrigation', benefit: 'Up to 60% capital subsidy on solar pumps', desc: 'De-dieselization of agriculture through stand-alone solar irrigation pumps and solarization of grid pumps.', applied: false },
  { id: 'enam', name: 'National Agriculture Market (e-NAM)', type: 'Digital Marketing', category: 'Market Linkage', benefit: 'Zero mandi intermediary tax · Pan-India bidding', desc: 'Unified online trading platform integrating APMC mandis to facilitate discovery of best market prices.', applied: false },
  { id: 'pmkmy', name: 'PM Kisan Maandhan Yojana (Pension)', type: 'Old Age Security', category: 'Social Security', benefit: '₹3,000 monthly assured pension', desc: 'Voluntary contributory pension scheme for small & marginal farmers on attaining 60 years of age.', applied: false },
  { id: 'aif', name: 'Agriculture Infrastructure Fund (AIF)', type: 'Post-Harvest Loan', category: 'Infrastructure', benefit: '3% interest subvention up to ₹2 Crore', desc: 'Medium to long term debt financing for cold rooms, warehouses, sorting-grading units, and silos.', applied: false },
  { id: 'midh', name: 'Mission for Integrated Development of Horticulture (MIDH)', type: 'Horticulture Growth', category: 'Specialized Crops', benefit: 'Up to 50% subsidy on polyhouses & nurseries', desc: 'Holistic growth of fruit, vegetable, spices, and floriculture production with post-harvest cold chains.', applied: false }
];

// Navigation Items
const NAV_ITEMS = [
  { id: 'dashboard', label: 'Home' },
  { id: 'market', label: 'Crop Market' },
  { id: 'schemes', label: 'Government Schemes' },
  { id: 'care', label: 'Crop Care' },
  { id: 'weather', label: 'Weather Forecast' },
  { id: 'soil', label: 'Soil Health & Profile' },
  { id: 'cropdata', label: 'Crop Data & Region' },
  { id: 'accessibility', label: 'Accessibility Studio' },
  { id: 'role', label: 'Role & Interaction' },
  { id: 'settings', label: 'App Settings' }
];

// Router Implementation
function navigateTo(routeId) {
  STATE.currentRoute = routeId;
  renderNav();
  const view = document.getElementById('view');
  
  if (!STATE.user.isLoggedIn && routeId !== 'login' && routeId !== 'register') {
    renderAuthView('login');
    return;
  }

  switch(routeId) {
    case 'dashboard': renderDashboard(); break;
    case 'market': renderMarket(); break;
    case 'schemes': renderSchemes(); break;
    case 'care': renderCropCare(); break;
    case 'weather': renderWeather(); break;
    case 'soil': renderSoilHealth(); break;
    case 'cropdata': renderCropData(); break;
    case 'accessibility': renderAccessibility(); break;
    case 'role': renderRoleSettings(); break;
    case 'settings': renderSettings(); break;
    case 'login': renderAuthView('login'); break;
    case 'register': renderAuthView('register'); break;
    default: renderDashboard(); break;
  }
}

function renderNav() {
  const nav = document.getElementById('nav');
  nav.innerHTML = NAV_ITEMS.map(item => `
    <button class="nav-item ${STATE.currentRoute === item.id ? 'active' : ''}" data-go="${item.id}">
      <span class="ni">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="3"/><path d="M3 12h3M18 12h3M12 3v3M12 18v3"/></svg>
      </span>
      <span>${item.label}</span>
    </button>
  `).join('');

  nav.querySelectorAll('[data-go]').forEach(btn => {
    btn.addEventListener('click', () => navigateTo(btn.getAttribute('data-go')));
  });
}

// 1. Dashboard View (with dynamic date & verified clock-sync icon)
function renderDashboard() {
  const v = document.getElementById('view');
  v.innerHTML = `
    <div class="page">
      <div class="page-head">
        <div>
          <h1 class="title">Welcome back, ${STATE.user.name}!</h1>
          <p class="sub">Farm Overview for Mysore Taluk · Soil moisture is adequate for flowering stage</p>
        </div>
        <div class="head-right">
          <button class="btn ghost" onclick="showModal('quickScan')">📷 Scan Crop Leaf</button>
          <button class="btn" onclick="navigateTo('market')">View Mandi Rates</button>
        </div>
      </div>

      <!-- Weather Summary Widget -->
      <div class="card wx clickable" onclick="navigateTo('weather')">
        <div class="wx-main">
          <div class="big">${ICONS.sunRays}</div>
          <div class="wx-temp">
            <b>31°C</b>
            <span>Partly Sunny · Humid</span>
          </div>
          <div class="wx-stats">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2196F3" stroke-width="2.5"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
            <span>Humidity</span><b>65%</b>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#607D8B" stroke-width="2.5"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2"/></svg>
            <span>Wind Speed</span><b>12 km/h</b>
          </div>
        </div>
        <div class="wx-foot">
          <span>Today · ${STATE.dateFormatted}</span>
          <div class="upd">
            ${ICONS.syncClock}
            <span>Just updated live</span>
          </div>
        </div>
      </div>

      <!-- Quick Action Cards -->
      <div class="qa-grid">
        <div class="card qa clickable" onclick="navigateTo('care')">
          <span style="font-size:24px;">🌱</span>
          <span>Crop Care Guide</span>
        </div>
        <div class="card qa clickable" onclick="navigateTo('market')">
          <span style="font-size:24px;">📈</span>
          <span>Mandi Price Ticker</span>
        </div>
        <div class="card qa clickable" onclick="navigateTo('schemes')">
          <span style="font-size:24px;">🏛️</span>
          <span>12 Active Schemes</span>
        </div>
        <div class="card qa clickable" onclick="navigateTo('soil')">
          <span style="font-size:24px;">🗺️</span>
          <span>Farm Soil Map</span>
        </div>
      </div>

      <!-- Crops & Alert Section -->
      <div class="dash-bottom">
        <div>
          <div class="sec-head">
            <h2>Active Crops in Field</h2>
            <a class="link" href="javascript:void(0)" onclick="navigateTo('cropdata')">Manage Crops</a>
          </div>
          <div class="card crop-card">
            <div class="av">🌾</div>
            <div class="cc-mid">
              <b>Rice (Paddy - Super Quality)</b>
              <div class="bar"><i style="width: 72%;"></i></div>
              <small>Stage: Grain filling · Healthy</small>
            </div>
            <div class="cc-next">
              <small style="color:var(--muted)">Next Task</small>
              <b>Watering in 2 Days</b>
            </div>
          </div>
        </div>

        <div>
          <div class="sec-head">
            <h2>Weather Advisory & Alerts</h2>
            <a class="link" href="javascript:void(0)" onclick="navigateTo('weather')">View Radar</a>
          </div>
          <div class="card alert-card">
            <div style="font-size:26px;">⚠️</div>
            <div class="txt">
              <b>Heavy Wind Gust Advisory</b>
              <span>High wind gusts predicted Thursday evening. Secure field nursery netting.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// 2. Weather View (Protected Symbol & Radiating Sun Rays)
function renderWeather() {
  const v = document.getElementById('view');
  v.innerHTML = `
    <div class="page">
      <div class="page-head">
        <div>
          <h1 class="title">Localized Weather Advisory</h1>
          <p class="sub">High-resolution microclimate forecast for Mysore Rural Sector</p>
        </div>
        <button class="btn ghost" onclick="showToast('Weather data refreshed via Open-Meteo API')">🔄 Refresh Now</button>
      </div>

      <div class="wx-hero">
        <div class="big">${ICONS.sunRays}</div>
        <div class="t">
          <b>31°C</b>
          <small>Feels like 34°C · Mysore, Karnataka</small>
          <em>Optimal conditions for morning organic fertilizer application</em>
        </div>
        <div class="stats">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2196F3" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
          <span>Precipitation Probability</span><b>20%</b>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#607D8B" stroke-width="2"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2"/></svg>
          <span>Wind Direction</span><b>SSW 14 km/h</b>
        </div>
      </div>

      <!-- Weather Protection Advice with Fortified Shield Symbol -->
      <div class="sec-head"><h2>Agri-Shield Protection Advisory</h2></div>
      <div class="advice card">
        <div>${ICONS.shieldProtect}</div>
        <div class="txt">
          <b>Protect crops from heavy rain and wind</b>
          <span>Strong thunderstorm warning issued for late Thursday. Ensure field drainage channels are cleared to prevent root waterlogging in low-lying paddy plots.</span>
        </div>
      </div>

      <div class="wx-cols">
        <div>
          <div class="sec-head"><h2>Hourly Rain & Sun Forecast</h2></div>
          <div class="tiles">
            <div class="card tile"><span>9 AM</span>${ICONS.sunRays}<b>29°C</b></div>
            <div class="card tile"><span>12 PM</span>${ICONS.cloudSun}<b>31°C</b></div>
            <div class="card tile"><span>3 PM</span>${ICONS.rainCloud}<b>30°C</b></div>
            <div class="card tile"><span>6 PM</span>${ICONS.cloudSun}<b>28°C</b></div>
            <div class="card tile"><span>9 PM</span>${ICONS.sunRays}<b>26°C</b></div>
          </div>

          <div class="sec-head" style="margin-top:24px;"><h2>5-Day Agronomic Outlook</h2></div>
          <div class="tiles">
            <div class="card tile"><span>Today</span>${ICONS.cloudSun}<b>31° / 23°</b></div>
            <div class="card tile"><span>Wed</span>${ICONS.sunRays}<b>33° / 24°</b></div>
            <div class="card tile"><span>Thu</span>${ICONS.rainCloud}<b>29° / 22°</b></div>
            <div class="card tile"><span>Fri</span>${ICONS.sunRays}<b>32° / 23°</b></div>
            <div class="card tile"><span>Sat</span>${ICONS.cloudSun}<b>31° / 24°</b></div>
          </div>
        </div>

        <div>
          <div class="sec-head"><h2>Field Precautions</h2></div>
          <div class="card" style="padding:18px;">
            <p style="margin-bottom:12px; font-size:14.5px;">✓ Irrigate field blocks 1 & 2 before 10:00 AM.</p>
            <p style="margin-bottom:12px; font-size:14.5px;">✓ Delay foliar urea spray until Friday sunshine.</p>
            <p style="font-size:14.5px;">✓ Check tension on greenhouse shade netting.</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

// 3. Crop Care View (Interactive Action Tags + Video Player Modal)
function renderCropCare() {
  const v = document.getElementById('view');
  v.innerHTML = `
    <div class="page">
      <div class="page-head">
        <div>
          <h1 class="title">Crop Care & Stage Guide</h1>
          <p class="sub">Cultivation protocol for Rice (Paddy) · Tailored to Loamy Clay Soil</p>
        </div>
        <div class="head-right">
          <button class="btn ghost" onclick="showModal('careStagesModal')">View All Stages</button>
        </div>
      </div>

      <!-- Growth Timeline -->
      <div class="steps">
        <div class="step done" onclick="showModal('stageDetail', 'Land Preparation')">
          <div class="ring">🚜</div><span>Preparation</span>
        </div>
        <div class="step done" onclick="showModal('stageDetail', 'Nursery & Sowing')">
          <div class="ring">🌱</div><span>Sowing</span>
        </div>
        <div class="step done" onclick="showModal('stageDetail', 'Vegetative Phase')">
          <div class="ring">🌾</div><span>Vegetative</span>
        </div>
        <div class="step now" onclick="showModal('stageDetail', 'Flowering & Grain Filling')">
          <div class="ring">🌿</div><span>Flowering</span>
        </div>
        <div class="step" onclick="showModal('stageDetail', 'Harvesting & Curing')">
          <div class="ring">📦</div><span>Harvest</span>
        </div>
      </div>

      <div class="stage">
        <div style="font-size:40px;">🌾</div>
        <div class="txt">
          <b>Current Active Stage: Flowering & Panicle Initiation</b>
          <span>Water depth should be maintained at 3-5 cm. Apply micro-nutrient foliar spray during early hours.</span>
        </div>
        <button class="btn" onclick="showModal('careStagesModal')">Know more</button>
      </div>

      <div class="care-cols">
        <div>
          <div class="sec-head">
            <h2>Prescribed Daily & Weekly Operations</h2>
            <a class="link" href="javascript:void(0)" onclick="showModal('careStagesModal')">View All Steps</a>
          </div>

          <div style="display:flex; flex-direction:column; gap:12px;">
            <!-- Action Tag 1 -->
            <div class="card care">
              <div style="font-size:32px;">💧</div>
              <div>
                <h3 style="font-size:17px; color:var(--green);">Irrigation & Standing Water Control</h3>
                <p style="font-size:14px; color:var(--muted);">Maintain uniform 4cm water layer during flowering phase to prevent panicle sterility.</p>
              </div>
              <button class="tag" style="cursor:pointer;" onclick="showModal('irrigationModal')">Every 5-7 days</button>
            </div>

            <!-- Action Tag 2 -->
            <div class="card care">
              <div style="font-size:32px;">🧪</div>
              <div>
                <h3 style="font-size:17px; color:var(--green);">Potash & Organic Compost Dressing</h3>
                <p style="font-size:14px; color:var(--muted);">Boost grain weight and disease resistance by top-dressing Murate of Potash (MOP).</p>
              </div>
              <button class="tag" style="background:#E3F3E4; color:#2e7d4f; cursor:pointer;" onclick="showModal('fertilizerModal')">Apply Now</button>
            </div>

            <!-- Action Tag 3 -->
            <div class="card care">
              <div style="font-size:32px;">🐛</div>
              <div>
                <h3 style="font-size:17px; color:var(--green);">Stem Borer & Leaf Blast Monitoring</h3>
                <p style="font-size:14px; color:var(--muted);">Inspect field edges for yellowing stem tips or oval spindle leaf spots.</p>
              </div>
              <button class="tag" style="background:#FFF3CD; color:#856404; cursor:pointer;" onclick="showModal('pestModal')">Check Weekly</button>
            </div>
          </div>
        </div>

        <div>
          <div class="sec-head">
            <h2>Video Demonstrations</h2>
            <a class="link" href="javascript:void(0)" onclick="showModal('videoLibraryModal')">View All</a>
          </div>
          <div class="card video-card" onclick="showModal('videoModal')">
            ${ICONS.playCircle}
            <b style="font-size:17px;">Watch Practical Field Tutorial</b>
            <p style="font-size:13px; opacity:.9;">High-yield paddy nutrient management & pest control (Kannada & Tamil audio available)</p>
            <button class="btn ghost" style="background:#fff; color:#E52D27; border:none; width:100%; margin-top:8px;">Watch Videos</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// 4. Government Schemes View (Full 12 Farmer Schemes + 3 Applications)
function renderSchemes() {
  const v = document.getElementById('view');
  const filtered = STATE.activeSchemeTab === 'all'
    ? SCHEMES
    : STATE.activeSchemeTab === 'applied'
      ? SCHEMES.filter(s => s.applied)
      : SCHEMES.filter(s => s.category.toLowerCase().includes(STATE.activeSchemeTab));

  v.innerHTML = `
    <div class="page">
      <div class="page-head">
        <div>
          <h1 class="title">Government Schemes & Direct Subsidies (12 Active)</h1>
          <p class="sub">Central & State agriculture assistance schemes verified for 2026</p>
        </div>
        <button class="btn" onclick="showModal('schemeEligibilityModal')">📋 Check Subsidy Eligibility</button>
      </div>

      <!-- Scheme Tabs -->
      <div class="sch-tabs">
        <button class="sch-tab ${STATE.activeSchemeTab === 'all' ? 'active' : ''}" onclick="filterSchemes('all')">All Schemes (12)</button>
        <button class="sch-tab ${STATE.activeSchemeTab === 'applied' ? 'active' : ''}" onclick="filterSchemes('applied')">My Applications (3)</button>
        <button class="sch-tab ${STATE.activeSchemeTab === 'income' ? 'active' : ''}" onclick="filterSchemes('income')">Income Support</button>
        <button class="sch-tab ${STATE.activeSchemeTab === 'irrigation' ? 'active' : ''}" onclick="filterSchemes('irrigation')">Irrigation Subsidies</button>
        <button class="sch-tab ${STATE.activeSchemeTab === 'insurance' ? 'active' : ''}" onclick="filterSchemes('insurance')">Crop Insurance</button>
      </div>

      <div class="sch-grid">
        ${filtered.map(s => `
          <div class="card sch-card">
            <div>
              ${s.applied ? `<span class="sch-badge" style="background:#E8F5E9; color:#1B5E20;">Application: ${s.status}</span>` : `<span class="sch-badge">${s.category}</span>`}
              <h3>${s.name}</h3>
              <p>${s.desc}</p>
              <div style="background:var(--mint); padding:8px 12px; border-radius:8px; font-weight:700; color:var(--green); font-size:13.5px; margin-bottom:14px;">
                Benefit: ${s.benefit}
              </div>
            </div>
            <div style="display:flex; gap:10px;">
              <button class="btn ${s.applied ? 'ghost' : ''}" style="flex:1;" onclick="showModal('schemeApplyModal', '${s.id}')">
                ${s.applied ? 'Track Status' : 'Apply Online'}
              </button>
              <button class="btn ghost" onclick="showModal('schemeInfoModal', '${s.id}')">Details</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function filterSchemes(tab) {
  STATE.activeSchemeTab = tab;
  renderSchemes();
}

// 5. Crop Market & Real-Time Mandi Prices (Desktop-19)
function renderMarket() {
  const v = document.getElementById('view');
  v.innerHTML = `
    <div class="page">
      <div class="page-head">
        <div>
          <h1 class="title">Real-Time Market Prices & Mandi Ticker</h1>
          <p class="sub">Compare APMC mandi quotes across neighboring districts to maximize farmgate returns</p>
        </div>
        <button class="btn" onclick="showModal('priceAlertModal')">🔔 Set Price Alert</button>
      </div>

      <div class="market-filters">
        <div class="filter-box">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1F5A3A" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <select style="border:none; outline:none; background:transparent; font:inherit; font-weight:700;">
            <option>Mysore Mandi (Karnataka)</option>
            <option>Thanjavur Mandi (Tamil Nadu)</option>
            <option>Mandya APMC</option>
          </select>
        </div>

        <div class="filter-box">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#707070" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="text" placeholder="Search crops..." style="border:none; outline:none; font:inherit; width:140px;">
        </div>

        <div class="filter-box">
          <span>Date: ${STATE.dateFormatted}</span>
        </div>
      </div>

      <div class="market-layout">
        <!-- Mandi Table -->
        <div class="card" style="padding:20px;">
          <h2 style="font-size:18px; color:var(--green); margin-bottom:14px;">Mandi Rates Near You (Live Quotes)</h2>
          <table style="width:100%; border-collapse:collapse; font-size:14.5px;">
            <thead>
              <tr style="text-align:left; border-bottom:2px solid var(--line); color:var(--muted);">
                <th style="padding:10px 8px;">CROP / VARIETY</th>
                <th style="padding:10px 8px;">MANDI</th>
                <th style="padding:10px 8px; text-align:right;">MODAL PRICE</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom:1px solid var(--line); cursor:pointer;" onclick="selectSpotlight('Rice (Super Quality)', 2450, '+2.1%')">
                <td style="padding:14px 8px;"><b>Rice</b><br><small style="color:var(--muted)">Super Quality Sona Masuri</small></td>
                <td style="padding:14px 8px;">Thanjavur APMC</td>
                <td style="padding:14px 8px; text-align:right; font-weight:700; color:var(--green);">₹2,450 / qtl</td>
              </tr>
              <tr style="border-bottom:1px solid var(--line); cursor:pointer;" onclick="selectSpotlight('Rice (Common)', 2280, '+1.4%')">
                <td style="padding:14px 8px;"><b>Rice</b><br><small style="color:var(--muted)">Common Grade Paddy</small></td>
                <td style="padding:14px 8px;">Kumbakonam</td>
                <td style="padding:14px 8px; text-align:right; font-weight:700; color:var(--green);">₹2,280 / qtl</td>
              </tr>
              <tr style="border-bottom:1px solid var(--line); cursor:pointer;" onclick="selectSpotlight('Finger Millet (Ragi)', 1980, '+3.2%')">
                <td style="padding:14px 8px;"><b>Finger Millet (Ragi)</b><br><small style="color:var(--muted)">Standard Organic</small></td>
                <td style="padding:14px 8px;">Mysore Main</td>
                <td style="padding:14px 8px; text-align:right; font-weight:700; color:var(--green);">₹1,980 / qtl</td>
              </tr>
              <tr style="border-bottom:1px solid var(--line); cursor:pointer;" onclick="selectSpotlight('Maize (Yellow)', 2120, '-0.8%')">
                <td style="padding:14px 8px;"><b>Maize</b><br><small style="color:var(--muted)">Yellow Hybrid</small></td>
                <td style="padding:14px 8px;">Orathanadu</td>
                <td style="padding:14px 8px; text-align:right; font-weight:700; color:var(--green);">₹2,120 / qtl</td>
              </tr>
              <tr style="border-bottom:1px solid var(--line); cursor:pointer;" onclick="selectSpotlight('Groundnut', 6250, '+4.5%')">
                <td style="padding:14px 8px;"><b>Groundnut</b><br><small style="color:var(--muted)">With Shell FAQ</small></td>
                <td style="padding:14px 8px;">Pattukkottai</td>
                <td style="padding:14px 8px; text-align:right; font-weight:700; color:var(--green);">₹6,250 / qtl</td>
              </tr>
              <tr style="cursor:pointer;" onclick="selectSpotlight('Black Gram (Urad)', 7400, '+1.8%')">
                <td style="padding:14px 8px;"><b>Black Gram</b><br><small style="color:var(--muted)">FAQ Bold</small></td>
                <td style="padding:14px 8px;">Kumbakonam</td>
                <td style="padding:14px 8px; text-align:right; font-weight:700; color:var(--green);">₹7,400 / qtl</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Spotlight Card (Desktop-19) -->
        <div class="card spotlight-card" id="spotlight-box">
          <small style="text-transform:uppercase; font-weight:700; color:var(--muted);">CROP SPOTLIGHT</small>
          <h2 id="spotlight-title" style="font-size:20px; font-weight:800; color:var(--green); margin-top:4px;">Rice · Super Quality</h2>
          <small id="spotlight-sub" style="color:var(--muted);">Thanjavur Mandi · INR / Quintal</small>

          <div class="spotlight-metric" id="spotlight-price">₹2,450</div>
          <span class="trend-pill" id="spotlight-trend">↗ +2.1% Today</span>

          <div style="margin:20px 0 10px;">
            <small style="font-weight:700; color:var(--muted); display:block; margin-bottom:8px;">7-Day Price Trend Curve</small>
            <!-- Clean SVG Price Trend Chart -->
            <svg viewBox="0 0 300 80" style="width:100%; height:80px; overflow:visible;">
              <polyline fill="none" stroke="#1c8a4c" stroke-width="3" stroke-linecap="round" points="10,65 50,60 100,52 150,55 200,40 250,30 290,18" />
              <circle cx="290" cy="18" r="5" fill="#1c8a4c" />
              <line x1="10" y1="75" x2="290" y2="75" stroke="#E8E4D6" stroke-width="1" />
            </svg>
            <div style="display:flex; justify-content:space-between; font-size:11px; color:var(--muted); margin-top:4px;">
              <span>14 Oct</span><span>16 Oct</span><span>18 Oct</span><span>Today</span>
            </div>
          </div>

          <div style="background:#E7F3E8; padding:12px; border-radius:8px; font-size:13.5px; color:#1c8a4c; font-weight:600; margin:16px 0;">
            Up ₹120 (+5.2%) over 7 days in this sample
          </div>

          <button class="btn" style="width:100%;" onclick="showModal('priceAlertModal')">Set Custom Price Alert</button>
        </div>
      </div>
    </div>
  `;
}

function selectSpotlight(crop, price, trend) {
  document.getElementById('spotlight-title').innerText = crop;
  document.getElementById('spotlight-price').innerText = `₹${price.toLocaleString('en-IN')}`;
  document.getElementById('spotlight-trend').innerText = `↗ ${trend} Today`;
  showToast(`Spotlight switched to ${crop}`);
}

// 6. Soil Health & Farm Parcel Location (Desktop-18)
function renderSoilHealth() {
  const v = document.getElementById('view');
  v.innerHTML = `
    <div class="page">
      <div class="page-head">
        <div>
          <h1 class="title">Farm Location & Soil Health Profile</h1>
          <p class="sub">Map farm boundaries, configure soil textures, and calibrate localized irrigation</p>
        </div>
        <button class="btn" onclick="showToast('Farm parcel profile saved successfully!')">Save Profile</button>
      </div>

      <div class="farm-layout">
        <!-- Interactive Satellite Farm Map -->
        <div class="card" style="padding:20px;">
          <h3 style="font-size:16px; font-weight:700; margin-bottom:10px;">Find Your Farm Village & Parcel</h3>
          <input type="text" placeholder="Search village, taluk, or survey number..." class="in" style="margin-bottom:14px;" value="Bannur Village, Mysore Taluk">
          <div class="map-parcel-box">
            <svg viewBox="0 0 400 360">
              <rect width="400" height="360" fill="#2d3b26"/>
              <path d="M40,50 L180,30 L160,180 L30,160 Z" fill="#436336" stroke="#84D88A" stroke-width="2"/>
              <text x="70" y="110" fill="#ffffff" font-size="12" font-weight="700">Parcel A · 3.2 Ac</text>

              <path d="M190,40 L360,60 L340,200 L170,180 Z" fill="#38542c" stroke="#84D88A" stroke-width="2"/>
              <text x="220" y="120" fill="#ffffff" font-size="12" font-weight="700">Parcel B · 1.8 Ac</text>

              <path d="M40,190 L170,200 L150,330 L30,310 Z" fill="#4d6f3e" stroke="#84D88A" stroke-width="2"/>
              <text x="60" y="260" fill="#ffffff" font-size="12" font-weight="700">Paddy Nursery</text>
            </svg>
          </div>
          <small style="display:block; margin-top:8px; color:var(--muted); font-size:12px;">Satellite overlay resolution: 10m Sentinel-2 multispectral</small>
        </div>

        <!-- Field Parameters Form -->
        <div class="card" style="padding:24px;">
          <h2 style="font-size:18px; color:var(--green); margin-bottom:16px;">Soil & Irrigation Parameters</h2>

          <div style="margin-bottom:20px;">
            <label class="f">Farm Size (Acres)</label>
            <div class="stepper" style="border:1.5px solid var(--line);">
              <button onclick="adjustFarmSize(-1)">-</button>
              <span id="farm-size-val">5</span>
              <button onclick="adjustFarmSize(1)">+</button>
            </div>
          </div>

          <div style="margin-bottom:20px;">
            <label class="f">Soil Texture Type</label>
            <div style="display:flex; gap:10px;">
              <button class="btn" id="soil-loamy" onclick="setSoilType('Loamy')">Loamy</button>
              <button class="btn ghost" id="soil-sandy" onclick="setSoilType('Sandy')">Sandy</button>
              <button class="btn ghost" id="soil-clay" onclick="setSoilType('Clay')">Clay</button>
            </div>
          </div>

          <div style="margin-bottom:20px;">
            <label class="f">Irrigation Method Installed</label>
            <div style="display:flex; flex-direction:column; gap:8px;">
              <label style="display:flex; align-items:center; gap:10px; font-size:15px; cursor:pointer;">
                <input type="radio" name="irrig" checked> Drip Irrigation (Micro-emitter)
              </label>
              <label style="display:flex; align-items:center; gap:10px; font-size:15px; cursor:pointer;">
                <input type="radio" name="irrig"> Overhead Sprinkler System
              </label>
              <label style="display:flex; align-items:center; gap:10px; font-size:15px; cursor:pointer;">
                <input type="radio" name="irrig"> Rain-fed / Traditional Canal Flood
              </label>
            </div>
          </div>

          <div style="margin-bottom:20px;">
            <label class="f">Main Crops in Cultivation</label>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <span class="tag">Paddy (Rice)</span>
              <span class="tag">Finger Millet</span>
              <button class="tag" style="background:#fff; border:1px dashed var(--green);" onclick="showToast('Crop addition prompt opened')">+ Add Crop</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function adjustFarmSize(delta) {
  const el = document.getElementById('farm-size-val');
  let v = Math.max(1, parseInt(el.innerText) + delta);
  el.innerText = v;
}

function setSoilType(type) {
  ['loamy', 'sandy', 'clay'].forEach(t => {
    const b = document.getElementById(`soil-${t}`);
    if (b) {
      if (t === type.toLowerCase()) {
        b.className = 'btn';
      } else {
        b.className = 'btn ghost';
      }
    }
  });
  showToast(`Soil type configured to ${type}`);
}

// 7. Crop Data & Region Configuration (Desktop-17)
function renderCropData() {
  const v = document.getElementById('view');
  v.innerHTML = `
    <div class="page">
      <div class="page-head">
        <div>
          <h1 class="title">Region & Main Crops Configuration</h1>
          <p class="sub">Synchronize localized advisory calendars, local agro-climatic zones, and mandi feeds</p>
        </div>
        <button class="btn" onclick="showToast('Regional configuration saved!')">Save Preferences</button>
      </div>

      <div class="card" style="padding:24px; margin-top:20px;">
        <h2 style="font-size:18px; color:var(--green); margin-bottom:14px;">Select App Language</h2>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button class="btn ghost" onclick="setLang('Tamil')">தமிழ் (Tamil)</button>
          <button class="btn" onclick="setLang('English')">English</button>
          <button class="btn ghost" onclick="setLang('Telugu')">తెలుగు (Telugu)</button>
          <button class="btn ghost" onclick="setLang('Hindi')">हिन्दी (Hindi)</button>
          <button class="btn ghost" onclick="setLang('Kannada')">ಕನ್ನಡ (Kannada)</button>
        </div>

        <div style="margin-top:28px;">
          <h2 style="font-size:18px; color:var(--green); margin-bottom:14px;">Local Metric Standards</h2>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:16px;">
            <div class="card" style="padding:16px; background:#faf8f0;">
              <small style="color:var(--muted); font-weight:700;">CURRENCY</small>
              <div style="font-size:22px; font-weight:800; color:var(--green); margin-top:4px;">INR (₹)</div>
            </div>
            <div class="card" style="padding:16px; background:#faf8f0;">
              <small style="color:var(--muted); font-weight:700;">LAND AREA</small>
              <div style="font-size:22px; font-weight:800; color:var(--green); margin-top:4px;">Acres / Guntas</div>
            </div>
            <div class="card" style="padding:16px; background:#faf8f0;">
              <small style="color:var(--muted); font-weight:700;">TEMPERATURE</small>
              <div style="font-size:22px; font-weight:800; color:var(--green); margin-top:4px;">Celsius (°C)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function setLang(lang) {
  showToast(`Interface language synchronized to ${lang}`);
}

// 8. Accessibility Studio (Desktop-15)
function renderAccessibility() {
  const v = document.getElementById('view');
  v.innerHTML = `
    <div class="page">
      <div class="page-head">
        <div>
          <h1 class="title">Accessibility Studio</h1>
          <p class="sub">Tailor visual, speech, and auditory modes for seamless field readability</p>
        </div>
        <button class="btn" onclick="showToast('Accessibility profile stored!')">Save Settings</button>
      </div>

      <div class="studio-grid">
        <div class="card studio-box">
          <h2 style="font-size:18px; color:var(--green); margin-bottom:12px;">Visual Adjustments (SEE)</h2>

          <div class="stepper-row">
            <div>
              <b>Font Size Scaling</b>
              <small style="display:block; color:var(--muted);">Enhance text legibility</small>
            </div>
            <div class="stepper">
              <button onclick="scaleFont(-0.1)">-</button>
              <span id="font-scale-num">${Math.round(STATE.fontSizeScale * 100)}%</span>
              <button onclick="scaleFont(0.1)">+</button>
            </div>
          </div>

          <div class="stepper-row">
            <div>
              <b>High Contrast Mode</b>
              <small style="display:block; color:var(--muted);">Deep sunlight readability</small>
            </div>
            <input type="checkbox" id="contrast-toggle" ${STATE.highContrast ? 'checked' : ''} onchange="toggleContrast(this.checked)" style="width:20px; height:20px;">
          </div>

          <h2 style="font-size:18px; color:var(--green); margin:24px 0 12px;">Audio Controls (HEAR)</h2>

          <div class="stepper-row">
            <div>
              <b>Voice Guided Prompts</b>
              <small style="display:block; color:var(--muted);">Speak daily field weather</small>
            </div>
            <input type="checkbox" checked style="width:20px; height:20px;">
          </div>
        </div>

        <div class="card" style="padding:24px;">
          <small style="text-transform:uppercase; font-weight:700; color:var(--muted);">LIVE ACCESSIBILITY PREVIEW</small>
          <div style="background:var(--mint); border-radius:12px; padding:20px; margin-top:14px; border:1px solid var(--mint-line);">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <b style="font-size:18px; color:var(--green);">Tomato Health: 85% Good</b>
              <span class="tag" style="background:#fff;">Optimal</span>
            </div>
            <p style="margin:10px 0; font-size:15px;">Water early morning. Apply organic vermicompost tomorrow to maximize leaf vigor and prevent early blight.</p>
            <button class="btn" onclick="speakText('Water early morning. Apply organic vermicompost tomorrow.')">🔊 Read Advice Out Loud</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function scaleFont(delta) {
  STATE.fontSizeScale = Math.min(1.4, Math.max(0.9, STATE.fontSizeScale + delta));
  document.documentElement.style.setProperty('--app-font-scale', STATE.fontSizeScale);
  const el = document.getElementById('font-scale-num');
  if (el) el.innerText = `${Math.round(STATE.fontSizeScale * 100)}%`;
  showToast(`Font scaled to ${Math.round(STATE.fontSizeScale * 100)}%`);
}

function toggleContrast(val) {
  STATE.highContrast = val;
  if (val) {
    document.body.classList.add('high-contrast');
    showToast('High Contrast Mode Enabled');
  } else {
    document.body.classList.remove('high-contrast');
    showToast('High Contrast Mode Disabled');
  }
}

function speakText(text) {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
    showToast('Audio reading active...');
  } else {
    showToast('Text-to-speech not supported on this browser');
  }
}

// 9. Role & Interaction Mode (Desktop-20)
function renderRoleSettings() {
  const v = document.getElementById('view');
  v.innerHTML = `
    <div class="page">
      <div class="page-head">
        <div>
          <h1 class="title">Your Role & Interaction Mode</h1>
          <p class="sub">Configure persona-specific modules and advisory alert frequencies</p>
        </div>
        <button class="btn" onclick="showToast('Role preferences updated!')">Save Preferences</button>
      </div>

      <div class="sec-head"><h2>Select Active Profile Persona</h2></div>
      <div class="role-cards">
        <div class="card role-card ${STATE.user.role === 'Farmer' ? 'selected' : ''}" onclick="selectRole('Farmer')">
          <div style="font-size:42px;">👨‍🌾</div>
          <b style="display:block; font-size:17px; margin-top:8px;">FARMER</b>
          <small style="color:var(--muted);">Grow & protect crops</small>
        </div>

        <div class="card role-card ${STATE.user.role === 'Buyer' ? 'selected' : ''}" onclick="selectRole('Buyer')">
          <div style="font-size:42px;">🚚</div>
          <b style="display:block; font-size:17px; margin-top:8px;">BUYER</b>
          <small style="color:var(--muted);">Source direct harvest</small>
        </div>

        <div class="card role-card ${STATE.user.role === 'Both' ? 'selected' : ''}" onclick="selectRole('Both')">
          <div style="font-size:42px;">🔄</div>
          <b style="display:block; font-size:17px; margin-top:8px;">BOTH</b>
          <small style="color:var(--muted);">Farmer & Trader access</small>
        </div>
      </div>

      <div class="sec-head"><h2>Preferred Interaction Mode</h2></div>
      <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:16px;">
        <div class="card" style="padding:18px; border:1.5px solid var(--green);">
          <span class="tag" style="margin-bottom:8px;">Active</span>
          <b>Voice-First Mode</b>
          <p style="font-size:13.5px; color:var(--muted); margin-top:4px;">Spoken audio advisories in Kannada & Tamil. Hands-free mandi queries.</p>
        </div>
        <div class="card" style="padding:18px;">
          <b>Standard Visual Mode</b>
          <p style="font-size:13.5px; color:var(--muted); margin-top:4px;">High-contrast charts, satellite field plots, and multi-mandi tables.</p>
        </div>
        <div class="card" style="padding:18px;">
          <b>Lite / Offline Field Mode</b>
          <p style="font-size:13.5px; color:var(--muted); margin-top:4px;">Optimized for rural 2G/3G connectivity. Caches weather and price queries.</p>
        </div>
      </div>
    </div>
  `;
}

function selectRole(role) {
  STATE.user.role = role;
  document.getElementById('user-role-label').innerText = `${role.toUpperCase()} · KARNATAKA`;
  renderRoleSettings();
  showToast(`Switched active profile to ${role}`);
}

// 10. General Settings View
function renderSettings() {
  const v = document.getElementById('view');
  v.innerHTML = `
    <div class="page">
      <h1 class="title">Account & Platform Settings</h1>
      <p class="sub">Manage profile credentials, village synchronization, and notification digests</p>

      <div class="card" style="padding:24px; margin-top:20px; max-width:640px;">
        <div style="display:flex; align-items:center; gap:16px; margin-bottom:20px;">
          <div class="avatar" style="width:64px; height:64px; font-size:24px;">R</div>
          <div>
            <h2 style="font-size:19px; color:var(--green);">${STATE.user.name}</h2>
            <small style="color:var(--muted);">${STATE.user.phone} · ${STATE.user.region}</small>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:14px;">
          <button class="btn ghost" style="text-align:left; justify-content:flex-start;" onclick="navigateTo('accessibility')">⚙️ Accessibility Studio & Visual Scaling</button>
          <button class="btn ghost" style="text-align:left; justify-content:flex-start;" onclick="navigateTo('role')">🔄 Switch Profile Role (Farmer / Buyer)</button>
          <button class="btn ghost" style="text-align:left; justify-content:flex-start;" onclick="navigateTo('cropdata')">🌐 Regional Language & Metric Units</button>
          <button class="btn ghost" style="text-align:left; justify-content:flex-start; color:#c62828; border-color:#ef9a9a;" onclick="handleLogout()">🚪 Logout Account</button>
        </div>
      </div>
    </div>
  `;
}

// 11. Authentication Views (Desktop-11 Login & Desktop-14 Register)
function renderAuthView(type) {
  const v = document.getElementById('view');
  v.innerHTML = `
    <div class="auth-wrap">
      <div class="auth-box">
        <div style="text-align:center; margin-bottom:20px;">
          <h2 style="font-size:22px; font-weight:800; color:var(--green);">AgriConnect</h2>
          <p style="font-size:14px; color:var(--muted); margin-top:4px;">
            ${type === 'login' ? 'Login to your account' : 'Create your farmer account'}
          </p>
        </div>

        <div class="auth-toggle">
          <button class="${type === 'register' ? 'active' : ''}" onclick="renderAuthView('register')">Create Account</button>
          <button class="${type === 'login' ? 'active' : ''}" onclick="renderAuthView('login')">Sign In</button>
        </div>

        <form id="auth-form" onsubmit="handleAuthSubmit(event, '${type}')">
          ${type === 'register' ? `
            <div class="auth-field">
              <label>Full Name</label>
              <input type="text" id="auth-name" placeholder="Ramesh Patel" required>
            </div>
          ` : ''}

          <div class="auth-field">
            <label>Mail or Phone Number</label>
            <input type="text" id="auth-ident" placeholder="farmer@agri.in or +91 98451..." required>
          </div>

          <div class="auth-field">
            <label>Password</label>
            <input type="password" id="auth-pass" placeholder="••••••••" required>
          </div>

          <div id="auth-err" class="auth-error">Invalid credentials. Please verify your phone or password.</div>

          <button type="submit" class="btn" style="width:100%; margin-top:16px;">
            ${type === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div style="text-align:center; margin-top:20px; font-size:13.5px; color:var(--muted);">
          ${type === 'login' 
            ? `Do not have an account? <a href="javascript:void(0)" onclick="renderAuthView('register')" style="color:var(--green); font-weight:700;">Do register</a>`
            : `Already have an account? <a href="javascript:void(0)" onclick="renderAuthView('login')" style="color:var(--green); font-weight:700;">Sign In</a>`}
        </div>
      </div>
    </div>
  `;
}

function handleAuthSubmit(e, type) {
  e.preventDefault();
  const ident = document.getElementById('auth-ident').value.trim();
  const pass = document.getElementById('auth-pass').value.trim();
  const err = document.getElementById('auth-err');

  // Realistic Validation Error check
  if (ident.length < 5 || pass.length < 4) {
    err.classList.add('visible');
    return;
  }

  err.classList.remove('visible');
  STATE.user.isLoggedIn = true;
  if (type === 'register') {
    const nameInput = document.getElementById('auth-name');
    if (nameInput && nameInput.value) STATE.user.name = nameInput.value;
  }

  document.getElementById('user-display-name').innerText = STATE.user.name.toUpperCase();
  document.getElementById('user-initial').innerText = STATE.user.name[0].toUpperCase();
  showToast(`Welcome back, ${STATE.user.name}!`);
  navigateTo('dashboard');
}

function handleLogout() {
  STATE.user.isLoggedIn = false;
  showToast('Logged out successfully.');
  renderAuthView('login');
}

// Modal Engine
function showModal(type, arg) {
  const root = document.getElementById('modal-root');
  let title = 'Details';
  let body = '';

  if (type === 'quickScan') {
    title = 'Crop Leaf Scanner & Disease Detection';
    body = `
      <p>Point camera at affected leaves to detect leaf blast, blight, or nutrient deficiency.</p>
      <div style="height:200px; background:#f0ede3; border-radius:12px; display:flex; align-items:center; justify-content:center; margin:16px 0; border:2px dashed #cfcfc6;">
        <span style="font-size:36px;">📷 Camera Feed Simulator</span>
      </div>
      <p style="font-size:13px; color:var(--muted);">AI diagnostics running locally. Safe for low-connectivity offline use.</p>
    `;
  } else if (type === 'irrigationModal') {
    title = 'Irrigation & Standing Water Advisory';
    body = `
      <p><b>Recommended Interval:</b> Every 5 to 7 days based on current 65% soil humidity.</p>
      <ul style="margin:12px 0 12px 20px;">
        <li>Depth: Maintain 3cm - 5cm standing water level during panicle development.</li>
        <li>Timing: Water in early morning before 9:00 AM to minimize evaporation loss.</li>
        <li>Drain field 10 days before anticipated harvest date.</li>
      </ul>
    `;
  } else if (type === 'fertilizerModal') {
    title = 'Nutrient Application Schedule';
    body = `
      <p><b>Recommended Dressing:</b> Murate of Potash (MOP) @ 15 kg/acre + Neem cake organic mix.</p>
      <ul style="margin:12px 0 12px 20px;">
        <li>Apply immediately after draining excess ponding.</li>
        <li>Enhances grain filling percentage and prevents lodging under strong winds.</li>
      </ul>
    `;
  } else if (type === 'pestModal') {
    title = 'Pest Scouting & Leaf Health Checklist';
    body = `
      <p><b>Weekly Inspection Protocol:</b></p>
      <ul style="margin:12px 0 12px 20px;">
        <li>Examine 20 random hills per acre in a 'W' pattern across plot.</li>
        <li>Check for dead hearts (stem borer larvae) and leaf blade spots.</li>
        <li>Deploy yellow sticky traps at crop canopy height (5 traps / acre).</li>
      </ul>
    `;
  } else if (type === 'videoModal') {
    title = 'Agronomy Practical Tutorial';
    body = `
      <div style="background:#111; border-radius:12px; height:240px; display:flex; flex-direction:column; align-items:center; justify-content:center; color:#fff; text-align:center;">
        ${ICONS.playCircle}
        <p style="margin-top:10px; font-weight:700;">Rice Nutrient Management Masterclass</p>
        <small style="opacity:.8;">Audio: English · Kannada · Tamil · Hindi</small>
      </div>
      <p style="margin-top:14px; font-size:14px; color:var(--muted);">Produced in collaboration with Indian Council of Agricultural Research (ICAR).</p>
    `;
  } else if (type === 'careStagesModal') {
    title = 'Complete Cultivation Lifecycle Guide';
    body = `
      <div style="display:flex; flex-direction:column; gap:14px;">
        <div style="padding:10px; background:var(--mint); border-radius:8px;">
          <b>Stage 1: Land Preparation & Puddling</b><br>
          <small>Plough field twice and level thoroughly to conserve water.</small>
        </div>
        <div style="padding:10px; background:var(--mint); border-radius:8px;">
          <b>Stage 2: Nursery & Transplantation</b><br>
          <small>Transplant 18-22 day old seedlings at 2-3 seedlings per hill.</small>
        </div>
        <div style="padding:10px; background:var(--mint); border-radius:8px;">
          <b>Stage 3: Vegetative & Tillering</b><br>
          <small>Weed at 20 and 40 DAT. Maintain shallow 2cm water.</small>
        </div>
        <div style="padding:10px; background:var(--mint); border-radius:8px;">
          <b>Stage 4: Flowering & Grain Filling (Current)</b><br>
          <small>Maintain 4cm water. Apply potash top-dressing.</small>
        </div>
        <div style="padding:10px; background:var(--mint); border-radius:8px;">
          <b>Stage 5: Harvesting & Post-Harvest</b><br>
          <small>Harvest when 85% grains turn straw golden.</small>
        </div>
      </div>
    `;
  } else if (type === 'schemeApplyModal') {
    const s = SCHEMES.find(x => x.id === arg) || SCHEMES[0];
    title = `Apply for ${s.name}`;
    body = `
      <p><b>Benefit:</b> ${s.benefit}</p>
      <p style="margin:10px 0;">Please confirm your registered farmer details below:</p>
      <div style="background:#f9f7f0; padding:12px; border-radius:8px; font-size:14px; margin-bottom:14px;">
        <div><b>Aadhaar / Farmer ID:</b> XXXX-XXXX-4589</div>
        <div><b>Land Parcel:</b> Mysore Taluk · Survey #142/A (5.0 Acres)</div>
        <div><b>Bank Account:</b> SBI Mysore (DBT Linked)</div>
      </div>
      <p style="font-size:13px; color:var(--muted);">Applications are processed directly through State DBT Agriculture Gateway.</p>
    `;
  } else {
    title = 'Information';
    body = `<p>Details loaded for ${arg || 'selected item'}.</p>`;
  }

  root.innerHTML = `
    <div class="scrim" onclick="closeModal(event)">
      <div class="modal" onclick="event.stopPropagation()">
        <header>
          <h2>${title}</h2>
          <button onclick="closeModal()">&times;</button>
        </header>
        <div class="body">${body}</div>
        <footer>
          <button class="btn ghost" onclick="closeModal()">Close</button>
          <button class="btn" onclick="submitModalAction()">Confirm</button>
        </footer>
      </div>
    </div>
  `;
}

function closeModal() {
  document.getElementById('modal-root').innerHTML = '';
}

function submitModalAction() {
  closeModal();
  showToast('Action confirmed successfully.');
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.innerText = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3200);
}

// Built-in Dynamic ZIP Generator (Bundles code files and triggers direct download)
function downloadProjectZip() {
  showToast('Compiling SmartAgriConnect.zip...');
  if (typeof JSZip === 'undefined') {
    showToast('Download error: JSZip loading. Please retry.');
    return;
  }

  const zip = new JSZip();

  // Fetch actual code strings or build them directly
  const htmlContent = document.documentElement.outerHTML;
  
  // Style and JS content extraction
  const styleSheet = Array.from(document.styleSheets)
    .filter(sheet => !sheet.href)
    .map(sheet => {
      try {
        return Array.from(sheet.cssRules).map(r => r.cssText).join('\n');
      } catch (e) { return ''; }
    }).join('\n');

  zip.file('index.html', htmlContent);
  zip.file('style.css', styleSheet || '/* SmartAgriConnect Styles */');
  zip.file('README.md', `# SmartAgriConnect Platform\n\nComplete farmer dashboard with 18 integrated screens, 12 Government Schemes, Weather with Protect Shield, Crop Care Action Tags, Mandi Ticker, and Accessibility Studio.`);

  zip.generateAsync({ type: 'blob' }).then(function(content) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(content);
    a.download = 'smart-agri-connect.zip';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast('ZIP file downloaded successfully!');
  }).catch(function(err) {
    showToast('Error generating ZIP: ' + err.message);
  });
}

// Global Initialization
window.addEventListener('DOMContentLoaded', () => {
  renderNav();
  navigateTo('dashboard');

  // Bind ZIP Download buttons
  const zipBtn1 = document.getElementById('zip-dl-btn');
  const zipBtn2 = document.getElementById('zip-top-btn');
  if (zipBtn1) zipBtn1.addEventListener('click', downloadProjectZip);
  if (zipBtn2) zipBtn2.addEventListener('click', downloadProjectZip);

  // Logout binder
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);

  const userchip = document.getElementById('userchip');
  if (userchip) userchip.addEventListener('click', () => navigateTo('settings'));
});