/* =========================================================
   MedHub AI — Local MBBS Study Hub Logic
   Zero dependencies · localStorage persistence · PWA ready
   ========================================================= */

(() => {
  'use strict';

  const DATA = window.MEDHUB_DATA;
  const STORE_KEY = 'medhub-ai-state-v1';

  const defaultState = {
    view: 'home',
    geminiKey: '',
    geminiModel: 'gemini-2.5-flash',
    aiMode: 'explain',
    activeThreadId: null,
    threads: [],
    activePlateId: 'heart',
    customResources: [],
    customCards: [],
    cardRatings: {}, // id -> 'again'|'good'|'easy'
    quizStats: { answered: 0, correct: 0 },
    syllabusDone: {},
    dailyGoal: 120,
    studyLog: { date: new Date().toDateString(), minutes: 0 }
  };

  let state = loadState();
  let toastTimer = null;
  let pearlIdx = 0;

  // Atlas transient state
  let atlasMode = 'learn'; // 'learn' | 'spotter'
  let pinsVisible = true;
  let selectedStructId = null;
  let spotterQueue = [];
  let spotterTarget = null;
  let spotterScore = { hit: 0, total: 0 };

  // Flashcards transient state
  let fcSubject = 'All';
  let fcIndex = 0;

  // Quiz transient state
  let quizSubject = 'All';
  let quizIndex = 0;
  let quizAnsweredCurrent = false;
  let quizSession = { score: 0, total: 0 };

  // Timer transient state
  let timerSeconds = 25 * 60;
  let timerPresetMins = 25;
  let timerInterval = null;
  let timerRunning = false;

  /* ---------------- Persistence ---------------- */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      const merged = Object.assign(structuredClone(defaultState), parsed);
      const today = new Date().toDateString();
      if (!merged.studyLog || merged.studyLog.date !== today) {
        merged.studyLog = { date: today, minutes: 0 };
      }
      return merged;
    } catch (_) {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  /* ---------------- Helpers ---------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url) {
    if (!url) return '';
    try {
      const u = new URL(url, window.location.href);
      return (u.protocol === 'https:' || u.protocol === 'http:') ? u.href : '';
    } catch (_) {
      return '';
    }
  }

  function renderMarkdown(md) {
    const escaped = esc(md);
    const lines = escaped.split('\n');
    const out = [];
    let inList = false;

    for (const rawLine of lines) {
      const line = rawLine.trim();
      const fmt = (s) => s
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>')
        .replace(/`([^`]+)`/g, '<code>$1</code>');

      if (/^[-•]\s+/.test(line)) {
        if (!inList) { out.push('<ul>'); inList = true; }
        out.push(`<li>${fmt(line.replace(/^[-•]\s+/, ''))}</li>`);
      } else if (/^\d+\.\s+/.test(line)) {
        if (!inList) { out.push('<ul>'); inList = true; }
        out.push(`<li>${fmt(line)}</li>`);
      } else {
        if (inList) { out.push('</ul>'); inList = false; }
        if (/^###\s+/.test(line)) {
          out.push(`<h4>${fmt(line.replace(/^###\s+/, ''))}</h4>`);
        } else if (/^##\s+/.test(line)) {
          out.push(`<h3>${fmt(line.replace(/^##\s+/, ''))}</h3>`);
        } else if (line.length > 0) {
          out.push(`<p>${fmt(line)}</p>`);
        }
      }
    }
    if (inList) out.push('</ul>');
    return out.join('');
  }

  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  /* ---------------- Theme / Color Scheme ---------------- */
  function getStoredScheme() {
    try { return localStorage.getItem('medhub-color-scheme') || 'system'; }
    catch (_) { return 'system'; }
  }

  function applyColorScheme(mode) {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (mode === 'light' || mode === 'dark') {
      meta.content = mode;
      try { localStorage.setItem('medhub-color-scheme', mode); } catch (_) {}
    } else {
      meta.content = 'light dark';
      try { localStorage.removeItem('medhub-color-scheme'); } catch (_) {}
    }
    const sel = $('#themeSelect');
    if (sel) sel.value = mode;
  }

  function toggleThemeQuick() {
    const current = getStoredScheme();
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const resolved = current === 'system' ? (systemDark ? 'dark' : 'light') : current;
    const next = resolved === 'dark' ? 'light' : 'dark';
    const matchesSystem = (next === 'dark') === systemDark;
    applyColorScheme(matchesSystem ? 'system' : next);
  }

  window.addEventListener('storage', (e) => {
    if (e.key === 'medhub-color-scheme') {
      applyColorScheme(e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : 'system');
    }
  });

  /* ---------------- Dialog Light-Dismiss Fallback (Safari) ---------------- */
  function setupDialogFallbacks() {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of $$('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => { pressedOutside = isOutside(e, dialog); });
      dialog.addEventListener('pointerup', (e) => { if (pressedOutside && isOutside(e, dialog)) dialog.close(); });
    }
  }

  /* ---------------- Navigation & Mobile Drawer ---------------- */
  function switchView(viewId) {
    state.view = viewId;
    saveState();

    $$('.view').forEach((v) => v.classList.toggle('active', v.id === `view-${viewId}`));
    $$('.nav-item[data-view]').forEach((btn) => {
      const active = btn.dataset.view === viewId;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-current', active ? 'page' : 'false');
    });

    closeMobileDrawer();
    if (viewId === 'home') renderHomeMetrics();
    if (viewId === 'anatomy') renderAnatomyPlate(state.activePlateId);
    if (viewId === 'tutor') renderTutor();
    if (viewId === 'resources') renderResources();
    if (viewId === 'flashcards') renderFlashcards();
    if (viewId === 'quiz') renderQuiz();
    if (viewId === 'mnemonics') renderMnemonics();
    if (viewId === 'planner') renderPlanner();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openMobileDrawer() {
    $('#sidebar').classList.add('open');
    $('#sidebarBackdrop').hidden = false;
    $('#openNavBtn').setAttribute('aria-expanded', 'true');
  }

  function closeMobileDrawer() {
    $('#sidebar').classList.remove('open');
    $('#sidebarBackdrop').hidden = true;
    $('#openNavBtn').setAttribute('aria-expanded', 'false');
  }

  /* ---------------- Home View ---------------- */
  function renderHomeMetrics() {
    const allCards = getAllCards();
    const mastered = allCards.filter((c) => state.cardRatings[c.id] === 'easy').length;
    $('#metricCards').textContent = `${mastered} / ${allCards.length}`;

    if (state.quizStats.answered > 0) {
      const pct = Math.round((state.quizStats.correct / state.quizStats.answered) * 100);
      $('#metricQuiz').textContent = `${pct}%`;
      $('#metricQuizSub').textContent = `${state.quizStats.correct}/${state.quizStats.answered} answered correctly`;
    } else {
      $('#metricQuiz').textContent = '—';
      $('#metricQuizSub').textContent = 'Start an MCQ drill';
    }

    const totalStructures = DATA.anatomyPlates.reduce((sum, p) => sum + p.structures.length, 0);
    $('#homeAnatomyMeta').textContent = `${totalStructures} clickable structures`;

    updateGoalUI();
    renderHomePearl();
  }

  function renderHomePearl() {
    const pearl = DATA.pearls[pearlIdx % DATA.pearls.length];
    $('#homePearlBox').innerHTML = `
      <span class="pearl-tag">${esc(pearl.tag)}</span>
      <h3>${esc(pearl.title)}</h3>
      <p>${esc(pearl.text)}</p>
    `;
  }

  function updateGoalUI() {
    const mins = state.studyLog.minutes || 0;
    const goal = Math.max(15, Number(state.dailyGoal) || 120);
    const pct = Math.min(100, Math.round((mins / goal) * 100));
    $('#sidebarGoalLabel').textContent = `${mins} / ${goal}m`;
    $('#sidebarGoalFill').style.width = `${pct}%`;
    $('#sidebarGoalTrack').setAttribute('aria-valuemax', String(goal));
    $('#sidebarGoalTrack').setAttribute('aria-valuenow', String(mins));
    $('#metricMinutes').textContent = `${mins} min`;
  }

  /* ---------------- Interactive Anatomy Atlas ---------------- */
  function renderPlateTabs() {
    const container = $('#plateTabs');
    container.innerHTML = DATA.anatomyPlates.map((p) => `
      <button type="button" role="tab" class="plate-tab ${p.id === state.activePlateId ? 'active' : ''}"
        aria-selected="${p.id === state.activePlateId}" data-plate="${p.id}">
        <span>${esc(p.shortTitle)}</span>
      </button>
    `).join('');

    $$('.plate-tab', container).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activePlateId = btn.dataset.plate;
        selectedStructId = null;
        saveState();
        renderAnatomyPlate(state.activePlateId);
      });
    });
  }

  function renderAnatomyPlate(plateId) {
    const plate = DATA.anatomyPlates.find((p) => p.id === plateId) || DATA.anatomyPlates[0];
    state.activePlateId = plate.id;
    renderPlateTabs();

    $('#plateSystemLabel').textContent = plate.system;
    $('#plateTitle').textContent = plate.title;

    const imgFrame = $('#diagramFrame');
    const svgFrame = $('#svgDiagramFrame');

    if (plate.type === 'image') {
      imgFrame.hidden = false;
      svgFrame.hidden = true;
      const img = $('#plateImage');
      if (img.getAttribute('src') !== plate.image) {
        img.src = plate.image;
      }
      img.alt = plate.alt;

      const pinLayer = $('#pinLayer');
      pinLayer.classList.toggle('pins-hidden', !pinsVisible);
      pinLayer.innerHTML = plate.structures.map((s) => `
        <button type="button"
          class="hotspot-pin ${selectedStructId === s.id ? 'selected' : ''}"
          style="left:${s.x}%; top:${s.y}%;"
          data-struct="${s.id}"
          aria-label="${atlasMode === 'spotter' ? `Pin ${s.num}` : `${s.num}. ${s.name}`}"
          title="${atlasMode === 'spotter' ? `Pin ${s.num}` : s.name}">
          ${s.num}
        </button>
      `).join('');

      $$('.hotspot-pin', pinLayer).forEach((pin) => {
        pin.addEventListener('click', () => handleStructurePick(plate, pin.dataset.struct, pin));
      });
    } else {
      imgFrame.hidden = true;
      svgFrame.hidden = false;
      renderBrachialPlexusSVG(svgFrame, plate);
    }

    // Legend chips (hide names in spotter mode!)
    const legend = $('#structureLegend');
    legend.innerHTML = plate.structures.map((s) => `
      <button type="button" class="struct-chip ${selectedStructId === s.id ? 'selected' : ''}" data-struct="${s.id}">
        <span class="chip-num">${s.num}</span>
        <span>${atlasMode === 'spotter' ? `Structure ${s.num}` : esc(s.name)}</span>
      </button>
    `).join('');

    $$('.struct-chip', legend).forEach((chip) => {
      chip.addEventListener('click', () => handleStructurePick(plate, chip.dataset.struct, null));
    });

    // Spotter banner
    $('#spotterBanner').hidden = atlasMode !== 'spotter';
    if (atlasMode === 'spotter') {
      if (!spotterTarget || !plate.structures.some((s) => s.id === spotterTarget.id)) {
        resetSpotter(plate);
      }
      $('#spotterTarget').textContent = spotterTarget ? spotterTarget.name : 'Complete!';
      $('#spotterScore').textContent = `${spotterScore.hit}/${spotterScore.total}`;
    }

    if (selectedStructId) {
      const st = plate.structures.find((s) => s.id === selectedStructId);
      if (st) renderInspector(plate, st);
      else clearInspector();
    } else {
      // Auto-select first structure in learn mode for immediate richness
      if (atlasMode === 'learn' && plate.structures.length) {
        selectedStructId = plate.structures[0].id;
        updateSelectedPinHighlight(selectedStructId);
        renderInspector(plate, plate.structures[0]);
      } else {
        clearInspector();
      }
    }
  }

  function renderBrachialPlexusSVG(container, plate) {
    const sel = (id) => selectedStructId === id ? 'stroke="#B43E3E" stroke-width="3.2"' : 'stroke="#FFFFFF" stroke-width="1.5"';
    const isSpot = atlasMode === 'spotter';
    const lbl = (num, name, sub) => isSpot
      ? { top: `Pin #${num}`, bot: 'Click to identify' }
      : { top: name, bot: sub };
    const n1 = lbl(1, '1. Upper Trunk', 'C5–C6 (Erb)');
    const n2 = lbl(2, '2. Middle Trunk', 'C7');
    const n3 = lbl(3, '3. Lower Trunk', 'C8–T1 (Klumpke)');
    const n4 = lbl(4, '4. Long Thoracic N.', 'C5–C7 · Serratus');
    const n5 = lbl(5, '5. Musculocutaneous', 'C5–C7 · BBC flexors');
    const n6 = lbl(6, '6. Axillary Nerve', 'C5–C6 · Surgical neck');
    const n7 = lbl(7, '7. Radial Nerve', 'C5–T1 · Wrist drop');
    const n8 = lbl(8, '8. Median Nerve', 'C5–T1 · Carpal tunnel');
    const n9 = lbl(9, '9. Ulnar Nerve', 'C8–T1 · Claw hand');

    container.innerHTML = `
      <svg viewBox="0 0 820 420" role="img" aria-label="Interactive Brachial Plexus C5 to T1 schematic">
        <rect x="0" y="0" width="820" height="420" rx="10" fill="#FAFAF7" />
        <!-- Column labels -->
        <g font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="#677780" text-anchor="middle" letter-spacing="0.08em">
          <text x="68" y="34">ROOTS</text>
          <text x="200" y="34">TRUNKS</text>
          <text x="345" y="34">DIVISIONS</text>
          <text x="488" y="34">CORDS</text>
          <text x="696" y="34">TERMINAL BRANCHES</text>
        </g>
        <g stroke="#DED9CE" stroke-dasharray="4 4">
          <line x1="130" y1="48" x2="130" y2="388"/>
          <line x1="274" y1="48" x2="274" y2="388"/>
          <line x1="416" y1="48" x2="416" y2="388"/>
          <line x1="560" y1="48" x2="560" y2="388"/>
        </g>

        <!-- Root-to-Trunk wires -->
        <g fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M90 85 L155 110 M90 145 L155 110" stroke="#0D5C63" stroke-width="5"/>
          <path d="M90 210 L155 210" stroke="#2D7D82" stroke-width="5"/>
          <path d="M90 275 L155 305 M90 340 L155 305" stroke="#5A6F7A" stroke-width="5"/>

          <!-- Long thoracic (C5-C7) -->
          <path d="M106 85 C112 200, 128 310, 155 375 L290 375" stroke="#B43E3E" stroke-width="2.8" stroke-dasharray="5 3"/>
          <circle cx="106" cy="145" r="3" fill="#B43E3E"/>
          <circle cx="114" cy="210" r="3" fill="#B43E3E"/>

          <!-- Anterior divisions (to Lateral & Medial cords) -->
          <path d="M240 110 L440 115" stroke="#0D5C63" stroke-width="4.5"/>
          <path d="M240 210 L440 115" stroke="#2D7D82" stroke-width="3.8"/>
          <path d="M240 305 L440 315" stroke="#5A6F7A" stroke-width="4.5"/>

          <!-- Posterior divisions (all 3 -> Posterior cord) -->
          <path d="M240 110 L440 215" stroke="#9B6112" stroke-width="3.2" stroke-opacity="0.78"/>
          <path d="M240 210 L440 215" stroke="#9B6112" stroke-width="3.5" stroke-opacity="0.88"/>
          <path d="M240 305 L440 215" stroke="#9B6112" stroke-width="3.2" stroke-opacity="0.78"/>

          <!-- Cord to Terminal branches -->
          <path d="M532 115 L600 90" stroke="#0D5C63" stroke-width="4.5"/>
          <path d="M532 215 L600 160" stroke="#9B6112" stroke-width="3.8"/>
          <path d="M532 215 L600 218" stroke="#9B6112" stroke-width="5"/>
          <path d="M532 115 L580 282 L600 282" stroke="#0D5C63" stroke-width="3.6"/>
          <path d="M532 315 L580 282 L600 282" stroke="#5A6F7A" stroke-width="3.6"/>
          <path d="M532 315 L600 345" stroke="#5A6F7A" stroke-width="4.8"/>
        </g>

        <!-- Root labels -->
        <g font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700" fill="#152228">
          <rect x="44" y="69" width="46" height="32" rx="7" fill="#E2F0F0" stroke="#0D5C63"/>
          <text x="67" y="90" text-anchor="middle">C5</text>
          <rect x="44" y="129" width="46" height="32" rx="7" fill="#E2F0F0" stroke="#0D5C63"/>
          <text x="67" y="150" text-anchor="middle">C6</text>
          <rect x="44" y="194" width="46" height="32" rx="7" fill="#E5EFF0" stroke="#2D7D82"/>
          <text x="67" y="215" text-anchor="middle">C7</text>
          <rect x="44" y="259" width="46" height="32" rx="7" fill="#ECEFF1" stroke="#5A6F7A"/>
          <text x="67" y="280" text-anchor="middle">C8</text>
          <rect x="44" y="324" width="46" height="32" rx="7" fill="#ECEFF1" stroke="#5A6F7A"/>
          <text x="67" y="345" text-anchor="middle">T1</text>
        </g>

        <!-- Clickable Trunk Nodes -->
        <g class="plexus-node" data-struct="roots-c56" role="button" tabindex="0" aria-label="${isSpot ? 'Pin 1' : '1. Upper Trunk C5-C6'}">
          <rect x="148" y="90" width="108" height="40" rx="8" fill="#0D5C63" ${sel('roots-c56')}/>
          <text x="202" y="108" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">${n1.top}</text>
          <text x="202" y="122" font-family="JetBrains Mono, monospace" font-size="10" fill="#D2ECEC" text-anchor="middle">${n1.bot}</text>
        </g>
        <g class="plexus-node" data-struct="root-c7" role="button" tabindex="0" aria-label="${isSpot ? 'Pin 2' : '2. Middle Trunk C7'}">
          <rect x="148" y="190" width="108" height="40" rx="8" fill="#2D7D82" ${sel('root-c7')}/>
          <text x="202" y="208" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">${n2.top}</text>
          <text x="202" y="222" font-family="JetBrains Mono, monospace" font-size="10" fill="#D9F0F0" text-anchor="middle">${n2.bot}</text>
        </g>
        <g class="plexus-node" data-struct="trunk-inf" role="button" tabindex="0" aria-label="${isSpot ? 'Pin 3' : '3. Lower Trunk C8-T1'}">
          <rect x="148" y="285" width="108" height="40" rx="8" fill="#4A5E68" ${sel('trunk-inf')}/>
          <text x="202" y="303" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">${n3.top}</text>
          <text x="202" y="317" font-family="JetBrains Mono, monospace" font-size="10" fill="#E3EAEF" text-anchor="middle">${n3.bot}</text>
        </g>

        <!-- Long Thoracic -->
        <g class="plexus-node" data-struct="long-thoracic" role="button" tabindex="0" aria-label="${isSpot ? 'Pin 4' : '4. Long Thoracic Nerve'}">
          <rect x="216" y="355" width="174" height="38" rx="19" fill="#B43E3E" ${sel('long-thoracic')}/>
          <text x="303" y="372" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">${n4.top}</text>
          <text x="303" y="385" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#FBECEC" text-anchor="middle">${n4.bot}</text>
        </g>

        <!-- Cords (informational labels) -->
        <g font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" text-anchor="middle">
          <rect x="438" y="97" width="96" height="36" rx="8" fill="#E2F0F0" stroke="#0D5C63"/>
          <text x="486" y="119" fill="#0D5C63">Lateral Cord</text>
          <rect x="438" y="197" width="96" height="36" rx="8" fill="#FBF3E4" stroke="#9B6112"/>
          <text x="486" y="219" fill="#9B6112">Posterior Cord</text>
          <rect x="438" y="297" width="96" height="36" rx="8" fill="#ECEFF1" stroke="#4A5E68"/>
          <text x="486" y="319" fill="#35464E">Medial Cord</text>
        </g>

        <!-- Clickable Terminal Branches -->
        <g class="plexus-node" data-struct="musculocutaneous" role="button" tabindex="0" aria-label="${isSpot ? 'Pin 5' : '5. Musculocutaneous Nerve'}">
          <rect x="600" y="70" width="194" height="40" rx="8" fill="#0D5C63" ${sel('musculocutaneous')}/>
          <text x="697" y="88" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF" text-anchor="middle">${n5.top}</text>
          <text x="697" y="102" font-family="JetBrains Mono, monospace" font-size="9.8" fill="#D2ECEC" text-anchor="middle">${n5.bot}</text>
        </g>
        <g class="plexus-node" data-struct="axillary" role="button" tabindex="0" aria-label="${isSpot ? 'Pin 6' : '6. Axillary Nerve'}">
          <rect x="600" y="138" width="194" height="40" rx="8" fill="#9B6112" ${sel('axillary')}/>
          <text x="697" y="156" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF" text-anchor="middle">${n6.top}</text>
          <text x="697" y="170" font-family="JetBrains Mono, monospace" font-size="9.8" fill="#FCEFD8" text-anchor="middle">${n6.bot}</text>
        </g>
        <g class="plexus-node" data-struct="radial" role="button" tabindex="0" aria-label="${isSpot ? 'Pin 7' : '7. Radial Nerve'}">
          <rect x="600" y="198" width="194" height="40" rx="8" fill="#7D4E0D" ${sel('radial')}/>
          <text x="697" y="216" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF" text-anchor="middle">${n7.top}</text>
          <text x="697" y="230" font-family="JetBrains Mono, monospace" font-size="9.8" fill="#FCEFD8" text-anchor="middle">${n7.bot}</text>
        </g>
        <g class="plexus-node" data-struct="median" role="button" tabindex="0" aria-label="${isSpot ? 'Pin 8' : '8. Median Nerve'}">
          <rect x="600" y="262" width="194" height="40" rx="8" fill="#1C5266" ${sel('median')}/>
          <text x="697" y="280" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF" text-anchor="middle">${n8.top}</text>
          <text x="697" y="294" font-family="JetBrains Mono, monospace" font-size="9.8" fill="#D5ECF4" text-anchor="middle">${n8.bot}</text>
        </g>
        <g class="plexus-node" data-struct="ulnar" role="button" tabindex="0" aria-label="${isSpot ? 'Pin 9' : '9. Ulnar Nerve'}">
          <rect x="600" y="325" width="194" height="40" rx="8" fill="#4A5E68" ${sel('ulnar')}/>
          <text x="697" y="343" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF" text-anchor="middle">${n9.top}</text>
          <text x="697" y="357" font-family="JetBrains Mono, monospace" font-size="9.8" fill="#E3EAEF" text-anchor="middle">${n9.bot}</text>
        </g>
      </svg>
    `;

    $$('.plexus-node', container).forEach((node) => {
      node.addEventListener('click', () => handleStructurePick(plate, node.dataset.struct, null));
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleStructurePick(plate, node.dataset.struct, null);
        }
      });
    });
  }

  function updateSelectedPinHighlight(structId) {
    $$('.hotspot-pin').forEach((p) => p.classList.toggle('selected', p.dataset.struct === structId));
    $$('.struct-chip').forEach((c) => c.classList.toggle('selected', c.dataset.struct === structId));
  }

  function handleStructurePick(plate, structId, pinEl) {
    const struct = plate.structures.find((s) => s.id === structId);
    if (!struct) return;

    if (atlasMode === 'spotter' && spotterTarget) {
      spotterScore.total++;
      if (struct.id === spotterTarget.id) {
        spotterScore.hit++;
        if (pinEl) {
          pinEl.classList.add('correct');
          setTimeout(() => pinEl.classList.remove('correct'), 650);
        }
        showToast(`Correct! Pin ${struct.num} is ${struct.name}.`);
        selectedStructId = struct.id;
        renderInspector(plate, struct);
        advanceSpotter(plate);
      } else {
        if (pinEl) {
          pinEl.classList.add('wrong');
          setTimeout(() => pinEl.classList.remove('wrong'), 450);
        }
        showToast(`Not quite — that's Pin ${struct.num} (${struct.name}). Try finding ${spotterTarget.name}.`);
      }
      $('#spotterScore').textContent = `${spotterScore.hit}/${spotterScore.total}`;
      return;
    }

    selectedStructId = struct.id;
    updateSelectedPinHighlight(struct.id);
    if (plate.type === 'svg') renderBrachialPlexusSVG($('#svgDiagramFrame'), plate);
    renderInspector(plate, struct);
  }

  function resetSpotter(plate) {
    spotterQueue = [...plate.structures].sort(() => Math.random() - 0.5);
    spotterTarget = spotterQueue.pop() || null;
    spotterScore = { hit: 0, total: 0 };
  }

  function advanceSpotter(plate) {
    if (spotterQueue.length === 0) {
      showToast(`Spotter round complete! Score: ${spotterScore.hit}/${spotterScore.total}`);
      resetSpotter(plate);
    } else {
      spotterTarget = spotterQueue.pop();
    }
    $('#spotterTarget').textContent = spotterTarget ? spotterTarget.name : '';
    $('#spotterScore').textContent = `${spotterScore.hit}/${spotterScore.total}`;
  }

  function clearInspector() {
    $('#inspectorEmpty').hidden = false;
    $('#inspectorDetail').hidden = true;
  }

  function renderInspector(plate, s) {
    $('#inspectorEmpty').hidden = true;
    const det = $('#inspectorDetail');
    det.hidden = false;
    det.innerHTML = `
      <span class="insp-num">Pin #${s.num} · ${esc(plate.shortTitle)}</span>
      <h2 class="insp-title">${esc(s.name)}</h2>
      <p class="insp-latin">${esc(s.latin)}</p>
      <div class="insp-block">
        <h3>Relations &amp; Landmarks</h3>
        <p>${esc(s.relations)}</p>
      </div>
      <div class="insp-block">
        <h3>Blood Supply</h3>
        <p>${esc(s.blood)}</p>
      </div>
      <div class="insp-block">
        <h3>Innervation / Function</h3>
        <p>${esc(s.nerve)}</p>
      </div>
      <div class="insp-clinical">
        <h3>Clinical Correlation &amp; Exam Pearl</h3>
        <p>${esc(s.clinical)}</p>
      </div>
      <div class="insp-actions">
        <button type="button" class="btn btn-primary btn-sm" id="askAiAboutStructBtn">Ask AI Tutor →</button>
      </div>
    `;
    $('#askAiAboutStructBtn').addEventListener('click', () => {
      switchView('tutor');
      askTutor(`Give me a crisp MBBS exam summary and 2 viva questions on ${s.name} (${plate.shortTitle}).`);
    });
  }

  /* ---------------- AI Medical Tutor ---------------- */
  function getActiveThread() {
    if (!state.threads.length) {
      const t = { id: 't_' + Date.now(), title: 'New MBBS Study Chat', messages: [] };
      state.threads.unshift(t);
      state.activeThreadId = t.id;
    }
    let found = state.threads.find((t) => t.id === state.activeThreadId);
    if (!found) { found = state.threads[0]; state.activeThreadId = found.id; }
    return found;
  }

  function updateAIEngineBadge() {
    const hasKey = Boolean(state.geminiKey && state.geminiKey.trim().length > 10);
    $('#aiStatusDot').textContent = hasKey ? 'Gemini' : 'Offline+';
    $('#aiEngineDot').classList.toggle('live', hasKey);
    $('#aiEngineTitle').textContent = hasKey ? `Live Gemini (${state.geminiModel})` : 'Offline MBBS Engine';
    $('#aiEngineDesc').textContent = hasKey
      ? 'Connected using your local browser API key. Ask any medical question freely!'
      : 'Instant structured answers for core topics. Add a free Gemini API key in Settings for live ChatGPT/Gemini-style replies on any question.';
  }

  function renderTutor() {
    updateAIEngineBadge();
    const thread = getActiveThread();

    // Thread list
    const list = $('#threadList');
    list.innerHTML = state.threads.map((t) => `
      <div class="thread-item ${t.id === thread.id ? 'active' : ''}" data-tid="${t.id}">
        <span class="thread-title">${esc(t.title)}</span>
        <button type="button" class="thread-del" data-del="${t.id}" aria-label="Delete chat">✕</button>
      </div>
    `).join('');

    $$('.thread-item', list).forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('.thread-del')) return;
        state.activeThreadId = el.dataset.tid;
        saveState();
        renderTutor();
      });
    });
    $$('.thread-del', list).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        state.threads = state.threads.filter((t) => t.id !== btn.dataset.del);
        if (state.activeThreadId === btn.dataset.del) state.activeThreadId = null;
        saveState();
        renderTutor();
      });
    });

    // Mode pills
    $$('.mode-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.aimode === state.aiMode);
    });

    // Messages
    const chat = $('#chatMessages');
    if (thread.messages.length === 0) {
      chat.innerHTML = `
        <div class="msg msg-ai">
          <div class="msg-meta">MedHub AI Tutor · Ready</div>
          <p><strong>Welcome, Doctor!</strong> Ask me any MBBS question — anatomy, physiology, pathology, pharmacology, microbiology, medicine, or surgery.</p>
          <ul>
            <li>Switch modes above for <strong>Explain</strong>, <strong>Viva Q&amp;A</strong>, <strong>Clinical Case</strong>, <strong>Mnemonic</strong>, or <strong>Make MCQ</strong>.</li>
            <li>For unlimited live Gemini answers on every niche topic, open <strong>Settings &amp; AI Key</strong> and paste your free Gemini API key (stored only in this browser).</li>
          </ul>
        </div>
      `;
    } else {
      chat.innerHTML = thread.messages.map((m) => `
        <div class="msg ${m.role === 'user' ? 'msg-user' : 'msg-ai'}">
          <div class="msg-meta">${m.role === 'user' ? 'You' : esc(m.source || 'MedHub AI')}</div>
          <div>${m.role === 'user' ? esc(m.text).replace(/\n/g, '<br>') : renderMarkdown(m.text)}</div>
        </div>
      `).join('');
    }
    chat.scrollTop = chat.scrollHeight;

    // Quick prompt suggestions
    const prompts = [
      'Explain Brachial Plexus & Erb palsy',
      'Pterion & Epidural Hematoma',
      'Tetralogy of Fallot & Heart Valves',
      'ATT drugs (RIPE) toxicities',
      'Wallenberg (PICA) stroke syndrome',
      'Hyperkalemia ECG & emergency steps'
    ];
    $('#promptSuggestions').innerHTML = prompts.map((p) =>
      `<button type="button" class="suggest-chip" data-prompt="${esc(p)}">${esc(p)}</button>`
    ).join('');
    $$('.suggest-chip', $('#promptSuggestions')).forEach((chip) => {
      chip.addEventListener('click', () => askTutor(chip.dataset.prompt));
    });
  }

  async function askTutor(rawText) {
    const text = (rawText || '').trim();
    if (!text) return;

    const thread = getActiveThread();
    if (thread.messages.length === 0) {
      thread.title = text.slice(0, 38) + (text.length > 38 ? '…' : '');
    }
    thread.messages.push({ role: 'user', text });
    saveState();
    renderTutor();

    const chat = $('#chatMessages');
    const pending = document.createElement('div');
    pending.className = 'msg msg-ai';
    pending.innerHTML = '<div class="msg-meta">Thinking…</div><p>Preparing structured MBBS response…</p>';
    chat.appendChild(pending);
    chat.scrollTop = chat.scrollHeight;

    let replyText = '';
    let sourceLabel = 'Offline MBBS Engine';

    if (state.geminiKey && state.geminiKey.trim().length > 10) {
      try {
        replyText = await callGeminiAPI(text, thread.messages.slice(-8));
        sourceLabel = `Gemini · ${state.geminiModel}`;
      } catch (err) {
        replyText = `⚠️ Could not reach Gemini API (${err.message}). Falling back to offline study engine:\n\n` + buildOfflineAnswer(text);
        sourceLabel = 'Offline Fallback';
      }
    } else {
      await new Promise((r) => setTimeout(r, 220));
      replyText = buildOfflineAnswer(text);
    }

    thread.messages.push({ role: 'assistant', text: replyText, source: sourceLabel });
    saveState();
    renderTutor();
  }

  async function callGeminiAPI(userPrompt, recentHistory) {
    const modeDirectives = {
      explain: 'Explain clearly for an MBBS medical student using structured headings, bullet points, blood/nerve supply where relevant, and a high-yield exam pearl.',
      viva: 'Respond with 3–4 realistic MBBS oral viva questions followed by crisp model answers.',
      clinical: 'Present a realistic MBBS clinical vignette on this topic, walk through history/exam/investigations/differential diagnosis, and summarize first-line management.',
      mnemonic: 'Provide memorable high-yield mnemonics and rapid revision memory hooks for this topic.',
      mcq: 'Generate 2 NEET-PG / university-exam style single-best-answer MCQs with options A–D, the correct answer, and a concise rationale.'
    };

    const contents = recentHistory.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.text }]
    }));

    const model = encodeURIComponent(state.geminiModel || 'gemini-2.5-flash');
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(state.geminiKey.trim())}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: `You are MedHub AI, an expert MBBS medical tutor for medical students. ${modeDirectives[state.aiMode] || modeDirectives.explain} Always remain concise, medically accurate, and remind briefly when appropriate that content is for educational study.` }]
        },
        contents
      })
    });

    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      throw new Error(errBody.error?.message || `HTTP ${res.status}`);
    }
    const data = await res.json();
    const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text).join('\n');
    if (!text) throw new Error('Empty response from model');
    return text;
  }

  function buildOfflineAnswer(query) {
    const q = query.toLowerCase();
    // 1. Check offline KB entries
    let best = null;
    let bestScore = 0;
    for (const entry of DATA.offlineKB) {
      let score = 0;
      for (const k of entry.keys) {
        if (q.includes(k)) score += k.includes(' ') ? 3 : 2;
      }
      if (score > bestScore) { bestScore = score; best = entry; }
    }

    if (best) {
      if (state.aiMode === 'viva') {
        return `### ${best.title} — Viva Drill\n${best.viva}\n\n**Bonus Memory Hook:**\n${best.mnemonic}`;
      }
      if (state.aiMode === 'mnemonic') {
        return `### ${best.title} — Mnemonics\n${best.mnemonic}\n\n### Quick Context\n${best.explain}`;
      }
      if (state.aiMode === 'mcq') {
        const matchedMcq = DATA.mcqs.find((m) =>
          best.keys.some((k) => m.stem.toLowerCase().includes(k) || m.exp.toLowerCase().includes(k))
        );
        if (matchedMcq) {
          return `### Practice MCQ (${matchedMcq.subject})\n${matchedMcq.stem}\n\n- A) ${matchedMcq.options[0]}\n- B) ${matchedMcq.options[1]}\n- C) ${matchedMcq.options[2]}\n- D) ${matchedMcq.options[3]}\n\n**Answer:** ${'ABCD'[matchedMcq.answer]}) ${matchedMcq.options[matchedMcq.answer]}\n**Explanation:** ${matchedMcq.exp}`;
        }
      }
      return `### ${best.title}\n${best.explain}\n\n### Viva Check\n${best.viva}\n\n*Tip: Connect your free Gemini API key in Settings for unlimited live answers on any topic.*`;
    }

    // 2. Check anatomy structures directly
    for (const plate of DATA.anatomyPlates) {
      const hit = plate.structures.find((s) =>
        q.includes(s.name.toLowerCase().split(' (')[0]) ||
        (s.name.toLowerCase().split(/\W+/).some((w) => w.length > 4 && q.includes(w)))
      );
      if (hit) {
        return `### ${hit.name} (${plate.shortTitle})\n- **Latin:** *${hit.latin}*\n- **Relations & Landmarks:** ${hit.relations}\n- **Blood Supply:** ${hit.blood}\n- **Innervation / Function:** ${hit.nerve}\n- **Clinical Correlation:** ${hit.clinical}\n\n*Open the **Anatomy Atlas → ${plate.shortTitle}** to view Pin #${hit.num} directly on the diagram!*`;
      }
    }

    // 3. Helpful fallback
    return `### Offline Study Match Not Found for "${query}"\nI currently have rich offline guides ready for:\n- **Brachial Plexus**, Erb & Klumpke palsy, Long Thoracic Nerve\n- **Heart Anatomy**, Coronaries, Valves, Tetralogy of Fallot, Tamponade\n- **Skull, Pterion**, Epidural vs Subdural Hematoma, Sphenoid Foramina\n- **Brain & Stroke Syndromes** (ACA/MCA/PCA/PICA Wallenberg, Cerebellum)\n- **Lungs, Trachea**, Larynx & Diaphragm levels\n- **Kidney, Stones, Nephrotic vs Nephritic** & Diuretics\n- **GI Tract, Liver, Calot Triangle**, Appendicitis & Courvoisier Law\n- **TB ATT Drugs (RIPE)** & **Hyperkalemia** emergency steps\n\n**Want ChatGPT/Gemini-level answers on ANY medical question?** Open **Settings & AI Key** (bottom left) and paste your free Gemini API key!`;
  }

  /* ---------------- Resources & Personal Vault ---------------- */
  function renderResources() {
    const activePhaseBtn = $('#resourcePhaseTabs .filter-pill.active');
    const phase = activePhaseBtn ? activePhaseBtn.dataset.phase : 'all';
    const q = ($('#resourceSearchInput').value || '').toLowerCase().trim();

    const curated = DATA.resources.map((r) => ({ ...r, custom: false }));
    const vault = state.customResources.map((r) => ({ ...r, custom: true }));
    let list = phase === 'vault' ? vault : (phase === 'all' ? [...vault, ...curated] : [...vault, ...curated].filter((r) => r.phase === phase));

    if (q) {
      list = list.filter((r) =>
        [r.title, r.subject, r.desc, r.type, r.phase].join(' ').toLowerCase().includes(q)
      );
    }

    const grid = $('#resourceGrid');
    if (list.length === 0) {
      grid.innerHTML = `<div class="panel" style="grid-column:1/-1; text-align:center; color:var(--ink-muted);">No resources match this filter yet. Use <strong>+ Add Note / Link</strong> to save your own MBBS notes, PDFs, or lecture links.</div>`;
      return;
    }

    grid.innerHTML = list.map((r) => {
      const link = safeUrl(r.url);
      return `
        <article class="res-card">
          <div class="res-top">
            <span class="res-tag ${r.custom ? 'vault-tag' : ''}">${esc(r.custom ? 'My Vault' : r.phase)}</span>
            <span class="panel-note">${esc(r.subject)}</span>
          </div>
          <h3>${esc(r.title)}</h3>
          <p>${esc(r.desc || 'Personal saved study note.')}</p>
          <div class="res-foot">
            ${link ? `<a href="${esc(link)}" target="_blank" rel="noopener noreferrer">Open Resource ↗</a>` : `<span class="panel-note">Saved Note</span>`}
            ${r.custom ? `<button type="button" class="text-btn danger-text" data-del-res="${r.id}">Delete</button>` : `<span class="panel-note">${esc(r.type)}</span>`}
          </div>
        </article>
      `;
    }).join('');

    $$('[data-del-res]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.customResources = state.customResources.filter((x) => x.id !== btn.dataset.delRes);
        saveState();
        renderResources();
        showToast('Removed from My Vault.');
      });
    });
  }

  /* ---------------- Flashcards ---------------- */
  function getAllCards() {
    return [...state.customCards, ...DATA.flashcards];
  }

  function renderFlashcards() {
    const all = getAllCards();
    const subjects = ['All', ...new Set(all.map((c) => c.subject))];
    if (!subjects.includes(fcSubject)) fcSubject = 'All';

    $('#cardSubjectTabs').innerHTML = subjects.map((s) =>
      `<button type="button" class="filter-pill ${s === fcSubject ? 'active' : ''}" data-sub="${esc(s)}">${esc(s)}</button>`
    ).join('');
    $$('#cardSubjectTabs .filter-pill').forEach((b) => {
      b.addEventListener('click', () => { fcSubject = b.dataset.sub; fcIndex = 0; renderFlashcards(); });
    });

    const filtered = fcSubject === 'All' ? all : all.filter((c) => c.subject === fcSubject);
    if (fcIndex >= filtered.length) fcIndex = 0;
    if (fcIndex < 0) fcIndex = Math.max(0, filtered.length - 1);

    const card = filtered[fcIndex];
    $('#flashcardEl').classList.remove('flipped');
    $('#cardProgressLabel').textContent = filtered.length ? `Card ${fcIndex + 1} of ${filtered.length}` : '0 cards';

    if (card) {
      const rating = state.cardRatings[card.id];
      $('#fcSubject').textContent = rating ? `${card.subject} · ${rating.toUpperCase()}` : card.subject;
      $('#fcFront').textContent = card.q;
      $('#fcBack').textContent = card.a;
      $('#fcPearl').textContent = card.pearl ? `Pearl: ${card.pearl}` : '';
    }
  }

  /* ---------------- MCQ Quiz ---------------- */
  function renderQuiz() {
    const subjects = ['All', ...new Set(DATA.mcqs.map((q) => q.subject))];
    if (!subjects.includes(quizSubject)) quizSubject = 'All';

    $('#quizSubjectTabs').innerHTML = subjects.map((s) =>
      `<button type="button" class="filter-pill ${s === quizSubject ? 'active' : ''}" data-qsub="${esc(s)}">${esc(s)}</button>`
    ).join('');
    $$('#quizSubjectTabs .filter-pill').forEach((b) => {
      b.addEventListener('click', () => {
        quizSubject = b.dataset.qsub;
        quizIndex = 0;
        quizAnsweredCurrent = false;
        renderQuiz();
      });
    });

    const list = quizSubject === 'All' ? DATA.mcqs : DATA.mcqs.filter((q) => q.subject === quizSubject);
    const card = $('#quizCard');
    $('#quizScoreBadge').textContent = `Score: ${quizSession.score} / ${quizSession.total}`;

    if (quizIndex >= list.length) {
      card.innerHTML = `
        <div style="text-align:center; padding: 18px 0;">
          <p class="eyebrow">Round Complete</p>
          <h2 class="display-title" style="font-size:2rem; margin-bottom:10px;">${quizSession.score} / ${quizSession.total}</h2>
          <p class="view-sub" style="margin-bottom:20px;">Keep drilling weak topics or ask the AI Tutor for more clinical vignettes!</p>
          <button type="button" class="btn btn-primary" id="quizRestartInner">Practice Again</button>
        </div>
      `;
      $('#quizRestartInner').addEventListener('click', () => {
        quizIndex = 0; quizSession = { score: 0, total: 0 }; quizAnsweredCurrent = false; renderQuiz();
      });
      return;
    }

    const q = list[quizIndex];
    card.innerHTML = `
      <div class="quiz-meta">
        <span>${esc(q.subject)} · Vignette</span>
        <span class="mono">Question ${quizIndex + 1} of ${list.length}</span>
      </div>
      <p class="quiz-stem">${esc(q.stem)}</p>
      <div class="quiz-options">
        ${q.options.map((opt, idx) => `
          <button type="button" class="quiz-opt" data-idx="${idx}">
            <span class="opt-letter">${'ABCD'[idx]}</span>
            <span>${esc(opt)}</span>
          </button>
        `).join('')}
      </div>
      <div id="quizFeedback"></div>
    `;

    $$('.quiz-opt', card).forEach((btn) => {
      btn.addEventListener('click', () => {
        if (quizAnsweredCurrent) return;
        quizAnsweredCurrent = true;
        const picked = Number(btn.dataset.idx);
        const correct = picked === q.answer;
        quizSession.total++;
        state.quizStats.answered++;
        if (correct) { quizSession.score++; state.quizStats.correct++; }
        saveState();

        $$('.quiz-opt', card).forEach((o, i) => {
          o.disabled = true;
          if (i === q.answer) o.classList.add('opt-correct');
          else if (i === picked && !correct) o.classList.add('opt-wrong');
        });

        $('#quizScoreBadge').textContent = `Score: ${quizSession.score} / ${quizSession.total}`;
        $('#quizFeedback').innerHTML = `
          <div class="quiz-explanation">
            <strong>${correct ? 'Correct!' : 'Review this point:'}</strong> ${esc(q.exp)}
          </div>
          <div class="quiz-next-row">
            <button type="button" class="btn btn-primary" id="nextQuizBtn">${quizIndex + 1 < list.length ? 'Next Question →' : 'See Final Score'}</button>
          </div>
        `;
        $('#nextQuizBtn').addEventListener('click', () => {
          quizIndex++; quizAnsweredCurrent = false; renderQuiz();
        });
      });
    });
  }

  /* ---------------- Mnemonics ---------------- */
  function renderMnemonics() {
    const q = ($('#mnemonicSearch').value || '').toLowerCase().trim();
    const list = q ? DATA.mnemonics.filter((m) =>
      [m.subject, m.title, m.phrase, ...m.items].join(' ').toLowerCase().includes(q)
    ) : DATA.mnemonics;

    $('#mnemonicsGrid').innerHTML = list.map((m) => `
      <article class="mnem-card">
        <span class="res-tag" style="align-self:flex-start;">${esc(m.subject)}</span>
        <h3>${esc(m.title)}</h3>
        <div class="mnem-phrase">${esc(m.phrase)}</div>
        <ul class="mnem-list">${m.items.map((it) => `<li>${esc(it)}</li>`).join('')}</ul>
      </article>
    `).join('');
  }

  /* ---------------- Pomodoro Timer & Syllabus ---------------- */
  function formatTime(secs) {
    const m = String(Math.floor(secs / 60)).padStart(2, '0');
    const s = String(secs % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function updateTimerDisplay() {
    const txt = formatTime(timerSeconds);
    $('#timerDisplay').textContent = txt;
    $('#topbarTimerText').textContent = txt;
    $('#quickTimerBtn').classList.toggle('running', timerRunning);
  }

  function logMinutes(mins) {
    state.studyLog.minutes = (state.studyLog.minutes || 0) + mins;
    saveState();
    updateGoalUI();
    showToast(`Logged +${mins} minutes to today's goal!`);
  }

  function toggleTimer() {
    if (timerRunning) {
      clearInterval(timerInterval);
      timerRunning = false;
      $('#timerStartBtn').textContent = 'Resume';
      $('#timerStatusLabel').textContent = 'Timer paused';
    } else {
      timerRunning = true;
      $('#timerStartBtn').textContent = 'Pause';
      $('#timerStatusLabel').textContent = timerPresetMins >= 20 ? 'Deep study session in progress…' : 'Short recharge break…';
      timerInterval = setInterval(() => {
        if (timerSeconds > 0) {
          timerSeconds--;
          updateTimerDisplay();
        } else {
          clearInterval(timerInterval);
          timerRunning = false;
          $('#timerStartBtn').textContent = 'Start Focus';
          $('#timerStatusLabel').textContent = 'Session complete!';
          if (timerPresetMins >= 20) logMinutes(timerPresetMins);
          timerSeconds = timerPresetMins * 60;
          updateTimerDisplay();
        }
      }, 1000);
    }
    updateTimerDisplay();
  }

  function renderPlanner() {
    $('#goalMinutesInput').value = state.dailyGoal || 120;
    updateTimerDisplay();

    const list = $('#syllabusList');
    const doneCount = DATA.syllabus.filter((s) => state.syllabusDone[s.id]).length;
    $('#syllabusProgressText').textContent = `${doneCount} / ${DATA.syllabus.length} done`;

    list.innerHTML = DATA.syllabus.map((s) => {
      const checked = Boolean(state.syllabusDone[s.id]);
      return `
        <label class="syl-item ${checked ? 'done' : ''}">
          <input type="checkbox" data-syl="${s.id}" ${checked ? 'checked' : ''} />
          <span>${esc(s.text)}</span>
          <span class="syl-phase">${esc(s.phase)}</span>
        </label>
      `;
    }).join('');

    $$('[data-syl]', list).forEach((cb) => {
      cb.addEventListener('change', () => {
        state.syllabusDone[cb.dataset.syl] = cb.checked;
        saveState();
        renderPlanner();
      });
    });
  }

  /* ---------------- Global Search ---------------- */
  function runGlobalSearch(q) {
    const query = (q || '').toLowerCase().trim();
    const out = $('#globalSearchResults');
    const hits = [];

    if (!query) {
      DATA.anatomyPlates.forEach((p) => hits.push({ type: 'Anatomy Plate', title: p.title, sub: p.system, go: () => { state.activePlateId = p.id; selectedStructId = null; switchView('anatomy'); } }));
    } else {
      for (const p of DATA.anatomyPlates) {
        for (const s of p.structures) {
          if (`${s.name} ${s.clinical} ${p.shortTitle}`.toLowerCase().includes(query)) {
            hits.push({ type: `Anatomy · ${p.shortTitle}`, title: s.name, sub: s.clinical.slice(0, 72) + '…', go: () => { state.activePlateId = p.id; selectedStructId = s.id; switchView('anatomy'); } });
          }
        }
      }
      for (const r of [...state.customResources, ...DATA.resources]) {
        if (`${r.title} ${r.subject} ${r.desc}`.toLowerCase().includes(query)) {
          hits.push({ type: 'Resource', title: r.title, sub: `${r.phase} · ${r.subject}`, go: () => { switchView('resources'); $('#resourceSearchInput').value = query; renderResources(); } });
        }
      }
      for (const m of DATA.mnemonics) {
        if (`${m.title} ${m.phrase} ${m.subject}`.toLowerCase().includes(query)) {
          hits.push({ type: 'Mnemonic', title: m.title, sub: m.phrase, go: () => { switchView('mnemonics'); $('#mnemonicSearch').value = query; renderMnemonics(); } });
        }
      }
      for (const c of getAllCards()) {
        if (`${c.q} ${c.a} ${c.subject}`.toLowerCase().includes(query)) {
          hits.push({ type: 'Flashcard', title: c.q, sub: c.subject, go: () => { fcSubject = c.subject; switchView('flashcards'); } });
        }
      }
    }

    if (hits.length === 0) {
      out.innerHTML = `<div style="padding:18px; text-align:center; color:var(--ink-muted);">No direct hits. <button type="button" class="text-btn" id="searchAskAiBtn">Ask AI Tutor about "${esc(q)}" →</button></div>`;
      const btn = $('#searchAskAiBtn');
      if (btn) btn.addEventListener('click', () => { $('#searchDialog').close(); switchView('tutor'); askTutor(q); });
      return;
    }

    out.innerHTML = hits.slice(0, 12).map((h, i) => `
      <button type="button" class="search-hit" data-hit="${i}">
        <div><strong>${esc(h.title)}</strong><small>${esc(h.sub)}</small></div>
        <span class="res-tag">${esc(h.type)}</span>
      </button>
    `).join('');

    $$('.search-hit', out).forEach((btn) => {
      btn.addEventListener('click', () => {
        $('#searchDialog').close();
        hits[Number(btn.dataset.hit)].go();
      });
    });
  }

  /* ---------------- Event Binding ---------------- */
  function bindEvents() {
    // Sidebar nav & jump links
    $$('.nav-item[data-view]').forEach((b) => b.addEventListener('click', () => switchView(b.dataset.view)));
    $$('[data-jump]').forEach((b) => {
      b.addEventListener('click', () => switchView(b.dataset.jump));
      b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); switchView(b.dataset.jump); } });
    });

    // Mobile drawer
    $('#openNavBtn').addEventListener('click', openMobileDrawer);
    $('#closeNavBtn').addEventListener('click', closeMobileDrawer);
    $('#sidebarBackdrop').addEventListener('click', closeMobileDrawer);

    // Topbar actions
    $('#themeToggleBtn').addEventListener('click', toggleThemeQuick);
    $('#quickTimerBtn').addEventListener('click', () => switchView('planner'));

    // Home quick actions
    $('#nextPearlBtn').addEventListener('click', () => { pearlIdx++; renderHomePearl(); });
    const homeAsk = () => {
      const q = $('#homeQuickAsk').value.trim();
      if (!q) return;
      $('#homeQuickAsk').value = '';
      switchView('tutor');
      askTutor(q);
    };
    $('#homeQuickAskBtn').addEventListener('click', homeAsk);
    $('#homeQuickAsk').addEventListener('keydown', (e) => { if (e.key === 'Enter') homeAsk(); });

    // AI Tutor
    $('#newChatBtn').addEventListener('click', () => {
      const t = { id: 't_' + Date.now(), title: 'New MBBS Study Chat', messages: [] };
      state.threads.unshift(t);
      state.activeThreadId = t.id;
      saveState();
      renderTutor();
      $('#chatInput').focus();
    });
    $('#tutorOpenKeyBtn').addEventListener('click', openSettings);
    $$('.mode-pill').forEach((p) => {
      p.addEventListener('click', () => {
        state.aiMode = p.dataset.aimode;
        saveState();
        $$('.mode-pill').forEach((x) => x.classList.toggle('active', x === p));
      });
    });
    $('#chatForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = $('#chatInput').value;
      $('#chatInput').value = '';
      askTutor(val);
    });
    $('#chatInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        $('#chatForm').requestSubmit();
      }
    });

    // Atlas modes
    $('#modeLearnBtn').addEventListener('click', () => {
      atlasMode = 'learn';
      $('#modeLearnBtn').classList.add('active'); $('#modeLearnBtn').setAttribute('aria-pressed', 'true');
      $('#modeSpotterBtn').classList.remove('active'); $('#modeSpotterBtn').setAttribute('aria-pressed', 'false');
      renderAnatomyPlate(state.activePlateId);
    });
    $('#modeSpotterBtn').addEventListener('click', () => {
      atlasMode = 'spotter';
      const plate = DATA.anatomyPlates.find((p) => p.id === state.activePlateId);
      resetSpotter(plate);
      selectedStructId = null;
      $('#modeSpotterBtn').classList.add('active'); $('#modeSpotterBtn').setAttribute('aria-pressed', 'true');
      $('#modeLearnBtn').classList.remove('active'); $('#modeLearnBtn').setAttribute('aria-pressed', 'false');
      renderAnatomyPlate(state.activePlateId);
    });
    $('#togglePinsBtn').addEventListener('click', (e) => {
      pinsVisible = !pinsVisible;
      e.currentTarget.classList.toggle('active', pinsVisible);
      e.currentTarget.setAttribute('aria-pressed', String(pinsVisible));
      e.currentTarget.textContent = pinsVisible ? 'Pins On' : 'Pins Off';
      $('#pinLayer').classList.toggle('pins-hidden', !pinsVisible);
    });
    $('#spotterSkipBtn').addEventListener('click', () => {
      const plate = DATA.anatomyPlates.find((p) => p.id === state.activePlateId);
      advanceSpotter(plate);
    });

    // Resources
    $$('#resourcePhaseTabs .filter-pill').forEach((b) => {
      b.addEventListener('click', () => {
        $$('#resourcePhaseTabs .filter-pill').forEach((x) => x.classList.toggle('active', x === b));
        renderResources();
      });
    });
    $('#resourceSearchInput').addEventListener('input', renderResources);
    $('#openAddResourceBtn').addEventListener('click', () => $('#addResourceDialog').showModal());
    $('#addResourceForm').addEventListener('submit', (e) => {
      e.preventDefault();
      state.customResources.unshift({
        id: 'cr_' + Date.now(),
        title: $('#resTitle').value.trim(),
        phase: $('#resPhase').value,
        subject: $('#resSubject').value.trim(),
        type: 'Personal',
        url: $('#resUrl').value.trim(),
        desc: $('#resNote').value.trim()
      });
      saveState();
      e.target.reset();
      $('#addResourceDialog').close();
      renderResources();
      showToast('Saved to My Vault!');
    });

    // Flashcards
    $('#flashcardEl').addEventListener('click', () => $('#flashcardEl').classList.toggle('flipped'));
    $('#fcPrevBtn').addEventListener('click', () => { fcIndex--; renderFlashcards(); });
    $('#fcNextBtn').addEventListener('click', () => { fcIndex++; renderFlashcards(); });
    $$('[data-rate]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const all = getAllCards();
        const filtered = fcSubject === 'All' ? all : all.filter((c) => c.subject === fcSubject);
        const card = filtered[fcIndex];
        if (card) {
          state.cardRatings[card.id] = btn.dataset.rate;
          saveState();
          fcIndex++;
          renderFlashcards();
          showToast(btn.dataset.rate === 'easy' ? 'Marked as Mastered!' : 'Scheduled for review.');
        }
      });
    });
    $('#openAddCardBtn').addEventListener('click', () => $('#addCardDialog').showModal());
    $('#addCardForm').addEventListener('submit', (e) => {
      e.preventDefault();
      state.customCards.unshift({
        id: 'cc_' + Date.now(),
        subject: $('#cardSubjectInput').value.trim(),
        q: $('#cardFrontInput').value.trim(),
        a: $('#cardBackInput').value.trim(),
        pearl: $('#cardPearlInput').value.trim()
      });
      saveState();
      e.target.reset();
      $('#addCardDialog').close();
      fcSubject = 'All'; fcIndex = 0;
      renderFlashcards();
      showToast('Flashcard added!');
    });

    // Quiz
    $('#restartQuizBtn').addEventListener('click', () => {
      quizIndex = 0; quizSession = { score: 0, total: 0 }; quizAnsweredCurrent = false; renderQuiz();
    });

    // Mnemonics
    $('#mnemonicSearch').addEventListener('input', renderMnemonics);

    // Timer & Goal
    $$('.timer-presets .filter-pill').forEach((b) => {
      b.addEventListener('click', () => {
        clearInterval(timerInterval); timerRunning = false;
        timerPresetMins = Number(b.dataset.mins);
        timerSeconds = timerPresetMins * 60;
        $$('.timer-presets .filter-pill').forEach((x) => x.classList.toggle('active', x === b));
        $('#timerStartBtn').textContent = 'Start Focus';
        $('#timerStatusLabel').textContent = `Ready for a ${timerPresetMins}-minute block`;
        updateTimerDisplay();
      });
    });
    $('#timerStartBtn').addEventListener('click', toggleTimer);
    $('#timerResetBtn').addEventListener('click', () => {
      clearInterval(timerInterval); timerRunning = false;
      timerSeconds = timerPresetMins * 60;
      $('#timerStartBtn').textContent = 'Start Focus';
      $('#timerStatusLabel').textContent = 'Timer reset';
      updateTimerDisplay();
    });
    $('#logSessionBtn').addEventListener('click', () => logMinutes(25));
    $('#goalMinutesInput').addEventListener('change', (e) => {
      state.dailyGoal = Math.max(15, Math.min(720, Number(e.target.value) || 120));
      saveState();
      updateGoalUI();
    });

    // Search dialog
    $('#openSearchBtn').addEventListener('click', () => {
      runGlobalSearch('');
      $('#globalSearchInput').value = '';
      $('#searchDialog').showModal();
    });
    $('#globalSearchInput').addEventListener('input', (e) => runGlobalSearch(e.target.value));
    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        runGlobalSearch('');
        $('#globalSearchInput').value = '';
        $('#searchDialog').showModal();
      }
      if (state.view === 'flashcards' && e.code === 'Space' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
        e.preventDefault();
        $('#flashcardEl').classList.toggle('flipped');
      }
    });

    // Settings dialog
    $('#openSettingsBtn').addEventListener('click', openSettings);
    $('#saveSettingsBtn').addEventListener('click', () => {
      applyColorScheme($('#themeSelect').value);
      state.geminiKey = $('#geminiKeyInput').value.trim();
      state.geminiModel = $('#geminiModelSelect').value;
      saveState();
      updateAIEngineBadge();
      $('#settingsDialog').close();
      showToast('Settings saved locally!');
    });
    $('#clearKeyBtn').addEventListener('click', () => {
      state.geminiKey = '';
      $('#geminiKeyInput').value = '';
      saveState();
      updateAIEngineBadge();
      showToast('Gemini key cleared — switched to Offline Engine.');
    });
    $('#clearDataBtn').addEventListener('click', () => {
      if (!confirm('Reset all saved notes, chat threads, flashcard mastery, and study logs?')) return;
      localStorage.removeItem(STORE_KEY);
      state = structuredClone(defaultState);
      $('#settingsDialog').close();
      switchView('home');
      showToast('All local study data reset.');
    });
  }

  function openSettings() {
    $('#themeSelect').value = getStoredScheme();
    $('#geminiKeyInput').value = state.geminiKey || '';
    $('#geminiModelSelect').value = state.geminiModel || 'gemini-2.5-flash';
    $('#settingsDialog').showModal();
  }

  /* ---------------- Service Worker & Init ---------------- */
  function init() {
    setupDialogFallbacks();
    bindEvents();
    updateGoalUI();
    updateAIEngineBadge();
    switchView(state.view || 'home');

    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
