/* =========================================================
 * Meshy Template Module — Demo
 * Vanilla JS SPA. No build step.
 * Focus: information structure & key interactions
 * ========================================================= */

/* ---------- Mock Data ---------- */
const STYLES = ['low-poly', 'stylized', 'realistic', 'voxel', 'sci-fi'];
const STYLE_LABEL = {
  'low-poly': 'Low Poly',
  'stylized': 'Stylized',
  'realistic': 'Realistic',
  'voxel': 'Voxel',
  'sci-fi': 'Sci-Fi'
};
const STYLE_GRADIENT = {
  'low-poly':  'linear-gradient(135deg, #4ec1c7, #1d6e7a)',
  'stylized':  'linear-gradient(135deg, #ff6f91, #6a2375)',
  'realistic': 'linear-gradient(135deg, #b08968, #2c1d12)',
  'voxel':     'linear-gradient(135deg, #ffe66d, #d68910 60%, #4a2a00)',
  'sci-fi':    'linear-gradient(135deg, #00d4ff, #2a0a55 80%)'
};
const EMOJI_POOL = {
  'low-poly':  ['🌳', '🦊', '🏔️', '🪨', '🐢', '🌵'],
  'stylized':  ['🧙', '🐉', '🏰', '⚔️', '🦄', '👑'],
  'realistic': ['🦅', '🐺', '🍎', '🪖', '🪑', '🥁'],
  'voxel':     ['🏠', '🟫', '🧱', '🌲', '🚂', '🟦'],
  'sci-fi':    ['🚀', '🤖', '🛸', '🔫', '🦾', '🌃']
};
const NAME_POOL = {
  'low-poly':  ['Forest Asset Pack', 'Animal Toy Set', 'Mountain Diorama', 'Pebble Stones', 'Cute Turtle Pack', 'Desert Cactus'],
  'stylized':  ['Wizard Hero Kit', 'Western Dragon', 'Fantasy Castle', 'Hero Sword Set', 'Unicorn Mascot', 'Royal Crown'],
  'realistic': ['Eagle Statue', 'Wolf Companion', 'Photoreal Apple', 'WWII Helmet', 'Modern Chair', 'Hand Drum'],
  'voxel':     ['Voxel Cottage', 'Brick Tile Set', 'Voxel Tree Pack', 'Steam Train', 'Voxel City Block', 'Neon Cube'],
  'sci-fi':    ['Cyber Rocket', 'Mech Bot Mk-IV', 'UFO Saucer', 'Plasma Pistol', 'Cyber Arm', 'Neon Skyline']
};
const AUTHOR_POOL = ['MeshyMike', 'voxel_dan', 'KoraArts', 'studioPolygon', 'NeonForge', 'studio_low', 'Pixelfist', 'devcrew_3d'];

function rand(arr, seed) {
  return arr[seed % arr.length];
}

function buildTemplates(n) {
  const list = [];
  for (let i = 0; i < n; i++) {
    const style = STYLES[i % STYLES.length];
    const seed = i * 7;
    const platform = (i % 5 === 0) ? '3D Printing' : 'Game';
    list.push({
      id: 't-' + i,
      name: rand(NAME_POOL[style], i + 1) + (i > STYLES.length - 1 ? ' ' + (Math.floor(i / 5) + 1) : ''),
      style,
      platform,
      author: rand(AUTHOR_POOL, seed),
      emoji: rand(EMOJI_POOL[style], seed + 3),
      gradient: STYLE_GRADIENT[style],
      metrics: {
        like:  Math.floor(20 + (i * 17) % 980),
        beam:  Math.floor(5 + (i * 11) % 230),
        laugh: Math.floor(2 + (i * 5) % 95),
        gift:  Math.floor((i * 3) % 60)
      },
      polycount: ['Low (3K)', 'Medium (8K)', 'High (20K)'][i % 3],
      pbr: i % 2 === 0 ? 'On' : 'Off'
    });
  }
  return list;
}

const TEMPLATES = buildTemplates(30);

const COMMUNITY_CARDS = [
  { name: 'Karoshen', emoji: '🧙', g: 'linear-gradient(135deg, #5b3aff, #260c75)' },
  { name: 'Meshy 3D Printing', emoji: '🦅', g: 'linear-gradient(135deg, #6e2ce0, #2a0d6e)' },
  { name: 'manuscalbett', emoji: '👑', g: 'linear-gradient(135deg, #ff8a3d, #c14a00)' },
  { name: 'studioPolygon', emoji: '🐉', g: 'linear-gradient(135deg, #ff6f91, #6a2375)' },
  { name: 'devcrew_3d', emoji: '🤖', g: 'linear-gradient(135deg, #00d4ff, #2a0a55)' }
];

