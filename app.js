const SAVED_KEY = 'voleyradar_saved_v1';

let data = { updatedAt: '', tournaments: [], monitoredSources: [] };
let activeCat = 'sub_2008';
let activeType = 'open';
let activeRegion = 'all';
let activeSource = 'all';
let searchTerm = '';
let activeItem = null;

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function todayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function isActiveTournament(t) {
  if (!t) return false;
  if (t.ongoingPortal) return true;
  if (t.eventEndIso && String(t.eventEndIso) < todayIso()) return false;
  return true;
}

function matchesType(t, typeFilter) {
  const open = t.openToPublic !== false && t.tournamentType !== 'selectivo';
  if (typeFilter === 'open') return open;
  if (typeFilter === 'selectivo') return !open;
  return t.tournamentType === typeFilter;
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => { el.hidden = true; }, 2500);
}

function getSavedIds() {
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}

function toggleSaved(id) {
  const set = getSavedIds();
  const added = !set.has(id);
  if (added) set.add(id);
  else set.delete(id);
  try { localStorage.setItem(SAVED_KEY, JSON.stringify([...set])); } catch { /* ignore */ }
  showToast(added ? 'Guardado en favoritos ★' : 'Quitado de favoritos');
  render();
  if (activeItem && activeItem.id === id) openModal(activeItem);
}

/* Two-state dark-mode toggle (Modern Web Guidance) */
(function initTheme() {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const btn = document.getElementById('theme-toggle');
  if (!meta || !btn) return;
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  const sys = () => (mq.matches ? 'dark' : 'light');
  btn.addEventListener('click', () => {
    const cur = meta.content === 'dark' || meta.content === 'light' ? meta.content : sys();
    const target = cur === 'dark' ? 'light' : 'dark';
    try {
      if (target === sys()) { localStorage.removeItem('color-scheme'); meta.content = 'light dark'; }
      else { localStorage.setItem('color-scheme', target); meta.content = target; }
    } catch { meta.content = target; }
  });
  window.addEventListener('storage', (e) => {
    if (e.key === 'color-scheme') meta.content = e.newValue ?? 'light dark';
  });
})();

