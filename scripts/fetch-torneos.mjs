import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.resolve(__dirname, '..', 'data', 'torneos.json');

const JALISCO_CITIES = [
  'jalisco', 'guadalajara', 'zapopan', 'tlaquepaque', 'tonala', 'tonalá',
  'tlajomulco', 'puerto vallarta', 'vallarta', 'tepatitlan', 'tepatitlán',
  'ciudad guzman', 'ciudad guzmán', 'zapotlan', 'zapotlán', 'lagos de moreno',
  'ocotlan', 'ocotlán', 'chapala', 'ajijic', 'arandas', 'autlan', 'autlán',
  'code jalisco', 'complejo panamericano', 'ajv', 'udg', 'cugdl',
];

const MEXICO_STATES = [
  'mexico', 'méxico', 'cdmx', 'ciudad de mexico', 'monterrey', 'nuevo leon',
  'nuevo león', 'puebla', 'queretaro', 'querétaro', 'leon', 'león', 'guanajuato',
  'aguascalientes', 'colima', 'michoacan', 'michoacán', 'morelia', 'sinaloa',
  'culiacan', 'mazatlan', 'sonora', 'hermosillo', 'baja california', 'tijuana',
  'chihuahua', 'veracruz', 'yucatan', 'yucatán', 'merida', 'mérida', 'hidalgo',
  'san luis potosi', 'coahuila', 'tamaulipas', 'oaxaca', 'chiapas', 'nayarit',
  'tepic', 'zacatecas', 'durango', 'morelos', 'cuernavaca', 'tlaxcala',
  'quintana roo', 'cancun', 'tabasco', 'campeche', 'conade', 'fmvb', 'conadeip',
];

export const SEARCH_QUERIES = [
  { q: 'convocatoria torneo voleibol varonil Jalisco 2026 OR 2027', hint: 'Web' },
  { q: 'convocatoria voleibol 2008 2009 2010 varonil Jalisco OR Guadalajara', hint: 'Web' },
  { q: 'torneo voleibol juvenil varonil Guadalajara Zapopan inscripcion', hint: 'Web' },
  { q: 'convocatoria nacional voleibol FMVB CONADE varonil 2026 OR 2027', hint: 'FMVB / CONADE' },
  { q: 'copa voleibol varonil Mexico inscripcion 2026 OR 2027', hint: 'Web' },
  { q: 'site:instagram.com convocatoria torneo voleibol Jalisco OR Mexico varonil', hint: 'Instagram' },
  { q: 'site:facebook.com convocatoria torneo voleibol Jalisco varonil', hint: 'Facebook' },
  { q: 'site:youtube.com convocatoria torneo voleibol Jalisco OR Mexico', hint: 'YouTube' },
];