/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function showToast(msg, ms = 1800) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(showToast._tm);
  showToast._tm = setTimeout(() => t.classList.remove('show'), ms);
}

/* ---------- Routing ---------- */
const VIEW_TO_NAV = {
  'home': 'community',
  'templates': 'templates',
  'workspace': 'workspace'
};

function go(view) {
  $$('.view').forEach(v => v.classList.remove('active'));
  const target = $('#view-' + view);
  if (target) target.classList.add('active');
  // sync top-nav active state
  const navKey = VIEW_TO_NAV[view] || 'community';
  $$('#topnav-links .nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.nav === navKey);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-go]');
  if (t) { go(t.dataset.go); }
});

/* ---------- Card rendering ---------- */
function tcardHTML(t) {
  return `
    <div class="tcard" data-id="${t.id}">
      <div class="tcard-thumb">
        <div class="tcard-thumb-grad" style="background:${t.gradient}"></div>
        <div class="tcard-thumb-emoji">${t.emoji}</div>
        <span class="tcard-style-pill">${STYLE_LABEL[t.style]}</span>
        <span class="tcard-platform-pill">${t.platform}</span>
        <div class="tcard-overlay">
          <div class="tcard-overlay-text">Use this template to generate your own model</div>
          <div class="tcard-overlay-actions">
            <button class="overlay-btn" data-action="single" data-id="${t.id}">Single</button>
            <button class="overlay-btn secondary" data-action="batch" data-id="${t.id}">Batch</button>
          </div>
        </div>
      </div>
      <div class="tcard-info">
        <div class="tcard-name">${t.name}</div>
        <div class="tcard-author">by ${t.author}</div>
        <div class="tcard-metrics">
          <span>❤️ ${t.metrics.like}</span>
          <span>✨ ${t.metrics.beam}</span>
          <span>😂 ${t.metrics.laugh}</span>
          <span>🎁 ${t.metrics.gift}</span>
        </div>
      </div>
    </div>`;
}

function renderHomeTemplates() {
  const major = $('#major-tabs .major-tab.active')?.dataset.major || 'game';
  const style = $('#style-tabs .style-tab.active')?.dataset.style || 'all';
  let list = TEMPLATES.filter(t =>
    (major === 'game' ? t.platform === 'Game' : t.platform === '3D Printing')
  );
  if (style !== 'all') list = list.filter(t => t.style === style);
  list = list.slice(0, 5);
  $('#home-template-cards').innerHTML = list.map(tcardHTML).join('') ||
    '<div style="color:var(--text-mute);grid-column:1/-1;padding:30px;text-align:center;">No templates match this filter yet.</div>';
}

function renderPageTemplates() {
  const major = $('#view-templates .major-tab.active')?.dataset.major || 'game';
  const style = $('#view-templates .style-tab.active')?.dataset.style || 'all';
  let list = TEMPLATES.filter(t =>
    (major === 'game' ? t.platform === 'Game' : t.platform === '3D Printing')
  );
  if (style !== 'all') list = list.filter(t => t.style === style);
  $('#page-template-cards').innerHTML = list.map(tcardHTML).join('') ||
    '<div style="color:var(--text-mute);grid-column:1/-1;padding:30px;text-align:center;">No templates yet for this filter.</div>';
}

function renderCommunity() {
  $('#community-cards').innerHTML = COMMUNITY_CARDS.map(c => `
    <div class="tcard">
      <div class="tcard-thumb">
        <div class="tcard-thumb-grad" style="background:${c.g}"></div>
        <div class="tcard-thumb-emoji">${c.emoji}</div>
      </div>
      <div class="tcard-info">
        <div class="tcard-name">${c.name}</div>
        <div class="tcard-author">Community Spotlight</div>
        <div class="tcard-metrics">
          <span>❤️ ${100 + Math.floor(Math.random() * 800)}</span>
          <span>✨ ${10 + Math.floor(Math.random() * 90)}</span>
          <span>💬 ${5 + Math.floor(Math.random() * 50)}</span>
          <span>🎁 ${Math.floor(Math.random() * 20)}</span>
        </div>
      </div>
    </div>`).join('');
}

/* ---------- Tab handlers ---------- */
function bindTabRow(rootSelector, onChange) {
  $$(rootSelector + ' .major-tab').forEach(b => b.addEventListener('click', () => {
    $$(rootSelector + ' .major-tab').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    onChange();
  }));
  $$(rootSelector + ' .style-tab').forEach(b => b.addEventListener('click', () => {
    $$(rootSelector + ' .style-tab').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    onChange();
  }));
}

