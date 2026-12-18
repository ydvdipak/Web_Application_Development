import {
  GENRES,
  OBJECT_LIBRARY,
  HOOK_STYLES,
  POV_OPTIONS,
  rollRandomObjects,
  generateStoryStarter
} from '/shared/generator.js';

const STORAGE_KEYS = {
  HISTORY: 'storyspark.history.v1',
  FAVORITES: 'storyspark.favorites.v1',
  THEME: 'storyspark.theme.v1'
};

const HOOK_LABELS = {
  'in-medias-res': 'In Medias Res',
  discovery: 'Startling Discovery',
  sensory: 'Slow Burn',
  confession: 'Confession'
};

const POV_LABELS = {
  first: 'First Person',
  third: 'Close Third',
  second: 'Second Person'
};

const state = {
  selectedGenreId: GENRES[0].id,
  obj1: null,
  obj2: null,
  lock1: false,
  lock2: false,
  hookStyle: 'auto',
  pov: 'auto',
  currentStarter: null,
  history: loadStorage(STORAGE_KEYS.HISTORY, []),
  favorites: loadStorage(STORAGE_KEYS.FAVORITES, []),
  activeTab: 'history',
  archiveQuery: ''
};

const els = {
  genreGrid: document.getElementById('genre-grid'),
  genreTagline: document.getElementById('genre-tagline'),
  randomGenreBtn: document.getElementById('random-genre-btn'),
  rollBothBtn: document.getElementById('roll-both-btn'),
  obj1Card: document.getElementById('object-card-1'),
  obj2Card: document.getElementById('object-card-2'),
  obj1Input: document.getElementById('obj1-input'),
  obj2Input: document.getElementById('obj2-input'),
  obj1Category: document.getElementById('obj1-category'),
  obj2Category: document.getElementById('obj2-category'),
  lockObj1Btn: document.getElementById('lock-obj1-btn'),
  lockObj2Btn: document.getElementById('lock-obj2-btn'),
  rerollObj1Btn: document.getElementById('reroll-obj1-btn'),
  rerollObj2Btn: document.getElementById('reroll-obj2-btn'),
  objectSuggestions: document.getElementById('object-suggestions'),
  hookSelect: document.getElementById('hook-select'),
  povSelect: document.getElementById('pov-select'),
  generateBtn: document.getElementById('generate-btn'),
  outGenreBadge: document.getElementById('out-genre-badge'),
  outHookBadge: document.getElementById('out-hook-badge'),
  outPovBadge: document.getElementById('out-pov-badge'),
  outWordCount: document.getElementById('out-word-count'),
  outSeed: document.getElementById('out-seed'),
  outObj1Pill: document.getElementById('out-obj1-pill'),
  outObj2Pill: document.getElementById('out-obj2-pill'),
  openingParagraph: document.getElementById('opening-paragraph'),
  copyBtn: document.getElementById('copy-btn'),
  copyBtnText: document.getElementById('copy-btn-text'),
  variationBtn: document.getElementById('variation-btn'),
  favoriteBtn: document.getElementById('favorite-btn'),
  favoriteIcon: document.getElementById('favorite-icon'),
  favoriteText: document.getElementById('favorite-text'),
  continueBtn: document.getElementById('continue-btn'),
  sparksList: document.getElementById('sparks-list'),
  writerPanel: document.getElementById('writer-panel'),
  draftTextarea: document.getElementById('draft-textarea'),
  draftWordCount: document.getElementById('draft-word-count'),
  copyDraftBtn: document.getElementById('copy-draft-btn'),
  downloadDraftBtn: document.getElementById('download-draft-btn'),
  closeWriterBtn: document.getElementById('close-writer-btn'),
  openLibraryBtn: document.getElementById('open-library-btn'),
  historyCountBadge: document.getElementById('history-count-badge'),
  drawerBackdrop: document.getElementById('drawer-backdrop'),
  libraryDrawer: document.getElementById('library-drawer'),
  closeDrawerBtn: document.getElementById('close-drawer-btn'),
  tabHistory: document.getElementById('tab-history'),
  tabFavorites: document.getElementById('tab-favorites'),
  archiveSearch: document.getElementById('archive-search'),
  exportArchiveBtn: document.getElementById('export-archive-btn'),
  clearArchiveBtn: document.getElementById('clear-archive-btn'),
  archiveList: document.getElementById('archive-list'),
  themeToggleBtn: document.getElementById('theme-toggle-btn'),
  themeIcon: document.getElementById('theme-icon'),
  themeLabel: document.getElementById('theme-label'),
  toast: document.getElementById('toast')
};