export const VERIFIED_BASE_ITEMS = [
  {
    id: 'conade-on-2027-voleibol',
    title: 'Olimpiada Nacional CONADE 2027 — Anexo Técnico Oficial de Voleibol (Varonil)',
    category: 'sub_2008',
    categoryLabel: '2008 y menores · Juvenil',
    branch: 'Varonil y Femenil',
    region: 'Jalisco / Nacional',
    isJalisco: true,
    location: 'Etapa Estatal (CODE Jalisco) → Regional → Final Nacional México',
    eventDate: 'Ciclo 2026–2027 (Registro PASINAC desde Feb 2027)',
    deadline: 'Consultar etapa estatal en CODE Jalisco / Municipio',
    cost: 'Gratuito vía selectivo estatal / municipal',
    prizes: 'Medallas nacionales CONADE y selección estatal',
    requirements: 'Categorías Varonil oficiales 2027: Infantil Menor (2014-2013), Infantil Mayor (2012-2011), Juvenil Menor (2010-2009) y Juvenil Mayor (2008-2007). CURP, acta y registro PASINAC.',
    url: 'https://www.gob.mx/cms/uploads/attachment/file/1107200/Voleibol_ON_2027.pdf',
    registrationUrl: 'https://www.gob.mx/cms/uploads/attachment/file/1107200/Voleibol_ON_2027.pdf',
    source: 'PDF Oficial CONADE',
    sourceType: 'oficial',
    verified: true,
    publishedAt: '2026-09-21',
  },
  {
    id: 'juegos-bancarios-gdl-2027',
    title: 'Juegos Bancarios Guadalajara 2027 — Convocatoria Voleibol',
    category: 'libre',
    categoryLabel: 'Libre / Abierta',
    branch: 'Varonil y Femenil',
    region: 'Jalisco',
    isJalisco: true,
    location: 'Guadalajara, Jalisco',
    eventDate: 'Temporada 2027',
    deadline: 'Revisar calendario de inscripción en portal oficial',
    cost: 'Según convocatoria 2027',
    prizes: 'Trofeos y medallas',
    requirements: 'Consultar bases 2027 y cédula de inscripción en sitio oficial.',
    url: 'https://www.juegosbancarios.org.mx/guadalajara/voleibol/',
    registrationUrl: 'https://www.juegosbancarios.org.mx/guadalajara/voleibol/',
    source: 'Portal Guadalajara',
    sourceType: 'web',
    verified: true,
    publishedAt: '2026-12-01',
  },
  {
    id: 'weplay-jalisco-voleibol',
    title: 'Torneos Activos de Voleibol en Jalisco (Liga de Voleibol Jalisco / Complejo Panamericano)',
    category: 'libre',
    categoryLabel: 'Juvenil y Libre',
    branch: 'Varonil y Femenil',
    region: 'Jalisco',
    isJalisco: true,
    location: 'Complejo Panamericano de Voleibol · Guadalajara, Jalisco',
    eventDate: 'Torneos relámpago y ligas continuas 2026–2027',
    deadline: 'Abierto según fecha de cada torneo',
    cost: 'Variable por torneo (ver ficha en WePlay)',
    prizes: 'Premiación en efectivo / trofeos según fuerza',
    requirements: 'Registro de equipo en línea con ficha de jugadores.',
    url: 'https://weplay.one/mx/torneos/jalisco/voleibol',
    registrationUrl: 'https://weplay.one/mx/torneos/jalisco/voleibol',
    source: 'WePlay Jalisco',
    sourceType: 'web',
    verified: true,
    publishedAt: '2026-11-01',
  },
  {
    id: 'voleibol-mas-que-pasion-mx',
    title: 'Directorio Nacional de Convocatorias de Voleibol en México (Varonil 2008–2012, Juvenil y Libre)',
    category: 'sub_2008',
    categoryLabel: '2008 y menores · Juvenil · Libre',
    branch: 'Varonil y Femenil',
    region: 'México',
    isJalisco: false,
    location: 'Múltiples sedes en México (Hidalgo, Yucatán, Jalisco, Bajío, Norte)',
    eventDate: 'Calendario nacional 2026–2027',
    deadline: 'Ver cada convocatoria publicada',
    cost: 'Variable según copa',
    prizes: 'Efectivo, trofeos y medallas',
    requirements: 'Incluye copas nacionales con categorías 2011-2012, 2009-2010, Juvenil y Libre Varonil.',
    url: 'https://voleibolmasquepasion.com/',
    registrationUrl: 'https://voleibolmasquepasion.com/',
    source: 'Voleibol Más Que Pasión',
    sourceType: 'web',
    verified: true,
    publishedAt: '2026-12-15',
  },
];

export const MONITORED_SOURCES = [
  { name: 'CONADE Anexo Técnico Voleibol 2027 (PDF)', url: 'https://www.gob.mx/cms/uploads/attachment/file/1107200/Voleibol_ON_2027.pdf', tag: 'Oficial' },
  { name: 'FMVB — Federación Mexicana de Voleibol', url: 'https://fmvb.com.mx/', tag: 'Oficial' },
  { name: 'CODE Jalisco', url: 'https://www.codejalisco.gob.mx/', tag: 'Jalisco' },
  { name: 'WePlay — Torneos Voleibol Jalisco', url: 'https://weplay.one/mx/torneos/jalisco/voleibol', tag: 'Jalisco' },
  { name: 'Voleibol Más Que Pasión (Convocatorias MX)', url: 'https://voleibolmasquepasion.com/', tag: 'México' },
  { name: 'CONADEIP — Voleibol Juvenil y Primera Fuerza', url: 'https://www.conadeip.org/', tag: 'Nacional' },
];