bindTabRow('#view-home .template-module', renderHomeTemplates);
bindTabRow('#view-templates .template-module', renderPageTemplates);

/* ---------- Search ---------- */
$('#search-btn').addEventListener('click', () => {
  $('#search-wrap').classList.toggle('open');
  if ($('#search-wrap').classList.contains('open')) {
    $('#search-wrap .search-input').focus();
  }
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('#search-wrap')) {
    $('#search-wrap').classList.remove('open');
  }
});

/* ---------- Filter button (just toast for demo) ---------- */
$('#filter-btn').addEventListener('click', () => {
  showToast('Filter panel — not implemented in this demo. The tab row above stands in for filtering.');
});

/* ---------- Modal: Generation ---------- */
let activeTemplate = null;
let activeMode = 'single';
let batchAssets = []; // [{prompt, ref, settings...}]

function openGenModal(templateId, mode) {
  activeTemplate = TEMPLATES.find(t => t.id === templateId);
  if (!activeTemplate) return;
  activeMode = mode;
  $$('.modal-tab').forEach(t => t.classList.toggle('active', t.dataset.mode === mode));
  // Reset batch
  batchAssets = mode === 'batch'
    ? [{ prompt: '', ref: '' }, { prompt: '', ref: '' }]
    : [];
  renderModalBody();
  $('#gen-modal').classList.add('show');
  $('#gen-modal').setAttribute('aria-hidden', 'false');
}
function closeGenModal() {
  $('#gen-modal').classList.remove('show');
  $('#gen-modal').setAttribute('aria-hidden', 'true');
}
$('#modal-close').addEventListener('click', closeGenModal);
$('#gen-modal').addEventListener('click', (e) => {
  if (e.target.id === 'gen-modal') closeGenModal();
});
$$('.modal-tab').forEach(t => t.addEventListener('click', () => {
  activeMode = t.dataset.mode;
  $$('.modal-tab').forEach(x => x.classList.toggle('active', x === t));
  if (activeMode === 'batch' && batchAssets.length === 0) {
    batchAssets = [{ prompt: '', ref: '' }, { prompt: '', ref: '' }];
  }
  renderModalBody();
}));

/* Modal body — renderers */
function renderModalBody() {
  if (!activeTemplate) return;
  const body = $('#modal-body');
  if (activeMode === 'single') {
    body.innerHTML = singleHTML(activeTemplate);
    $('#credit-cost').textContent = '⚡ 5';
  } else {
    body.innerHTML = batchHTML(activeTemplate, batchAssets);
    $('#credit-cost').textContent = '⚡ ' + (batchAssets.length * 5);
  }
  bindModalBodyEvents();
}

function previewBlock(t) {
  return `
    <div class="template-preview">
      <div class="preview-thumb">
        <div class="tcard-thumb-grad" style="background:${t.gradient}"></div>
        <div class="tcard-thumb-emoji" style="font-size:54px">${t.emoji}</div>
        <div class="reference-badge" title="Your new model will be generated using this template as the reference">
          <span class="ref-icon">⌖</span>
          <div class="ref-text">
            <b>Reference Model</b>
            <small>Your new model is generated based on this template</small>
          </div>
        </div>
      </div>
      <div class="preview-meta">
        <b>${t.name}</b>
        <span>by ${t.author}</span>
      </div>
      <div class="preview-tag-row">
        <span class="tinytag">${STYLE_LABEL[t.style]}</span>
        <span class="tinytag">${t.platform}</span>
        <span class="tinytag">${t.polycount}</span>
        <span class="tinytag">PBR ${t.pbr}</span>
      </div>
      <div style="font-size:11px;color:var(--text-mute);line-height:1.5;">
        Your generated models will <b style="color:var(--accent);">inherit</b> this template's style, textures, parameters, and more.
      </div>
    </div>`;
}

function promptField(value = '', onInputName = '') {
  return `
    <div>
      <div class="field-label">
        Prompt <span class="field-required">*</span>
      </div>
      <textarea class="text-area" data-bind="${onInputName}prompt" placeholder="Describe what to create. e.g. 'a brave warrior holding a glowing axe'">${value}</textarea>
    </div>`;
}

function refField(value = '', onInputName = '') {
  return `
    <div>
      <div class="field-label">
        Reference Image <span style="color:var(--text-dim);font-weight:400;">(optional)</span>
        <span class="field-info">i
          <span class="tooltip">
            The reference image only contributes <b>shape</b>. Texture, style and other parameters
            still follow the template's model.
          </span>
        </span>
      </div>
      <label class="image-uploader">
        <span class="uploader-icon">🖼️</span>
        <span>${value ? value : 'Click or drop an image (PNG / JPG, ≤ 5MB)'}</span>
        <input type="file" accept="image/*" hidden data-bind="${onInputName}ref" />
      </label>
    </div>`;
}