function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

let toastTimer = null;
function showToast(message) {
  els.toast.textContent = message;
  els.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.hidden = true;
  }, 2200);
}

function applyTheme(theme) {
  const next = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  els.themeIcon.textContent = next === 'dark' ? '\u2600' : '\u263D';
  els.themeLabel.textContent = next === 'dark' ? 'Parchment' : 'Midnight';
  saveStorage(STORAGE_KEYS.THEME, next);
}

function initControls() {
  // Genres
  els.genreGrid.textContent = '';
  for (const genre of GENRES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'genre-pill';
    btn.dataset.genreId = genre.id;
    btn.setAttribute('role', 'radio');
    btn.style.setProperty('--pill-accent', genre.accent);

    const dot = document.createElement('span');
    dot.className = 'genre-dot';
    dot.setAttribute('aria-hidden', 'true');

    const label = document.createElement('span');
    label.textContent = genre.name;

    btn.append(dot, label);
    btn.addEventListener('click', () => {
      selectGenre(genre.id);
      generateAndRender();
    });
    els.genreGrid.appendChild(btn);
  }

  // Object suggestions datalist
  els.objectSuggestions.textContent = '';
  for (const item of OBJECT_LIBRARY) {
    const option = document.createElement('option');
    option.value = item.label;
    els.objectSuggestions.appendChild(option);
  }

  // Hook & POV selects
  els.hookSelect.textContent = '';
  for (const h of HOOK_STYLES) {
    const opt = document.createElement('option');
    opt.value = h.id;
    opt.textContent = h.label;
    els.hookSelect.appendChild(opt);
  }

  els.povSelect.textContent = '';
  for (const p of POV_OPTIONS) {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = p.label;
    els.povSelect.appendChild(opt);
  }
}

function selectGenre(genreId) {
  state.selectedGenreId = genreId;
  const genre = GENRES.find((g) => g.id === genreId) || GENRES[0];
  document.documentElement.style.setProperty('--genre-accent', genre.accent);
  els.genreTagline.textContent = `${genre.badge} — ${genre.tagline}`;

  for (const btn of els.genreGrid.querySelectorAll('.genre-pill')) {
    const isActive = btn.dataset.genreId === genre.id;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-checked', String(isActive));
  }
}

function findObjectCategory(label) {
  const normalized = String(label || '').trim().toLowerCase();
  const match = OBJECT_LIBRARY.find((o) => o.label.toLowerCase() === normalized);
  return match ? match.category : 'Custom Object';
}

function syncObjectInputs() {
  els.obj1Input.value = state.obj1.label;
  els.obj2Input.value = state.obj2.label;
  els.obj1Category.textContent = state.obj1.category || findObjectCategory(state.obj1.label);
  els.obj2Category.textContent = state.obj2.category || findObjectCategory(state.obj2.label);
}

function animateObjectCard(cardEl) {
  cardEl.classList.add('rolling');
  setTimeout(() => cardEl.classList.remove('rolling'), 150);
}