function formatDate(iso) {
  if (!iso) return 'Sin datos';
  try {
    return new Intl.DateTimeFormat('es-MX', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function formatWhatsApp(t) {
  return [
    `🏐 *${t.title}*`,
    `🎯 Tipo: ${t.tournamentTypeLabel || 'Torneo Abierto'}`,
    `📍 Lugar: ${t.location}`,
    `🏷️ Categoría: ${t.categoryLabel} (${t.branch})`,
    `📅 Fecha: ${t.eventDate}`,
    `⏳ Inscripción: ${t.deadline}`,
    `💵 Costo: ${t.cost}`,
    `🔗 Convocatoria: ${t.url}`,
  ].join('\n');
}

function openModal(item) {
  activeItem = item;
  const saved = getSavedIds().has(item.id);
  document.getElementById('d-category').textContent = `${item.categoryLabel} · ${item.region}`;
  document.getElementById('d-title').textContent = item.title;
  document.getElementById('d-type').textContent = item.tournamentTypeLabel || (item.openToPublic === false ? '🏛️ Selectivo / Oficial' : '🏆 Copa / Club');
  document.getElementById('d-location').textContent = item.location || '—';
  document.getElementById('d-date').textContent = item.eventDate || '—';
  document.getElementById('d-deadline').textContent = item.deadline || '—';
  document.getElementById('d-cost').textContent = item.cost || '—';
  document.getElementById('d-source').textContent = `${item.branch || 'Varonil'} · ${item.source || 'Web'}`;
  document.getElementById('d-prizes').textContent = item.prizes || 'Ver convocatoria';
  document.getElementById('d-req').textContent = item.requirements || 'Ver enlace oficial';
  document.getElementById('d-save').textContent = saved ? '★ Guardado' : '☆ Guardar';
  const link = document.getElementById('d-link');
  link.href = /^https?:\/\//i.test(item.registrationUrl || item.url) ? (item.registrationUrl || item.url) : '#';
  const dlg = document.getElementById('detail-dialog');
  if (!dlg.open) dlg.showModal();
}

function typePillClass(t) {
  if (t.tournamentType === 'relampago') return 'pill-relampago';
  if (t.tournamentType === 'selectivo' || t.openToPublic === false) return 'pill-selectivo';
  return 'pill-open';
}

function render() {
  const activeAll = (Array.isArray(data.tournaments) ? data.tournaments : []).filter(isActiveTournament);
  const openAll = activeAll.filter((t) => matchesType(t, 'open'));
  const scopedByType = activeAll.filter((t) => matchesType(t, activeType));
  const saved = getSavedIds();

  document.getElementById('last-updated').textContent = formatDate(data.updatedAt);
  document.getElementById('status-summary').textContent =
    `${openAll.length} abiertos vigentes · ${activeAll.length - openAll.length} selectivo(s) aparte · 0 vencidos`;

  document.getElementById('kpi-total').textContent = String(openAll.length);
  document.getElementById('kpi-jalisco').textContent = String(openAll.filter((t) => t.isJalisco).length);
  document.getElementById('kpi-sub2008').textContent = String(openAll.filter((t) => t.category === 'sub_2008').length);
  document.getElementById('kpi-saved').textContent = String(activeAll.filter((t) => saved.has(t.id)).length);

  document.getElementById('cnt-sub2008').textContent = String(scopedByType.filter((t) => t.category === 'sub_2008').length);
  document.getElementById('cnt-juvenil').textContent = String(scopedByType.filter((t) => t.category === 'juvenil').length);
  document.getElementById('cnt-libre').textContent = String(scopedByType.filter((t) => t.category === 'libre').length);
  document.getElementById('cnt-all').textContent = String(scopedByType.length);
  document.getElementById('cnt-saved').textContent = String(activeAll.filter((t) => saved.has(t.id)).length);

  const q = searchTerm.trim().toLowerCase();
  const baseList = activeCat === 'saved' ? activeAll : scopedByType;
  const filtered = baseList.filter((t) => {
    if (activeCat === 'saved' && !saved.has(t.id)) return false;
    if (activeCat !== 'all' && activeCat !== 'saved' && t.category !== activeCat) return false;
    if (activeRegion === 'jalisco' && !t.isJalisco) return false;
    if (activeRegion === 'mexico' && t.isJalisco) return false;
    if (activeSource !== 'all' && t.sourceType !== activeSource) return false;
    if (q) {
      const hay = `${t.title} ${t.location} ${t.categoryLabel} ${t.tournamentTypeLabel} ${t.requirements} ${t.source}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const grid = document.getElementById('cards-grid');
  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-box">No hay torneos vigentes con este filtro ahorita (los torneos ya pasados se ocultan automáticamente). Prueba cambiar a <strong>Todos</strong> o usa el <strong>Radar directo en redes</strong> de abajo para buscar convocatorias recién publicadas en Facebook/Instagram.</div>`;
  } else {
    grid.innerHTML = filtered
      .map((t) => {
        const isSaved = saved.has(t.id);
        return `
        <article class="t-card">
          <div class="t-card-head">
            <span class="pill ${typePillClass(t)}">${esc(t.tournamentTypeLabel || '🏆 Copa / Club')}</span>
            <span class="pill ${t.isJalisco ? 'pill-jal' : 'pill-mx'}">${t.isJalisco ? '★ Jalisco' : esc(t.region)}</span>
            <span class="pill pill-cat">${esc(t.categoryLabel)}</span>
            <span class="pill pill-src">${esc(t.source)}</span>
          </div>
          <h3>${esc(t.title)}</h3>
          <div class="t-meta">
            <div><strong>Lugar:</strong> ${esc(t.location)}</div>
            <div><strong>Fecha:</strong> ${esc(t.eventDate)}</div>
            <div><strong>Costo:</strong> ${esc(t.cost)}</div>
          </div>
          <div class="t-card-actions">
            <button type="button" class="btn btn-primary btn-sm" data-open="${esc(t.id)}">Ver detalles</button>
            <button type="button" class="btn btn-secondary btn-sm" data-save="${esc(t.id)}" aria-label="Guardar favorito">${isSaved ? '★' : '☆'}</button>
            <a class="btn btn-secondary btn-sm" href="${esc(t.url)}" target="_blank" rel="noopener noreferrer">Abrir ↗</a>
          </div>
        </article>`;
      })
      .join('');
  }

  const sBox = document.getElementById('sources-list');
  sBox.innerHTML = (data.monitoredSources || [])
    .map((s) => `<a class="source-chip" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.name)} · <span class="muted">${esc(s.tag)}</span> ↗</a>`)
    .join('');
}

async function loadData(manual = false) {
  try {
    const res = await fetch(`./data/torneos.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    data = await res.json();
    render();
    if (manual) showToast('Torneos vigentes actualizados.');
  } catch (err) {
    console.error(err);
    document.getElementById('last-updated').textContent = 'Error al cargar';
    if (manual) showToast('No se pudo recargar data/torneos.json');
  }
}

document.querySelectorAll('.cat-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeCat = btn.dataset.cat;
    document.querySelectorAll('.cat-tab').forEach((b) => {
      b.classList.toggle('is-active', b === btn);
      b.setAttribute('aria-selected', String(b === btn));
    });
    render();
  });
});

document.querySelectorAll('[data-type]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeType = btn.dataset.type;
    document.querySelectorAll('[data-type]').forEach((b) => b.classList.toggle('is-active', b === btn));
    render();
  });
});

document.querySelectorAll('[data-region]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeRegion = btn.dataset.region;
    document.querySelectorAll('[data-region]').forEach((b) => b.classList.toggle('is-active', b === btn));
    render();
  });
});

document.getElementById('source-filter')?.addEventListener('change', (e) => {
  activeSource = e.target.value;
  render();
});

document.getElementById('q-input')?.addEventListener('input', (e) => {
  searchTerm = e.target.value;
  render();
});

document.getElementById('btn-refresh')?.addEventListener('click', () => loadData(true));

document.getElementById('cards-grid')?.addEventListener('click', (e) => {
  const openBtn = e.target.closest('[data-open]');
  if (openBtn) {
    const item = data.tournaments.find((t) => t.id === openBtn.dataset.open);
    if (item) openModal(item);
    return;
  }
  const saveBtn = e.target.closest('[data-save]');
  if (saveBtn) toggleSaved(saveBtn.dataset.save);
});

document.getElementById('d-close')?.addEventListener('click', () => document.getElementById('detail-dialog')?.close());
document.getElementById('detail-dialog')?.addEventListener('click', (e) => {
  if (e.target.id === 'detail-dialog') e.target.close();
});
document.getElementById('d-save')?.addEventListener('click', () => {
  if (activeItem) toggleSaved(activeItem.id);
});
document.getElementById('d-wa')?.addEventListener('click', async () => {
  if (!activeItem) return;
  try {
    await navigator.clipboard.writeText(formatWhatsApp(activeItem));
    showToast('Copiado para WhatsApp.');
  } catch {
    showToast('No se pudo copiar.');
  }
});

loadData(false);