function moreSettingsBlock() {
  return `
    <div class="collapse-section">
      <div class="collapse-head">
        <span>More settings <span style="color:var(--text-dim);font-weight:400;">(advanced)</span></span>
        <span class="collapse-arrow">▶</span>
      </div>
      <div class="collapse-body">
        <div class="param-row">
          <span>Image Enhancement</span>
          <div class="param-pill-group">
            <button class="param-pill active">Standard</button>
            <button class="param-pill">High</button>
          </div>
        </div>
        <div class="param-row">
          <span>Polycount</span>
          <div class="param-pill-group">
            <button class="param-pill">Low (3K)</button>
            <button class="param-pill active">Medium (8K)</button>
            <button class="param-pill">High (20K)</button>
          </div>
        </div>
        <div class="param-row">
          <span>AI Model</span>
          <div class="param-pill-group">
            <button class="param-pill active">Meshy-5</button>
            <button class="param-pill">Meshy-4</button>
          </div>
        </div>
        <div class="param-row">
          <span>Symmetry</span>
          <div class="param-pill-group">
            <button class="param-pill active">Auto</button>
            <button class="param-pill">On</button>
            <button class="param-pill">Off</button>
          </div>
        </div>
        <div class="param-row">
          <span>Lighting</span>
          <div class="param-pill-group">
            <button class="param-pill active">Soft</button>
            <button class="param-pill">Hard</button>
          </div>
        </div>
      </div>
    </div>`;
}

function platformPresetsBlock() {
  return `
    <div>
      <div class="field-label">
        One-click platform format
        <span class="field-info">i
          <span class="tooltip">
            Auto-adjusts polycount, file format, naming and material setup to match the
            target engine — designed to lower the barrier for first-time users.
          </span>
        </span>
      </div>
      <div class="platform-presets">
        <button class="preset-btn" data-preset="default">
          <b>Default</b><small>.glb · template native</small>
        </button>
        <button class="preset-btn" data-preset="roblox">
          <b>🟥 Roblox-ready</b><small>.fbx · ≤10K tris · UV per Roblox spec</small>
        </button>
        <button class="preset-btn" data-preset="unity">
          <b>⬛ Unity-ready</b><small>.fbx · URP material · scaled meters</small>
        </button>
      </div>
    </div>`;
}

function singleHTML(t) {
  return `
    <div class="gen-grid">
      ${previewBlock(t)}
      <div class="form-area">
        ${promptField()}
        ${refField()}
        ${moreSettingsBlock()}
        ${platformPresetsBlock()}
      </div>
    </div>`;
}

function batchHTML(t, assets) {
  const head = `
    <div class="gen-grid">
      ${previewBlock(t)}
      <div class="form-area">
        <div class="batch-toolbar">
          <span class="batch-info">${assets.length} assets queued · same template settings inherited for all</span>
          <div class="batch-actions">
            <button class="tool-btn" id="bulk-upload-btn">📥 Bulk upload</button>
            <button class="tool-btn" id="add-asset-btn">+ Add asset</button>
          </div>
        </div>
        <div id="asset-list">
          ${assets.map((a, i) => assetCardHTML(a, i, assets.length)).join('')}
        </div>
        ${platformPresetsBlock()}
      </div>
    </div>`;
  return head;
}

function assetCardHTML(a, i, total) {
  return `
    <div class="asset-card" data-idx="${i}">
      <div class="asset-head">
        <div class="asset-title">Asset ${i + 1}</div>
        ${total > 1 ? `<button class="asset-remove" data-remove="${i}">✕ Remove</button>` : ''}
      </div>
      <div class="asset-row">
        ${promptField(a.prompt, `a${i}-`)}
        ${refField(a.ref, `a${i}-`)}
      </div>
      <details style="margin-top:10px;">
        <summary style="font-size:12px;color:var(--text-mute);cursor:pointer;">Per-asset settings (optional)</summary>
        <div style="margin-top:10px;">${moreSettingsBlock()}</div>
      </details>
    </div>`;
}