function rollObjects({ rollFirst = true, rollSecond = true } = {}) {
  const keep1 = (!rollFirst || state.lock1) ? state.obj1?.label : null;
  const keep2 = (!rollSecond || state.lock2) ? state.obj2?.label : null;

  if (keep1 && keep2) {
    showToast('Both objects are locked — unlock one to roll!');
    return false;
  }

  const [next1, next2] = rollRandomObjects({ keepFirst: keep1, keepSecond: keep2 });
  if (!keep1) {
    state.obj1 = next1;
    animateObjectCard(els.obj1Card);
  }
  if (!keep2) {
    state.obj2 = next2;
    animateObjectCard(els.obj2Card);
  }
  syncObjectInputs();
  return true;
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Safely renders the paragraph text with <mark> highlights around both objects.
 */
function renderHighlightedParagraph(container, text, terms) {
  container.textContent = '';
  const validTerms = terms
    .map((t) => String(t || '').trim())
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);

  if (!validTerms.length) {
    container.textContent = text;
    return;
  }

  const pattern = new RegExp(`(${validTerms.map(escapeRegExp).join('|')})`, 'gi');
  const parts = text.split(pattern);

  for (const part of parts) {
    if (!part) continue;
    const isMatch = validTerms.some((t) => t.toLowerCase() === part.toLowerCase());
    if (isMatch) {
      const mark = document.createElement('mark');
      mark.className = 'object-highlight';
      mark.textContent = part;
      container.appendChild(mark);
    } else {
      container.appendChild(document.createTextNode(part));
    }
  }
}

function isStarterFavorited(starter) {
  if (!starter) return false;
  return state.favorites.some((item) =>
    item.seed === starter.seed &&
    item.genre.id === starter.genre.id &&
    item.paragraph === starter.paragraph
  );
}

function updateFavoriteButton() {
  const favorited = isStarterFavorited(state.currentStarter);
  els.favoriteBtn.setAttribute('aria-pressed', String(favorited));
  els.favoriteBtn.classList.toggle('btn-favorite-active', favorited);
  els.favoriteIcon.textContent = favorited ? '\u2605' : '\u2606';
  els.favoriteText.textContent = favorited ? 'Saved' : 'Save Spark';
}

function renderStarter(starter, { recordHistory = true } = {}) {
  state.currentStarter = starter;
  selectGenre(starter.genre.id);

  els.outGenreBadge.textContent = starter.genre.name;
  els.outHookBadge.textContent = HOOK_LABELS[starter.hookStyle] || starter.hookStyle;
  els.outPovBadge.textContent = POV_LABELS[starter.pov] || starter.pov;
  els.outWordCount.textContent = `${starter.wordCount} words`;
  els.outSeed.textContent = `#${starter.seed}`;

  els.outObj1Pill.textContent = starter.objects[0];
  els.outObj2Pill.textContent = starter.objects[1];

  renderHighlightedParagraph(els.openingParagraph, starter.paragraph, starter.objects);

  els.sparksList.textContent = '';
  for (const question of starter.sparks) {
    const li = document.createElement('li');
    li.textContent = question;
    els.sparksList.appendChild(li);
  }

  if (recordHistory) {
    state.history = [starter, ...state.history.filter((h) => h.id !== starter.id)].slice(0, 30);
    saveStorage(STORAGE_KEYS.HISTORY, state.history);
  }

  updateFavoriteButton();
  updateArchiveBadge();
  if (els.libraryDrawer.classList.contains('open')) {
    renderArchiveList();
  }
}

function generateAndRender() {
  const obj1Val = els.obj1Input.value.trim();
  const obj2Val = els.obj2Input.value.trim();

  if (!obj1Val || !obj2Val) {
    rollObjects({ rollFirst: !obj1Val, rollSecond: !obj2Val });
  }

  const starter = generateStoryStarter({
    genreId: state.selectedGenreId,
    object1: els.obj1Input.value.trim(),
    object2: els.obj2Input.value.trim(),
    hookStyle: state.hookStyle,
    pov: state.pov
  });

  renderStarter(starter, { recordHistory: true });
}

function updateArchiveBadge() {
  const total = state.favorites.length > 0 ? state.favorites.length : state.history.length;
  els.historyCountBadge.textContent = String(total);
}