function normText(s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function decodeXml(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isVaronilRelevant(text) {
  const n = normText(text);
  const mentionsVoley = /\b(voleibol|volleyball|voley|voli)\b/.test(n);
  if (!mentionsVoley) return false;
  const hasFemenil = /\b(femenil|femenino|damas|mujeres)\b/.test(n);
  const hasVaronil = /\b(varonil|varon|masculino|hombres|ambas ramas|mixto)\b/.test(n);
  if (hasFemenil && !hasVaronil) return false;
  return true;
}

export function classifyCategory(text) {
  const n = normText(text);
  if (
    /\b(2008|2009|2010|2011|2012|2013|2014|2015)\b/.test(n) ||
    /\b(sub[\s-]?1[3-8]|infantil mayor|infantil menor|menores de 18|u1[4-8])\b/.test(n)
  ) {
    return { category: 'sub_2008', categoryLabel: '2008 y menores' };
  }
  if (/\b(juvenil|sub[\s-]?19|sub[\s-]?20|sub[\s-]?21|sub[\s-]?23|preparatoria|prepa|conadems|universitari[oa]|u19|u20|u21)\b/.test(n)) {
    return { category: 'juvenil', categoryLabel: 'Juvenil Menor / Mayor' };
  }
  return { category: 'libre', categoryLabel: 'Libre / Abierta' };
}

export function detectSourceType(url, fallback = 'web') {
  const u = String(url || '').toLowerCase();
  if (u.includes('instagram.com')) return { source: 'Instagram', sourceType: 'instagram' };
  if (u.includes('facebook.com') || u.includes('fb.com') || u.includes('fb.me')) return { source: 'Facebook', sourceType: 'facebook' };
  if (u.includes('youtube.com') || u.includes('youtu.be')) return { source: 'YouTube', sourceType: 'youtube' };
  if (u.includes('tiktok.com')) return { source: 'TikTok', sourceType: 'tiktok' };
  if (u.endsWith('.pdf') || u.includes('.pdf?')) return { source: 'Convocatoria PDF', sourceType: 'oficial' };
  if (u.includes('gob.mx') || u.includes('fmvb') || u.includes('codejalisco') || u.includes('conadeip')) {
    return { source: 'Portal Oficial', sourceType: 'oficial' };
  }
  const fb = normText(fallback);
  if (fb.includes('instagram')) return { source: 'Instagram', sourceType: 'instagram' };
  if (fb.includes('facebook')) return { source: 'Facebook', sourceType: 'facebook' };
  if (fb.includes('youtube')) return { source: 'YouTube', sourceType: 'youtube' };
  return { source: fallback || 'Web', sourceType: 'web' };
}

export function extractDetails(title, snippet = '') {
  const full = `${title} ${snippet}`;
  const n = normText(full);
  const isJalisco = JALISCO_CITIES.some((c) => n.includes(normText(c)));
  const isMexico = isJalisco || MEXICO_STATES.some((s) => n.includes(normText(s)));

  const costMatch = full.match(/\$[\s]?[\d,]+(?:\.\d{2})?(?:\s*(?:mxn|pesos))?/i);
  const dateMatch = full.match(/\b(\d{1,2}\s+de\s+(?:enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)(?:\s+(?:de|del)\s+202\d)?)/i);
  const hasBoth = /\b(femenil|femenino)\b/.test(n) && /\b(varonil|masculino)\b/.test(n);

  let location = isJalisco ? 'Jalisco, México' : 'México';
  if (n.includes('guadalajara')) location = 'Guadalajara, Jalisco';
  else if (n.includes('zapopan')) location = 'Zapopan, Jalisco';
  else if (n.includes('tepatitlan')) location = 'Tepatitlán, Jalisco';
  else if (n.includes('vallarta')) location = 'Puerto Vallarta, Jalisco';
  else if (n.includes('tlaquepaque')) location = 'Tlaquepaque, Jalisco';
  else if (n.includes('tlajomulco')) location = 'Tlajomulco, Jalisco';
  else if (n.includes('ciudad guzman') || n.includes('zapotlan')) location = 'Ciudad Guzmán, Jalisco';
  else if (n.includes('lagos de moreno')) location = 'Lagos de Moreno, Jalisco';

  return {
    isJalisco,
    isMexico,
    region: isJalisco ? 'Jalisco' : 'México',
    location,
    branch: hasBoth ? 'Varonil y Femenil' : 'Varonil',
    cost: costMatch ? costMatch[0] : 'Consultar en convocatoria',
    eventDate: dateMatch ? dateMatch[1] : 'Ver fechas en enlace',
  };
}

function slugId(url, title) {
  const base = normText(`${title}-${url}`).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  let hash = 0;
  for (let i = 0; i < base.length; i += 1) hash = (hash * 31 + base.charCodeAt(i)) >>> 0;
  return `${base.slice(0, 32)}-${hash.toString(36)}`;
}

async function fetchWithTimeout(url, timeoutMs = 8000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; VoleyRadarMX/1.0; +https://github.com)',
        'Accept-Language': 'es-MX,es;q=0.9',
      },
    });
    if (!res.ok) return '';
    return await res.text();
  } catch {
    return '';
  } finally {
    clearTimeout(t);
  }
}