function bindModalBodyEvents() {
  // Collapse toggles
  $$('.modal-body .collapse-section').forEach(sec => {
    const head = sec.querySelector('.collapse-head');
    if (head && !head.dataset.bound) {
      head.dataset.bound = '1';
      head.addEventListener('click', () => sec.classList.toggle('open'));
    }
  });
  // Param pills (mutex within group)
  $$('.modal-body .param-pill-group').forEach(group => {
    group.addEventListener('click', (e) => {
      const btn = e.target.closest('.param-pill');
      if (!btn) return;
      group.querySelectorAll('.param-pill').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
    });
  });
  // Preset buttons
  $$('.modal-body .preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.modal-body .preset-btn').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Batch — add/remove
  if (activeMode === 'batch') {
    $('#add-asset-btn')?.addEventListener('click', () => {
      batchAssets.push({ prompt: '', ref: '' });
      renderModalBody();
    });
    $$('.asset-remove').forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.remove;
      batchAssets.splice(i, 1);
      renderModalBody();
    }));
    $('#bulk-upload-btn')?.addEventListener('click', () => {
      $('#bulk-modal').classList.add('show');
    });
  }
}

/* ---------- Bulk upload modal ---------- */
$('#bulk-close').addEventListener('click', () => $('#bulk-modal').classList.remove('show'));
$('#bulk-modal').addEventListener('click', (e) => {
  if (e.target.id === 'bulk-modal') $('#bulk-modal').classList.remove('show');
});
$$('#bulk-modal .bulk-option').forEach(b => b.addEventListener('click', () => {
  const kind = b.dataset.bulk;
  $('#bulk-modal').classList.remove('show');
  // Mock: simulate bulk import → auto-fill asset list
  const mockBatch = [
    { prompt: 'a chestnut warhorse with golden harness', ref: '' },
    { prompt: 'a polar fox cub with snowflake fur', ref: '' },
    { prompt: 'a bronze griffin guarding a temple', ref: '' },
    { prompt: 'a giant scorpion with crystal tail', ref: '' },
    { prompt: 'a forest elf archer in green cloak', ref: '' }
  ];
  batchAssets = mockBatch;
  renderModalBody();
  showToast(`(demo) Imported 5 prompts from ${kind === 'feishu' ? 'Feishu doc' : 'Excel'}`);
}));

/* ---------- Generate → Workspace progress ---------- */
$('#generate-btn').addEventListener('click', () => {
  if (!activeTemplate) return;
  // Validate
  let prompts;
  if (activeMode === 'single') {
    const v = $('.modal-body textarea')?.value.trim();
    if (!v) { showToast('Please enter a prompt to generate.'); return; }
    prompts = [v];
  } else {
    prompts = $$('.asset-card textarea').map(t => t.value.trim()).filter(Boolean);
    if (prompts.length === 0) { showToast('Please enter at least one prompt.'); return; }
  }
  closeGenModal();
  startWorkspace(activeTemplate, prompts, activeMode);
});

/* =====================================================
 * Workspace — full-page view that mimics meshy.ai
 * Renders different config panels based on mode
 * ===================================================== */

// Mock generations shown in the right gallery
const GALLERY_BASE = [
  { emoji: '🦅', g: 'linear-gradient(135deg, #b08968, #2c1d12)', cloud: false, example: false },
  { emoji: '🚗', g: 'linear-gradient(135deg, #555, #222)', cloud: false, example: false },
  { emoji: '🦅', g: 'linear-gradient(135deg, #aaa, #333)', cloud: false, example: false },
  { emoji: '🏎️', g: 'linear-gradient(135deg, #c11, #500)', cloud: true,  example: false },
  { emoji: '🏎️', g: 'linear-gradient(135deg, #888, #333)', cloud: false, example: false },
  { emoji: '📦', g: 'linear-gradient(135deg, #6b6, #2a3)', cloud: false, example: true },
  { emoji: '🏯', g: 'linear-gradient(135deg, #b08968, #5c3d20)', cloud: false, example: true }
];

// Tracks the active template so the share-video preview can theme itself
let workspaceActiveTemplate = null;

function startWorkspace(template, prompts, mode) {
  // Update credits — single = -20, batch = -20 * count
  const cost = (mode === 'batch' ? prompts.length : 1) * 20;
  const cr = $('.credits');
  if (cr) {
    const cur = parseInt(cr.textContent.replace(/[^\d]/g, ''), 10) || 1240;
    cr.textContent = '⚡ ' + Math.max(0, cur - cost).toLocaleString();
  }

  workspaceActiveTemplate = template;

  // Render the config panel for this mode
  renderWorkspaceConfig(template, prompts, mode);
  // Render the gallery (loading cards depend on mode)
  renderWorkspaceGallery(template, mode, prompts.length);

  // Reset Share-as-Video button to disabled state on each new generation
  resetShareVideoButton();

  // Show "Task created successfully" toast for batch (per Meshy UX in image 2)
  const wsToast = $('#ws-toast');
  if (mode === 'batch') {
    wsToast.hidden = false;
    setTimeout(() => { wsToast.hidden = true; }, 3000);
  } else {
    wsToast.hidden = true;
  }

  // Animate the loading percentages on the leading cards
  animateGalleryProgress(mode, prompts.length);

  // Switch view
  go('workspace');
}