function toggleLock(slot) {
  if (slot === 1) {
    state.lock1 = !state.lock1;
    els.lockObj1Btn.setAttribute('aria-pressed', String(state.lock1));
    els.lockObj1Btn.querySelector('.lock-icon').textContent = state.lock1 ? '\uD83D\uDD12' : '\uD83D\uDD13';
    els.obj1Card.classList.toggle('locked', state.lock1);
  } else {
    state.lock2 = !state.lock2;
    els.lockObj2Btn.setAttribute('aria-pressed', String(state.lock2));
    els.lockObj2Btn.querySelector('.lock-icon').textContent = state.lock2 ? '\uD83D\uDD12' : '\uD83D\uDD13';
    els.obj2Card.classList.toggle('locked', state.lock2);
  }
}

function updateDraftWordCount() {
  const text = els.draftTextarea.value.trim();
  const count = text ? text.split(/\s+/).length : 0;
  els.draftWordCount.textContent = `${count} ${count === 1 ? 'word' : 'words'}`;
}

function openWriterPanel() {
  if (!state.currentStarter) return;
  const currentDraft = els.draftTextarea.value.trim();
  if (!currentDraft || currentDraft === state.lastLoadedStarterParagraph) {
    els.draftTextarea.value = `${state.currentStarter.paragraph}\n\n`;
  } else if (!currentDraft.includes(state.currentStarter.paragraph)) {
    els.draftTextarea.value = `${state.currentStarter.paragraph}\n\n${currentDraft}`;
  }
  state.lastLoadedStarterParagraph = state.currentStarter.paragraph;
  els.writerPanel.hidden = false;
  updateDraftWordCount();
  els.draftTextarea.focus();
  els.draftTextarea.setSelectionRange(els.draftTextarea.value.length, els.draftTextarea.value.length);
  els.writerPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function downloadMarkdown(filename, content) {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function openDrawer() {
  els.drawerBackdrop.hidden = false;
  els.libraryDrawer.classList.add('open');
  els.libraryDrawer.setAttribute('aria-hidden', 'false');
  renderArchiveList();
}

function closeDrawer() {
  els.drawerBackdrop.hidden = true;
  els.libraryDrawer.classList.remove('open');
  els.libraryDrawer.setAttribute('aria-hidden', 'true');
}

function renderArchiveList() {
  const source = state.activeTab === 'favorites' ? state.favorites : state.history;
  const q = state.archiveQuery.trim().toLowerCase();
  const items = q
    ? source.filter((item) =>
        item.genre.name.toLowerCase().includes(q) ||
        item.objects.some((o) => o.toLowerCase().includes(q)) ||
        item.paragraph.toLowerCase().includes(q)
      )
    : source;

  els.archiveList.textContent = '';

  if (!items.length) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = state.activeTab === 'favorites'
      ? 'No saved favorites yet. Click "Save Spark" on any opening you love.'
      : 'No matching story starters found.';
    els.archiveList.appendChild(empty);
    return;
  }

  for (const item of items) {
    const card = document.createElement('div');
    card.className = 'archive-item';

    const top = document.createElement('div');
    top.className = 'archive-item-top';

    const label = document.createElement('strong');
    label.textContent = `${item.genre.name} · ${item.objects.join(' + ')}`;

    const seedSpan = document.createElement('span');
    seedSpan.className = 'mono';
    seedSpan.textContent = `#${item.seed}`;
    top.append(label, seedSpan);

    const text = document.createElement('p');
    text.className = 'archive-item-text';
    text.textContent = item.paragraph;

    const actions = document.createElement('div');
    actions.className = 'archive-item-actions';

    const loadBtn = document.createElement('button');
    loadBtn.type = 'button';
    loadBtn.className = 'btn btn-secondary btn-sm';
    loadBtn.textContent = 'Load';
    loadBtn.addEventListener('click', () => {
      state.obj1 = { id: 'loaded-1', label: item.objects[0], category: findObjectCategory(item.objects[0]) };
      state.obj2 = { id: 'loaded-2', label: item.objects[1], category: findObjectCategory(item.objects[1]) };
      syncObjectInputs();
      renderStarter(item, { recordHistory: false });
      closeDrawer();
      showToast('Loaded story starter into studio');
    });

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'btn btn-ghost btn-sm';
    removeBtn.textContent = 'Remove';
    removeBtn.addEventListener('click', () => {
      if (state.activeTab === 'favorites') {
        state.favorites = state.favorites.filter((f) => f.id !== item.id);
        saveStorage(STORAGE_KEYS.FAVORITES, state.favorites);
        updateFavoriteButton();
      } else {
        state.history = state.history.filter((h) => h.id !== item.id);
        saveStorage(STORAGE_KEYS.HISTORY, state.history);
      }
      updateArchiveBadge();
      renderArchiveList();
    });

    actions.append(loadBtn, removeBtn);
    card.append(top, text, actions);
    els.archiveList.appendChild(card);
  }
}

function bindEvents() {
  els.randomGenreBtn.addEventListener('click', () => {
    const others = GENRES.filter((g) => g.id !== state.selectedGenreId);
    const chosen = others[Math.floor(Math.random() * others.length)] || GENRES[0];
    selectGenre(chosen.id);
    generateAndRender();
  });

  els.rollBothBtn.addEventListener('click', () => {
    if (rollObjects({ rollFirst: true, rollSecond: true })) {
      generateAndRender();
    }
  });

  els.rerollObj1Btn.addEventListener('click', () => {
    if (state.lock1) toggleLock(1);
    rollObjects({ rollFirst: true, rollSecond: false });
    generateAndRender();
  });

  els.rerollObj2Btn.addEventListener('click', () => {
    if (state.lock2) toggleLock(2);
    rollObjects({ rollFirst: false, rollSecond: true });
    generateAndRender();
  });

  els.lockObj1Btn.addEventListener('click', () => toggleLock(1));
  els.lockObj2Btn.addEventListener('click', () => toggleLock(2));

  els.obj1Input.addEventListener('input', (e) => {
    const val = e.target.value;
    const category = findObjectCategory(val);
    state.obj1 = { id: 'custom-1', label: val, category };
    els.obj1Category.textContent = category;
  });

  els.obj2Input.addEventListener('input', (e) => {
    const val = e.target.value;
    const category = findObjectCategory(val);
    state.obj2 = { id: 'custom-2', label: val, category };
    els.obj2Category.textContent = category;
  });

  els.hookSelect.addEventListener('change', (e) => {
    state.hookStyle = e.target.value;
    generateAndRender();
  });

  els.povSelect.addEventListener('change', (e) => {
    state.pov = e.target.value;
    generateAndRender();
  });

  els.generateBtn.addEventListener('click', () => {
    generateAndRender();
  });

  els.variationBtn.addEventListener('click', () => {
    generateAndRender();
  });

  els.copyBtn.addEventListener('click', async () => {
    if (!state.currentStarter) return;
    try {
      await navigator.clipboard.writeText(state.currentStarter.paragraph);
      els.copyBtnText.textContent = 'Copied!';
      showToast('Opening paragraph copied to clipboard');
      setTimeout(() => {
        els.copyBtnText.textContent = 'Copy Paragraph';
      }, 1800);
    } catch {
      showToast('Copy failed — please select text manually');
    }
  });

  els.favoriteBtn.addEventListener('click', () => {
    if (!state.currentStarter) return;
    if (isStarterFavorited(state.currentStarter)) {
      state.favorites = state.favorites.filter(
        (item) => !(item.seed === state.currentStarter.seed && item.paragraph === state.currentStarter.paragraph)
      );
      showToast('Removed from Saved Favorites');
    } else {
      state.favorites = [state.currentStarter, ...state.favorites];
      showToast('Saved to Favorites');
    }
    saveStorage(STORAGE_KEYS.FAVORITES, state.favorites);
    updateFavoriteButton();
    updateArchiveBadge();
  });

  els.continueBtn.addEventListener('click', openWriterPanel);
  els.closeWriterBtn.addEventListener('click', () => {
    els.writerPanel.hidden = true;
  });
  els.draftTextarea.addEventListener('input', updateDraftWordCount);

  els.copyDraftBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(els.draftTextarea.value);
      showToast('Draft copied to clipboard');
    } catch {
      showToast('Unable to copy draft');
    }
  });

  els.downloadDraftBtn.addEventListener('click', () => {
    const starter = state.currentStarter;
    const header = starter
      ? `# ${starter.genre.name} Story Draft\n> Objects: ${starter.objects.join(', ')}\n\n`
      : '# Story Draft\n\n';
    downloadMarkdown('story-draft.md', `${header}${els.draftTextarea.value}`);
    showToast('Exported story-draft.md');
  });

  els.openLibraryBtn.addEventListener('click', openDrawer);
  els.closeDrawerBtn.addEventListener('click', closeDrawer);
  els.drawerBackdrop.addEventListener('click', closeDrawer);

  els.tabHistory.addEventListener('click', () => {
    state.activeTab = 'history';
    els.tabHistory.classList.add('active');
    els.tabFavorites.classList.remove('active');
    els.tabHistory.setAttribute('aria-selected', 'true');
    els.tabFavorites.setAttribute('aria-selected', 'false');
    renderArchiveList();
  });

  els.tabFavorites.addEventListener('click', () => {
    state.activeTab = 'favorites';
    els.tabFavorites.classList.add('active');
    els.tabHistory.classList.remove('active');
    els.tabFavorites.setAttribute('aria-selected', 'true');
    els.tabHistory.setAttribute('aria-selected', 'false');
    renderArchiveList();
  });

  els.archiveSearch.addEventListener('input', (e) => {
    state.archiveQuery = e.target.value;
    renderArchiveList();
  });

  els.exportArchiveBtn.addEventListener('click', () => {
    const source = state.activeTab === 'favorites' ? state.favorites : state.history;
    if (!source.length) {
      showToast('Nothing to export yet');
      return;
    }
    const md = source
      .map((item, idx) =>
        `## ${idx + 1}. ${item.genre.name} (${item.objects.join(' + ')})\n\n${item.paragraph}\n\n*Seed #${item.seed}*`
      )
      .join('\n\n---\n\n');
    downloadMarkdown(`storyspark-${state.activeTab}.md`, `# StorySpark ${state.activeTab}\n\n${md}\n`);
    showToast(`Exported ${source.length} sparks`);
  });

  els.clearArchiveBtn.addEventListener('click', () => {
    if (state.activeTab === 'favorites') {
      state.favorites = [];
      saveStorage(STORAGE_KEYS.FAVORITES, []);
      updateFavoriteButton();
    } else {
      state.history = [];
      saveStorage(STORAGE_KEYS.HISTORY, []);
    }
    updateArchiveBadge();
    renderArchiveList();
  });

  els.themeToggleBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  document.addEventListener('keydown', (e) => {
    const tag = (document.activeElement?.tagName || '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea' || tag === 'select';

    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      generateAndRender();
      return;
    }

    if (!typing && (e.key === 'r' || e.key === 'R')) {
      e.preventDefault();
      if (rollObjects({ rollFirst: true, rollSecond: true })) {
        generateAndRender();
      }
    }

    if (e.key === 'Escape' && els.libraryDrawer.classList.contains('open')) {
      closeDrawer();
    }
  });
}

function bootstrap() {
  const savedTheme = loadStorage(STORAGE_KEYS.THEME, 'light');
  applyTheme(savedTheme);
  initControls();
  bindEvents();
  rollObjects({ rollFirst: true, rollSecond: true });
  generateAndRender();
}

bootstrap();