async function fetchGoogleNewsRss(query, hint) {
  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(query)}&hl=es-419&gl=MX&ceid=MX:es-419`;
  const xml = await fetchWithTimeout(url, 8000);
  if (!xml) return [];
  const found = [];
  const items = xml.match(/<item>[\s\S]*?<\/item>/g) || [];
  for (const raw of items.slice(0, 10)) {
    const title = decodeXml((raw.match(/<title>([\s\S]*?)<\/title>/) || [])[1]);
    const link = decodeXml((raw.match(/<link>([\s\S]*?)<\/link>/) || [])[1]);
    const desc = decodeXml((raw.match(/<description>([\s\S]*?)<\/description>/) || [])[1]);
    const pub = decodeXml((raw.match(/<pubDate>([\s\S]*?)<\/pubDate>/) || [])[1]);
    const srcName = decodeXml((raw.match(/<source[^>]*>([\s\S]*?)<\/source>/) || [])[1]);
    if (!title || !link) continue;
    if (!isVaronilRelevant(`${title} ${desc}`)) continue;
    const det = extractDetails(title, desc);
    if (!det.isMexico) continue;
    const cat = classifyCategory(`${title} ${desc}`);
    const src = detectSourceType(link, srcName || hint);
    const pubIso = pub && !Number.isNaN(Date.parse(pub)) ? new Date(pub).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10);
    found.push({
      id: slugId(link, title),
      title: title.slice(0, 160),
      category: cat.category,
      categoryLabel: cat.categoryLabel,
      branch: det.branch,
      region: det.region,
      isJalisco: det.isJalisco,
      location: det.location,
      eventDate: det.eventDate,
      deadline: 'Ver fecha límite en convocatoria',
      cost: det.cost,
      prizes: 'Ver convocatoria completa',
      requirements: desc.slice(0, 260) || 'Abrir enlace para revisar requisitos y ficha de inscripción.',
      url: link,
      registrationUrl: link,
      source: src.source,
      sourceType: src.sourceType,
      verified: false,
      publishedAt: pubIso,
    });
  }
  return found;
}

async function fetchDuckDuckGo(query, hint) {
  const url = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`;
  const html = await fetchWithTimeout(url, 8000);
  if (!html) return [];
  const found = [];
  const blocks = html.split(/class="result__body"/g).slice(1, 10);
  for (const b of blocks) {
    const aMatch = b.match(/class="result__a"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/);
    if (!aMatch) continue;
    let href = decodeXml(aMatch[1]);
    const uddg = href.match(/uddg=([^&]+)/);
    if (uddg) {
      try { href = decodeURIComponent(uddg[1]); } catch { /* keep */ }
    }
    if (!/^https?:\/\//i.test(href)) continue;
    const title = decodeXml(aMatch[2]);
    const snip = decodeXml((b.match(/class="result__snippet"[^>]*>([\s\S]*?)<\/a>|class="result__snippet"[^>]*>([\s\S]*?)<\/div>/) || [])[1] || '');
    if (!title || !isVaronilRelevant(`${title} ${snip}`)) continue;
    const det = extractDetails(title, snip);
    if (!det.isMexico) continue;
    const cat = classifyCategory(`${title} ${snip}`);
    const src = detectSourceType(href, hint);
    found.push({
      id: slugId(href, title),
      title: title.slice(0, 160),
      category: cat.category,
      categoryLabel: cat.categoryLabel,
      branch: det.branch,
      region: det.region,
      isJalisco: det.isJalisco,
      location: det.location,
      eventDate: det.eventDate,
      deadline: 'Ver fecha límite en enlace',
      cost: det.cost,
      prizes: 'Ver convocatoria completa',
      requirements: snip.slice(0, 260) || 'Abrir enlace para consultar ficha de inscripción y bases.',
      url: href,
      registrationUrl: href,
      source: src.source,
      sourceType: src.sourceType,
      verified: false,
      publishedAt: new Date().toISOString().slice(0, 10),
    });
  }
  return found;
}