function renderWorkspaceConfig(t, prompts, mode) {
  const config = $('#ws-config');
  if (mode === 'single') {
    config.innerHTML = singleWorkspaceHTML(t, prompts[0]);
  } else {
    config.innerHTML = batchWorkspaceHTML(t, prompts);
  }
  bindWorkspaceConfig();
}

function configTabsHTML(activeIdx) {
  const tabs = ['🖼️', '🎲', '📦'];
  return `
    <div class="ws-config-tabs">
      ${tabs.map((icon, i) => `
        <div class="ws-config-tab ${i === activeIdx ? 'active' : ''}">${icon}</div>
      `).join('')}
    </div>`;
}

function singleWorkspaceHTML(t, prompt) {
  return `
    ${configTabsHTML(0)}
    <div class="ws-config-body">
      <div class="ws-section-head">
        <span>Image</span>
        <div class="ws-section-head-icons">
          <span title="Edit">✎</span><span title="Lighting">💡</span><span title="Notes">📋</span>
        </div>
      </div>
      <div class="ws-image-preview" style="background:${t.gradient};">
        <div class="preview-emoji">${t.emoji}</div>
      </div>
      <div class="ws-tag-pill">
        <span class="pill-num">3</span>
        <span class="pill-text">#ImagineMeshy</span>
      </div>
      <div class="ws-field">
        <div class="ws-field-label">Model Type <span class="info-dot">i</span></div>
        <div class="ws-seg">
          <div class="ws-seg-btn active">Standard</div>
          <div class="ws-seg-btn">Low Poly (Beta)</div>
        </div>
      </div>
      <div class="ws-field">
        <div class="ws-field-label">AI Model <span class="info-dot">i</span><span class="right">Meshy 6 ⌄</span></div>
      </div>
      <div class="ws-toggle-row">
        <span class="label">Image Enhancement <span class="info-dot">i</span></span>
        <div class="ws-toggle on" data-toggle></div>
      </div>
      <div class="ws-toggle-row">
        <span class="label">Multi-view <span style="color:var(--text-mute);font-size:11px;">(Beta)</span> <span class="info-dot">i</span></span>
        <div class="ws-toggle" data-toggle></div>
      </div>
      <div class="ws-toggle-row">
        <span class="label">Pose <span class="info-dot">i</span></span>
        <div class="ws-toggle on" data-toggle></div>
      </div>
      <div class="ws-seg" style="margin-bottom:14px;">
        <div class="ws-seg-btn active">A-Pose</div>
        <div class="ws-seg-btn">T-Pose</div>
        <div class="ws-seg-btn">Custom</div>
      </div>
      <div class="ws-field">
        <div class="ws-field-label">License <span class="info-dot">i</span></div>
        <div class="ws-seg">
          <div class="ws-seg-btn">CC BY 4.0</div>
          <div class="ws-seg-btn active">Private</div>
        </div>
      </div>
    </div>
    <div class="ws-config-foot">
      <div class="ws-foot-meta">
        <span>1 min</span>
        <span class="coin">🪙 20</span>
      </div>
      <button class="ws-generate-btn">✨ Generate</button>
    </div>`;
}

function batchWorkspaceHTML(t, prompts) {
  const total = prompts.length;
  const cost = total * 20;
  // Build mini bulk preview thumbs (show up to 3 inputs + arrow + result)
  const sample = ['💎','🎒','📿'];
  const result = ['🐮','🌸','📦'];
  return `
    ${configTabsHTML(1)}
    <div class="ws-config-body">
      <div class="ws-bulk-preview">
        <div class="ws-bulk-thumbs">
          ${sample.map((e, i) => `<div class="ws-bulk-mini" style="background:${['linear-gradient(135deg,#b08968,#2c1d12)','linear-gradient(135deg,#c11,#500)','linear-gradient(135deg,#ff8a3d,#c14a00)'][i]};display:flex;align-items:center;justify-content:center;font-size:18px;">${e}</div>`).join('')}
          <span class="ws-bulk-arrow">→</span>
          ${result.map((e, i) => `<div class="ws-bulk-mini" style="background:${t.gradient};display:flex;align-items:center;justify-content:center;font-size:18px;">${e}</div>`).join('')}
        </div>
        <div class="ws-bulk-label">💡 Bulk generate multiple 3D models</div>
      </div>

      <div class="ws-images-head">
        <span>Images <span class="count">(${Math.min(total, 10)}/10)</span></span>
        <div class="ws-section-head-icons">
          <span title="Lighting">💡</span><span title="Notes">📋</span>
        </div>
      </div>
      <div class="ws-images-grid">
        ${prompts.slice(0, total).map((_, i) => `
          <div class="ws-image-tile" style="background:${t.gradient};display:flex;align-items:center;justify-content:center;font-size:24px;">
            <span class="ws-image-tile-x">✕</span>
            ${t.emoji}
          </div>`).join('')}
        <div class="ws-image-tile upload">＋</div>
      </div>
      <button class="ws-clear-all">🗑 Clear All</button>

      <div class="ws-tag-pill">
        <span class="pill-num">3</span>
        <span class="pill-text">#ImagineMeshy</span>
      </div>

      <div class="ws-field">
        <div class="ws-field-label">Model Type <span class="info-dot">i</span></div>
        <div class="ws-seg">
          <div class="ws-seg-btn active">Standard</div>
          <div class="ws-seg-btn">Low Poly (Beta)</div>
        </div>
      </div>
      <div class="ws-field">
        <div class="ws-field-label">AI Model <span class="info-dot">i</span><span class="right">Meshy 6 ⌄</span></div>
      </div>
      <div class="ws-toggle-row">
        <span class="label">Image Enhancement <span class="info-dot">i</span></span>
        <div class="ws-toggle on" data-toggle></div>
      </div>
      <div class="ws-field">
        <div class="ws-field-label">Pose <span class="info-dot">i</span></div>
        <div class="ws-seg">
          <div class="ws-seg-btn active">None</div>
          <div class="ws-seg-btn">A-Pose</div>
          <div class="ws-seg-btn">T-Pose</div>
        </div>
      </div>
      <div class="ws-field">
        <div class="ws-field-label">License <span class="info-dot">i</span></div>
      </div>
    </div>
    <div class="ws-config-foot">
      <div class="ws-foot-meta">
        <span>1 min</span>
        <span class="coin">🪙 20 x ${total} = ${cost}</span>
      </div>
      <button class="ws-generate-btn">✨ Batch Generate</button>
    </div>`;
}