export function mergeAndRank(existing = [], incoming = []) {
  const byKey = new Map();
  const add = (item) => {
    if (!item || !item.url || !item.title) return;
    const key = normText(item.url).replace(/[?#].*$/, '').replace(/\/+$/, '');
    const prev = byKey.get(key);
    if (!prev || item.verified || (!prev.verified && String(item.publishedAt) > String(prev.publishedAt))) {
      byKey.set(key, item);
    }
  };
  for (const x of existing) add(x);
  for (const x of VERIFIED_BASE_ITEMS) add(x);
  for (const x of incoming) add(x);

  const catWeight = { sub_2008: 0, juvenil: 1, libre: 2 };
  return Array.from(byKey.values())
    .sort((a, b) => {
      if (Boolean(b.isJalisco) !== Boolean(a.isJalisco)) return b.isJalisco ? 1 : -1;
      if ((catWeight[a.category] ?? 9) !== (catWeight[b.category] ?? 9)) {
        return (catWeight[a.category] ?? 9) - (catWeight[b.category] ?? 9);
      }
      if (Boolean(b.verified) !== Boolean(a.verified)) return b.verified ? 1 : -1;
      return String(b.publishedAt || '').localeCompare(String(a.publishedAt || ''));
    })
    .slice(0, 120);
}

export async function runScraper() {
  let existing = [];
  try {
    const raw = await fs.readFile(DATA_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.tournaments)) existing = parsed.tournaments;
  } catch { /* first run */ }

  const discovered = [];
  const queryLogs = [];

  for (const item of SEARCH_QUERIES) {
    const [rssRes, ddgRes] = await Promise.all([
      fetchGoogleNewsRss(item.q, item.hint),
      fetchDuckDuckGo(item.q, item.hint),
    ]);
    discovered.push(...rssRes, ...ddgRes);
    queryLogs.push({ query: item.q, rss: rssRes.length, web: ddgRes.length });
  }

  const tournaments = mergeAndRank(existing, discovered);
  const payload = {
    updatedAt: new Date().toISOString(),
    focus: 'Voleibol Varonil · Jalisco y México (Prioridad 2008 y menores)',
    stats: {
      total: tournaments.length,
      jalisco: tournaments.filter((t) => t.isJalisco).length,
      sub2008: tournaments.filter((t) => t.category === 'sub_2008').length,
      juvenil: tournaments.filter((t) => t.category === 'juvenil').length,
      libre: tournaments.filter((t) => t.category === 'libre').length,
      newFoundThisRun: discovered.length,
    },
    monitoredSources: MONITORED_SOURCES,
    queryLogs,
    tournaments,
  };

  await fs.mkdir(path.dirname(DATA_PATH), { recursive: true });
  await fs.writeFile(DATA_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(`Updated ${DATA_PATH}: ${tournaments.length} tournaments (${discovered.length} matches this run)`);
  return payload;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  runScraper().catch((err) => {
    console.error('Scraper error:', err);
    process.exit(1);
  });
}