function bindWorkspaceConfig() {
  // Toggles
  $$('#ws-config [data-toggle]').forEach(t => {
    t.addEventListener('click', () => t.classList.toggle('on'));
  });
  // Segmented buttons (mutex)
  $$('#ws-config .ws-seg').forEach(seg => {
    seg.addEventListener('click', (e) => {
      const btn = e.target.closest('.ws-seg-btn');
      if (!btn) return;
      seg.querySelectorAll('.ws-seg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}

function renderWorkspaceGallery(t, mode, batchCount) {
  const grid = $('#ws-gallery-grid');
  // Build leading "loading" cards (single: 1 card, batch: 2 cards both loading)
  const loadingCount = mode === 'batch' ? Math.min(2, batchCount) : 1;
  const leadingHTML = Array.from({ length: loadingCount }).map((_, i) => `
    <div class="ws-gen-card ${i === 0 ? 'active' : ''}">
      <div class="ws-gen-progress">
        <div class="ws-gen-progress-circle"></div>
        <div class="ws-gen-percent" data-progress-idx="${i}">0%</div>
      </div>
    </div>`).join('');

  // Then completed cards from gallery base (skip the eagle for clarity since first is loading)
  const completedHTML = GALLERY_BASE.map(c => `
    <div class="ws-gen-card ${c.cloud ? 'cloud' : ''} ${c.example ? 'example' : ''}">
      <div class="ws-gen-card-thumb" style="background:${c.g}"></div>
      <div class="gen-emoji">${c.emoji}</div>
    </div>`).join('');

  grid.innerHTML = leadingHTML + completedHTML;
}

function animateGalleryProgress(mode, batchCount) {
  // Clear any existing tickers
  if (animateGalleryProgress._tms) {
    animateGalleryProgress._tms.forEach(clearInterval);
  }
  animateGalleryProgress._tms = [];

  const loadingCount = mode === 'batch' ? Math.min(2, batchCount) : 1;
  for (let i = 0; i < loadingCount; i++) {
    let p = (i === 0) ? 0 : 8; // batch second card starts a bit ahead
    const tm = setInterval(() => {
      p = Math.min(100, p + (Math.random() * 3 + 1.5));
      const el = document.querySelector(`[data-progress-idx="${i}"]`);
      if (el) el.textContent = Math.floor(p) + '%';
      if (p >= 100) {
        clearInterval(tm);
        // Replace progress card with a finished card
        const cards = $$('#ws-gallery-grid .ws-gen-card');
        const t = workspaceActiveTemplate;
        if (cards[i] && t) {
          cards[i].innerHTML = `
            <div class="ws-gen-card-thumb" style="background:${t.gradient}"></div>
            <div class="gen-emoji">${t.emoji}</div>`;
        }
        // First-finished asset → enable the Share-as-Video button
        if (i === 0) enableShareVideoButton();
      }
    }, 240);
    animateGalleryProgress._tms.push(tm);
  }
}

/* ============ SHARE-AS-VIDEO ============ */
function resetShareVideoButton() {
  const btn = $('#share-video-btn');
  btn.classList.remove('ready');
  btn.disabled = true;
  btn.querySelector('.svb-hint').textContent = 'Waiting for model…';
  btn.title = 'Available once generation completes — produces a multi-angle rotation video you can share.';
}

function enableShareVideoButton() {
  const btn = $('#share-video-btn');
  btn.classList.add('ready');
  btn.disabled = false;
  btn.querySelector('.svb-hint').textContent = 'Ready';
  btn.title = 'Generate a polished, shareable video — multi-angle rotation of your 3D model.';
}

$('#share-video-btn').addEventListener('click', () => {
  if ($('#share-video-btn').disabled) return;
  openShareVideoModal();
});

function openShareVideoModal() {
  const t = workspaceActiveTemplate;
  if (t) {
    // Theme the rotating model preview to match the current template
    const stage = $('#svp-stage');
    stage.style.setProperty('--svp-grad', t.gradient);
    stage.style.setProperty('--svp-emoji', `'${t.emoji}'`);
  }

  // Reset state
  $('#svp-controls').hidden = true;
  $('#svp-status').classList.remove('hidden');
  $('#svp-status').querySelector('span').textContent = 'Generating share video…';
  $('#svp-progress-fill').style.width = '0%';
  $('#svp-angle-label').textContent = 'Front view';

  $('#share-video-modal').classList.add('show');

  // Simulate video render: progress bar + angle label cycling
  const angles = [
    'Front view', 'Three-quarter', 'Side view',
    'Back view', 'Top-down', 'Beauty shot'
  ];
  let p = 0, ai = 0;
  clearInterval(openShareVideoModal._tm);
  openShareVideoModal._tm = setInterval(() => {
    p = Math.min(100, p + (Math.random() * 4 + 3));
    $('#svp-progress-fill').style.width = p + '%';
    // Cycle angle label as p crosses each ~17% interval
    const newAi = Math.min(angles.length - 1, Math.floor(p / (100 / angles.length)));
    if (newAi !== ai) {
      ai = newAi;
      $('#svp-angle-label').textContent = angles[ai];
    }
    if (p >= 100) {
      clearInterval(openShareVideoModal._tm);
      $('#svp-status').classList.add('hidden');
      $('#svp-controls').hidden = false;
      $('#svp-angle-label').textContent = 'Beauty shot';
    }
  }, 180);
}

$('#share-video-close').addEventListener('click', () => {
  $('#share-video-modal').classList.remove('show');
  clearInterval(openShareVideoModal._tm);
});
$('#share-video-modal').addEventListener('click', (e) => {
  if (e.target.id === 'share-video-modal') {
    $('#share-video-modal').classList.remove('show');
    clearInterval(openShareVideoModal._tm);
  }
});

$('#svp-copy-btn').addEventListener('click', () => {
  const inp = $('#svp-link-input');
  inp.select();
  try { document.execCommand('copy'); } catch (e) {}
  const btn = $('#svp-copy-btn');
  btn.textContent = '✓ Copied';
  btn.classList.add('copied');
  setTimeout(() => {
    btn.textContent = '📋 Copy';
    btn.classList.remove('copied');
  }, 1600);
});

// Mock-only share buttons — toast feedback
$$('.svp-share-btn').forEach(b => b.addEventListener('click', () => {
  showToast(`(demo) Would share to: ${b.textContent.trim()}`);
}));

/* ---------- Card click → open modal ---------- */
document.addEventListener('click', (e) => {
  const action = e.target.closest('[data-action]');
  if (action) {
    e.stopPropagation();
    openGenModal(action.dataset.id, action.dataset.action);
    return;
  }
  // Click on card body (not button) → default to single
  const card = e.target.closest('.tcard[data-id]');
  if (card && !e.target.closest('[data-action]')) {
    openGenModal(card.dataset.id, 'single');
  }
});

/* ---------- Init ---------- */
renderHomeTemplates();
renderPageTemplates();
renderCommunity();
