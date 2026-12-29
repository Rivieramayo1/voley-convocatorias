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
  'ayotlan', 'ayotlán', 'tequila', 'el salto', 'zapotlanejo', 'ameca',
  'code jalisco', 'complejo panamericano', 'ajv', 'udg', 'cugdl', 'tapatia', 'tapatía',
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
  'evga', 'bajio', 'bajío', 'occidente',
];

const MONTHS_ES = {
  enero: 1, ene: 1,
  febrero: 2, feb: 2,
  marzo: 3, mar: 3,
  abril: 4, abr: 4,
  mayo: 5, may: 5,
  junio: 6, jun: 6,
  julio: 7, jul: 7,
  agosto: 8, ago: 8,
  septiembre: 9, sep: 9, sept: 9,
  octubre: 10, oct: 10,
  noviembre: 11, nov: 11,
  diciembre: 12, dic: 12,
};

export const TOURNAMENT_TYPE_META = {
  relampago: { label: '⚡ Relámpago', openToPublic: true },
  copa_club: { label: '🏆 Copa / Club', openToPublic: true },
  liga: { label: '📋 Liga Abierta', openToPublic: true },
  selectivo: { label: '🏛️ Selectivo / Oficial', openToPublic: false },
};

export function buildSearchQueries(now = new Date()) {
  const y = now.getUTCFullYear();
  const nextY = y + 1;
  const years = now.getUTCMonth() >= 9 ? `${nextY}` : `${y} OR ${nextY}`;
  return [
    { q: `"torneo relampago" voleibol varonil Jalisco OR Guadalajara OR Zapopan ${years}`, hint: 'Web' },
    { q: `"torneo relampago" voleibol varonil Mexico inscripcion ${years}`, hint: 'Web' },
    { q: `convocatoria copa voleibol clubes varonil Jalisco OR Guadalajara ${years}`, hint: 'Web' },
    { q: `"Copa EVGA" OR "Torneo EVGA" OR "Torneo Nova" OR "Copa Guadalajara" OR "Copa Zapopan" voleibol ${years}`, hint: 'Web' },
    { q: `convocatoria torneo voleibol varonil 2008 OR 2009 OR 2010 clubes Jalisco OR Mexico ${years}`, hint: 'Web' },
    { q: `convocatoria liga OR cuadrangular OR hexagonal voleibol varonil Guadalajara OR Zapopan OR Jalisco`, hint: 'Web' },
    { q: `site:instagram.com convocatoria torneo OR copa OR relampago voleibol varonil Jalisco OR Mexico`, hint: 'Instagram' },
    { q: `site:facebook.com "convocatoria" "torneo" OR "relampago" OR "copa" voleibol varonil Jalisco OR Guadalajara`, hint: 'Facebook' },
    { q: `site:facebook.com "inscripcion abierta" OR "inscripciones abiertas" torneo voleibol varonil Mexico`, hint: 'Facebook' },
    { q: `site:youtube.com convocatoria copa OR torneo voleibol varonil Jalisco OR Mexico ${years}`, hint: 'YouTube' },
  ];
}

const WEPLAY_STATE_SLUGS = [
  { slug: 'jalisco', region: 'Jalisco', isJalisco: true },
  { slug: 'aguascalientes', region: 'Aguascalientes', isJalisco: false },
  { slug: 'guanajuato', region: 'Guanajuato', isJalisco: false },
  { slug: 'nuevo-leon', region: 'Nuevo León', isJalisco: false },
  { slug: 'ciudad-de-mexico', region: 'CDMX', isJalisco: false },
  { slug: 'queretaro', region: 'Querétaro', isJalisco: false },
  { slug: 'michoacan', region: 'Michoacán', isJalisco: false },
  { slug: 'colima', region: 'Colima', isJalisco: false },
  { slug: 'nayarit', region: 'Nayarit', isJalisco: false },
];

export const VERIFIED_BASE_ITEMS = [
  {
    id: 'weplay-jalisco-relampago',
    title: 'Torneos Relámpago y Copas de Clubes en Jalisco (WePlay.One)',
    category: 'libre',
    categoryLabel: 'Juvenil y Libre',
    tournamentType: 'relampago',
    tournamentTypeLabel: TOURNAMENT_TYPE_META.relampago.label,
    openToPublic: true,
    branch: 'Varonil y Femenil',
    region: 'Jalisco',
    isJalisco: true,
    location: 'Guadalajara, Zapopan y municipios de Jalisco',
    eventDate: 'Cartelera activa 2027 (torneos de fin de semana y relámpago)',
    eventEndIso: null,
    deadline: 'Abierto según fecha de cada torneo publicado',
    cost: 'Variable por torneo (ver ficha de inscripción)',
    prizes: 'Premiación en efectivo y trofeos según fuerza',
    requirements: 'Inscripción directa para equipos y clubes independientes. No requiere clasificación estatal.',
    url: 'https://weplay.one/mx/torneos/jalisco/voleibol',
    registrationUrl: 'https://weplay.one/mx/torneos/jalisco/voleibol',
    source: 'WePlay Jalisco',
    sourceType: 'web',
    verified: true,
    ongoingPortal: true,
    publishedAt: '2026-12-29',
  },
  {
    id: 'voleibol-mas-que-pasion-mx',
    title: 'Directorio de Copas Abiertas de Voleibol en México (Voleibol Más Que Pasión)',
    category: 'sub_2008',
    categoryLabel: '2008 y menores · Juvenil · Libre',
    tournamentType: 'copa_club',
    tournamentTypeLabel: TOURNAMENT_TYPE_META.copa_club.label,
    openToPublic: true,
    branch: 'Varonil y Femenil',
    region: 'México',
    isJalisco: false,
    location: 'Sedes en todo México (Jalisco, Bajío, Centro y Norte)',
    eventDate: 'Calendario abierto de copas 2027',
    eventEndIso: null,
    deadline: 'Ver cierre de inscripción en cada copa',
    cost: 'Variable según copa de clubes',
    prizes: 'Efectivo, trofeos y medallas',
    requirements: 'Portal especializado en copas abiertas donde puede inscribirse cualquier club o equipo en categorías 2011-2012, 2009-2010, Juvenil y Libre Varonil.',
    url: 'https://voleibolmasquepasion.com/',
    registrationUrl: 'https://voleibolmasquepasion.com/',
    source: 'Voleibol Más Que Pasión',
    sourceType: 'web',
    verified: true,
    ongoingPortal: true,
    publishedAt: '2026-12-29',
  },
  {
    id: 'festival-infantil-juvenil-2027',
    title: 'Festival Nacional Infantil y Juvenil de Voleibol 2027 (Abierto a Clubes y Escuelas)',
    category: 'sub_2008',
    categoryLabel: '2008 y menores · Juvenil',
    tournamentType: 'copa_club',
    tournamentTypeLabel: TOURNAMENT_TYPE_META.copa_club.label,
    openToPublic: true,
    branch: 'Varonil y Femenil',
    region: 'México (Bajío · a ~2.5 h de GDL)',
    isJalisco: false,
    location: 'Poliforum León, Guanajuato (cercano a Jalisco)',
    eventDate: 'Verano 2027 (habitualmente julio · convocatoria 2027 por publicarse)',
    eventEndIso: '2027-07-31',
    deadline: 'Apertura de inscripciones en primavera 2027 (portal FMVB)',
    cost: 'Cuota por equipo + afiliación de club',
    prizes: 'Trofeos y medallas nacionales por categoría',
    requirements: 'A diferencia de Olimpiada Nacional, este Festival SÍ es abierto a clubes independientes y escuelas de todo México (Infantil, 2009-2010, Juvenil Menor y Mayor).',
    url: 'https://leon-mexico.com/eventos/festival-nacional-infantil-y-juvenil-de-voleibol/',
    registrationUrl: 'https://fmvb.com.mx/',
    source: 'Calendario Clubes MX',
    sourceType: 'web',
    verified: true,
    ongoingPortal: false,
    publishedAt: '2026-12-29',
  },
  {
    id: 'copa-evga-seguimiento-2027',
    title: 'Copa Nacional de Voleibol EVGA — Radar Edición 2027 (Abierto a Clubes)',
    category: 'sub_2008',
    categoryLabel: '2008 y menores · Juvenil · Libre',
    tournamentType: 'copa_club',
    tournamentTypeLabel: TOURNAMENT_TYPE_META.copa_club.label,
    openToPublic: true,
    branch: 'Varonil y Femenil',
    region: 'México (Occidente / Aguascalientes)',
    isJalisco: false,
    location: 'Aguascalientes / Región Occidente (equipos de Jalisco y todo México)',
    eventDate: 'Edición 2027 (se realiza habitualmente en otoño; seguir publicación oficial)',
    eventEndIso: '2027-10-31',
    deadline: 'Revisar apertura de inscripciones en redes EVGA',
    cost: 'Inscripción abierta por club/equipo',
    prizes: 'Trofeos, medallas y premiación por categoría',
    requirements: 'Torneo invitacional abierto a clubes formativos y competitivos de todo el país (sin selectivo estatal). Usa el enlace para ver las publicaciones más recientes de EVGA.',
    url: 'https://www.google.com/search?q=%22Copa+Nacional+de+Voleibol+EVGA%22+OR+%22Torneo+EVGA%22+convocatoria+2027',
    registrationUrl: 'https://www.facebook.com/search/posts/?q=Copa%20Nacional%20de%20Voleibol%20EVGA%20convocatoria',
    source: 'Radar Copas Clubes',
    sourceType: 'facebook',
    verified: true,
    ongoingPortal: true,
    publishedAt: '2026-12-29',
  },
  {
    id: 'conade-on-2027-voleibol',
    title: 'Olimpiada Nacional CONADE 2027 — Anexo Técnico Oficial (Solo Selectivo Estatal)',
    category: 'sub_2008',
    categoryLabel: '2008 y menores · Juvenil',
    tournamentType: 'selectivo',
    tournamentTypeLabel: TOURNAMENT_TYPE_META.selectivo.label,
    openToPublic: false,
    branch: 'Varonil y Femenil',
    region: 'Jalisco / Nacional',
    isJalisco: true,
    location: 'Etapa Estatal (CODE Jalisco) → Regional → Final Nacional México',
    eventDate: 'Ciclo 2027 (Registro PASINAC desde Feb 2027)',
    eventEndIso: '2027-06-30',
    deadline: 'Solo vía selectivo municipal / estatal de CODE Jalisco',
    cost: 'Gratuito (requiere clasificación en selectivo estatal)',
    prizes: 'Medallas nacionales CONADE',
    requirements: 'Torneo oficial cerrado (no es inscripción libre de club). Categorías 2027: 2014-2013, 2012-2011, 2010-2009 y 2008-2007.',
    url: 'https://www.gob.mx/cms/uploads/attachment/file/1107200/Voleibol_ON_2027.pdf',
    registrationUrl: 'https://www.gob.mx/cms/uploads/attachment/file/1107200/Voleibol_ON_2027.pdf',
    source: 'PDF Oficial CONADE',
    sourceType: 'oficial',
    verified: true,
    ongoingPortal: false,
    publishedAt: '2026-12-29',
  },
];

export const MONITORED_SOURCES = [
  { name: 'WePlay — Torneos Relámpago y Copas Jalisco', url: 'https://weplay.one/mx/torneos/jalisco/voleibol', tag: 'Abiertos · Jalisco' },
  { name: 'Voleibol Más Que Pasión (Copas Abiertas MX)', url: 'https://voleibolmasquepasion.com/', tag: 'Abiertos · México' },
  { name: 'Festival Infantil y Juvenil (Abierto a Clubes)', url: 'https://leon-mexico.com/eventos/festival-nacional-infantil-y-juvenil-de-voleibol/', tag: 'Clubes · Bajío' },
  { name: 'FMVB — Federación Mexicana de Voleibol', url: 'https://fmvb.com.mx/', tag: 'Federación' },
  { name: 'CODE Jalisco', url: 'https://www.codejalisco.gob.mx/', tag: 'Selectivos' },
];

export function normText(s) {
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

export function isPastRecap(text) {
  const n = normText(text);
  const recapPatterns = [
    /\b(concluye|concluyo|finaliza|finalizo|termino|termina con exito|clausuran|clausuro)\b/,
    /\b(se corono|se coronan|campeon de|campeones de|gano medalla|ganan medalla|conquista el titulo)\b/,
    /\b(brillo en|brillan en|destaca en|arraso en|obtiene medalla|resultados de la jornada)\b/,
    /\b(forma parte de la seleccion de prepa|seleccion de voleibol.*preparatoria|alumnos de 1|visoria para alumnos)\b/,
  ];
  if (recapPatterns.some((rx) => rx.test(n))) return true;
  // Must look like a tournament/cup/league/call, not generic news
  const looksLikeEvent = /\b(convocatoria|torneo|copa|relampago|inscripcion|inscripciones|liga|cuadrangular|hexagonal|festival|campeonato|abierto|invitacional|evga|nova)\b/.test(n);
  return !looksLikeEvent;
}

export function classifyTournamentType(text, url = '') {
  const n = normText(`${text} ${url}`);
  const selectivoRx = /\b(olimpiada nacional|juegos nacionales conade|nacionales conade|conade 202|copa panamericana|norceca|final four|final six|juegos panamericanos|juegos bancarios|universiada|conadeip|conadems|etapa estatal|macroregional|selectivo estatal|seleccion nacional|seleccion de prepa|intercolegial cerrado)\b/;
  if (selectivoRx.test(n)) {
    return {
      tournamentType: 'selectivo',
      tournamentTypeLabel: TOURNAMENT_TYPE_META.selectivo.label,
      openToPublic: false,
    };
  }
  const relampagoRx = /\b(relampago|express|cuadrangular|hexagonal|triangular|octagonal|reta con premio|fin de semana|1 dia|un dia)\b/;
  if (relampagoRx.test(n)) {
    return {
      tournamentType: 'relampago',
      tournamentTypeLabel: TOURNAMENT_TYPE_META.relampago.label,
      openToPublic: true,
    };
  }
  const ligaRx = /\b(liga municipal|liga metropolitana|liga de voleibol|torneo semanal|torneo dominical|torneo sabatino|temporada regular|apertura 202|clausura 202)\b/;
  if (ligaRx.test(n)) {
    return {
      tournamentType: 'liga',
      tournamentTypeLabel: TOURNAMENT_TYPE_META.liga.label,
      openToPublic: true,
    };
  }
  return {
    tournamentType: 'copa_club',
    tournamentTypeLabel: TOURNAMENT_TYPE_META.copa_club.label,
    openToPublic: true,
  };
}

export function classifyCategory(text) {
  const n = normText(text);
  if (
    /\b(2008|2009|2010|2011|2012|2013|2014|2015)\b/.test(n) ||
    /\b(sub[\s-]?1[3-8]|infantil mayor|infantil menor|menores de 18|u1[4-8])\b/.test(n)
  ) {
    return { category: 'sub_2008', categoryLabel: '2008 y menores' };
  }
  if (/\b(juvenil|sub[\s-]?19|sub[\s-]?20|sub[\s-]?21|sub[\s-]?23|preparatoria|prepa|u19|u20|u21)\b/.test(n)) {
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
  if (u.includes('weplay.one')) return { source: 'WePlay', sourceType: 'web' };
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

function toIsoDate(y, m, d) {
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (Number.isNaN(dt.getTime())) return null;
  return dt.toISOString().slice(0, 10);
}

/**
 * Extracts event date and determines whether the tournament has already passed.
 * Carefully distinguishes event years (2020-2030) from player birth years (2006-2016).
 */
export function extractEventDateInfo(title, snippet = '', publishedAt = '', now = new Date()) {
  const full = `${title} ${snippet}`;
  const n = normText(full);
  const todayIso = now.toISOString().slice(0, 10);
  const currentYear = now.getUTCFullYear();

  const pubDate = publishedAt && !Number.isNaN(Date.parse(publishedAt)) ? new Date(publishedAt) : null;
  const pubYear = pubDate ? pubDate.getUTCFullYear() : currentYear;

  // Find explicit event years (2020-2030) excluding "rumbo a ... 2027"
  const withoutRumbo = n.replace(/rumbo\s+a\s+[^.,;\n]*?\b202\d\b/g, '');
  const eventYears = [...withoutRumbo.matchAll(/\b(202\d|2030)\b/g)].map((m) => Number(m[1]));
  const maxEventYear = eventYears.length ? Math.max(...eventYears) : null;

  // Pattern 1: "20 al 26 de julio de 2027", "29 y 30 de noviembre 2025", "15 de marzo", or "01 Nov", "30-31 Oct"
  const monthNames = Object.keys(MONTHS_ES).join('|');
  const rangeRx = new RegExp(
    `\\b(?:del?\\s+)?(\\d{1,2})(?:\\s*(?:al|a|y|-)\\s*(\\d{1,2}))?(?:\\s+de)?\\s+(${monthNames})(?:\\.?)(?:\\s+(?:de|del)?\\s*(202\\d|2030))?\\b`,
    'gi'
  );
  const allMatches = [...n.matchAll(rangeRx)];
  if (allMatches.length) {
    // Use the last date match (end of multi-month range like "30-31 Oct y 01 Nov")
    const m = allMatches[allMatches.length - 1];
    const startDay = Number(m[1]);
    const endDay = m[2] ? Number(m[2]) : startDay;
    const monthNum = MONTHS_ES[m[3].toLowerCase()];
    let year = m[4] ? Number(m[4]) : null;
    if (!year) {
      if (maxEventYear) {
        year = maxEventYear;
      } else {
        year = pubYear;
        if (pubDate && pubDate.getUTCMonth() + 1 >= 10 && monthNum <= 3) {
          year = pubYear + 1;
        }
      }
    }
    const eventEndIso = toIsoDate(year, monthNum, endDay);
    return {
      eventDate: `${m[0]}`,
      eventEndIso,
      isExpired: Boolean(eventEndIso && eventEndIso < todayIso),
    };
  }

  // Pattern 2: ISO date YYYY-MM-DD in text
  const isoM = full.match(/\b(202\d|2030)-(\d{2})-(\d{2})\b/);
  if (isoM) {
    const eventEndIso = `${isoM[1]}-${isoM[2]}-${isoM[3]}`;
    return {
      eventDate: eventEndIso,
      eventEndIso,
      isExpired: eventEndIso < todayIso,
    };
  }

  // Pattern 3: Explicit past event year only (e.g. "Copa Jalisco 2025" when now is 2026/2027)
  if (maxEventYear && maxEventYear < currentYear) {
    return {
      eventDate: `Edición ${maxEventYear}`,
      eventEndIso: `${maxEventYear}-12-31`,
      isExpired: true,
    };
  }

  // Pattern 4: No explicit future date — check if publication itself is stale (> 45 days old)
  if (pubDate) {
    const ageDays = (now.getTime() - pubDate.getTime()) / (1000 * 60 * 60 * 24);
    if (ageDays > 45 && (!maxEventYear || maxEventYear <= currentYear)) {
      return {
        eventDate: 'Publicación antigua',
        eventEndIso: pubDate.toISOString().slice(0, 10),
        isExpired: true,
      };
    }
  }

  return {
    eventDate: maxEventYear && maxEventYear >= currentYear ? `Temporada ${maxEventYear} (ver fecha en enlace)` : 'Ver fechas en enlace',
    eventEndIso: null,
    isExpired: false,
  };
}

export function extractDetails(title, snippet = '', publishedAt = '', now = new Date()) {
  const full = `${title} ${snippet}`;
  const n = normText(full);
  const isJalisco = JALISCO_CITIES.some((c) => n.includes(normText(c)));
  const isMexico = isJalisco || MEXICO_STATES.some((s) => n.includes(normText(s)));

  const costMatch = full.match(/\$[\s]?[\d,]+(?:\.\d{2})?(?:\s*(?:mxn|pesos))?/i);
  const dateInfo = extractEventDateInfo(title, snippet, publishedAt, now);
  const hasBoth = /\b(femenil|femenino)\b/.test(n) && /\b(varonil|masculino)\b/.test(n);

  let location = isJalisco ? 'Jalisco, México' : 'México';
  if (n.includes('guadalajara')) location = 'Guadalajara, Jalisco';
  else if (n.includes('zapopan')) location = 'Zapopan, Jalisco';
  else if (n.includes('tepatitlan')) location = 'Tepatitlán, Jalisco';
  else if (n.includes('vallarta')) location = 'Puerto Vallarta, Jalisco';
  else if (n.includes('tlaquepaque')) location = 'Tlaquepaque, Jalisco';
  else if (n.includes('tonala')) location = 'Tonalá, Jalisco';
  else if (n.includes('tlajomulco')) location = 'Tlajomulco, Jalisco';
  else if (n.includes('ciudad guzman') || n.includes('zapotlan')) location = 'Ciudad Guzmán, Jalisco';
  else if (n.includes('lagos de moreno')) location = 'Lagos de Moreno, Jalisco';
  else if (n.includes('aguascalientes')) location = 'Aguascalientes, México';
  else if (n.includes('leon') || n.includes('guanajuato')) location = 'León, Guanajuato';

  return {
    isJalisco,
    isMexico,
    region: isJalisco ? 'Jalisco' : 'México',
    location,
    branch: hasBoth ? 'Varonil y Femenil' : 'Varonil',
    cost: costMatch ? costMatch[0] : 'Consultar en convocatoria',
    eventDate: dateInfo.eventDate,
    eventEndIso: dateInfo.eventEndIso,
    isExpired: dateInfo.isExpired,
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
        'User-Agent': 'Mozilla/5.0 (compatible; VoleyRadarMX/2.0; +https://github.com)',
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

async function fetchWePlayPortals(now = new Date()) {
  const todayIso = now.toISOString().slice(0, 10);
  const found = [];

  await Promise.all(
    WEPLAY_STATE_SLUGS.map(async (st) => {
      const html = await fetchWithTimeout(`https://weplay.one/mx/torneos/${st.slug}/voleibol`, 8000);
      if (!html) return;
      const scripts = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)];
      for (const s of scripts) {
        let parsed;
        try { parsed = JSON.parse(s[1]); } catch { continue; }
        if (parsed['@type'] !== 'ItemList' || !Array.isArray(parsed.itemListElement)) continue;
        for (const el of parsed.itemListElement) {
          const ev = el.item || el;
          const name = String(ev.name || '').trim();
          const url = String(ev.url || '').trim();
          const start = String(ev.startDate || '').slice(0, 10);
          const end = String(ev.endDate || start || '').slice(0, 10);
          if (!name || !url || !end) continue;
          // Strictly skip tournaments that already passed!
          if (end < todayIso) continue;
          if (!isVaronilRelevant(`${name} ${ev.description || ''}`)) continue;

          const cat = classifyCategory(`${name} ${ev.description || ''}`);
          const tType = classifyTournamentType(`${name} ${ev.description || ''}`, url);
          const locName = ev.location?.name ? `${ev.location.name}, ${st.region}` : st.region;
          found.push({
            id: slugId(url, name),
            title: name.slice(0, 160),
            category: cat.category,
            categoryLabel: cat.categoryLabel,
            tournamentType: tType.tournamentType,
            tournamentTypeLabel: tType.tournamentTypeLabel,
            openToPublic: tType.openToPublic,
            branch: 'Varonil / Ambas ramas',
            region: st.region,
            isJalisco: st.isJalisco,
            location: locName,
            eventDate: start === end ? start : `${start} al ${end}`,
            eventEndIso: end,
            deadline: 'Ver cierre en ficha WePlay',
            cost: 'Ver inscripción en WePlay',
            prizes: 'Ver convocatoria en WePlay',
            requirements: String(ev.description || 'Torneo abierto publicado en WePlay. Abrir enlace para bases y registro.').slice(0, 260),
            url,
            registrationUrl: url,
            source: 'WePlay',
            sourceType: 'web',
            verified: true,
            ongoingPortal: false,
            publishedAt: todayIso,
          });
        }
      }
    })
  );

  return found;
}

async function fetchGoogleNewsRss(query, hint, now = new Date()) {
  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(query)}&hl=es-419&gl=MX&ceid=MX:es-419`;
  const xml = await fetchWithTimeout(url, 8000);
  if (!xml) return [];
  const found = [];
  const items = xml.match(/<item>[\s\S]*?<\/item>/g) || [];
  for (const raw of items.slice(0, 12)) {
    const title = decodeXml((raw.match(/<title>([\s\S]*?)<\/title>/) || [])[1]);
    const link = decodeXml((raw.match(/<link>([\s\S]*?)<\/link>/) || [])[1]);
    const desc = decodeXml((raw.match(/<description>([\s\S]*?)<\/description>/) || [])[1]);
    const pub = decodeXml((raw.match(/<pubDate>([\s\S]*?)<\/pubDate>/) || [])[1]);
    const srcName = decodeXml((raw.match(/<source[^>]*>([\s\S]*?)<\/source>/) || [])[1]);
    if (!title || !link) continue;
    const combined = `${title} ${desc}`;
    if (!isVaronilRelevant(combined)) continue;
    if (isPastRecap(combined)) continue;

    const pubIso = pub && !Number.isNaN(Date.parse(pub)) ? new Date(pub).toISOString().slice(0, 10) : now.toISOString().slice(0, 10);
    const det = extractDetails(title, desc, pubIso, now);
    if (!det.isMexico || det.isExpired) continue;

    const cat = classifyCategory(combined);
    const tType = classifyTournamentType(combined, link);
    const src = detectSourceType(link, srcName || hint);
    found.push({
      id: slugId(link, title),
      title: title.slice(0, 160),
      category: cat.category,
      categoryLabel: cat.categoryLabel,
      tournamentType: tType.tournamentType,
      tournamentTypeLabel: tType.tournamentTypeLabel,
      openToPublic: tType.openToPublic,
      branch: det.branch,
      region: det.region,
      isJalisco: det.isJalisco,
      location: det.location,
      eventDate: det.eventDate,
      eventEndIso: det.eventEndIso,
      deadline: 'Ver fecha límite en convocatoria',
      cost: det.cost,
      prizes: 'Ver convocatoria completa',
      requirements: desc.slice(0, 260) || 'Abrir enlace para revisar requisitos y ficha de inscripción.',
      url: link,
      registrationUrl: link,
      source: src.source,
      sourceType: src.sourceType,
      verified: false,
      ongoingPortal: false,
      publishedAt: pubIso,
    });
  }
  return found;
}

async function fetchDuckDuckGo(query, hint, now = new Date()) {
  const url = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`;
  const html = await fetchWithTimeout(url, 8000);
  if (!html) return [];
  const found = [];
  const blocks = html.split(/class="result__body"/g).slice(1, 10);
  const todayIso = now.toISOString().slice(0, 10);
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
    const combined = `${title} ${snip}`;
    if (!title || !isVaronilRelevant(combined)) continue;
    if (isPastRecap(combined)) continue;

    const det = extractDetails(title, snip, todayIso, now);
    if (!det.isMexico || det.isExpired) continue;

    const cat = classifyCategory(combined);
    const tType = classifyTournamentType(combined, href);
    const src = detectSourceType(href, hint);
    found.push({
      id: slugId(href, title),
      title: title.slice(0, 160),
      category: cat.category,
      categoryLabel: cat.categoryLabel,
      tournamentType: tType.tournamentType,
      tournamentTypeLabel: tType.tournamentTypeLabel,
      openToPublic: tType.openToPublic,
      branch: det.branch,
      region: det.region,
      isJalisco: det.isJalisco,
      location: det.location,
      eventDate: det.eventDate,
      eventEndIso: det.eventEndIso,
      deadline: 'Ver fecha límite en enlace',
      cost: det.cost,
      prizes: 'Ver convocatoria completa',
      requirements: snip.slice(0, 260) || 'Abrir enlace para consultar ficha de inscripción y bases.',
      url: href,
      registrationUrl: href,
      source: src.source,
      sourceType: src.sourceType,
      verified: false,
      ongoingPortal: false,
      publishedAt: todayIso,
    });
  }
  return found;
}

export function isItemExpired(item, now = new Date()) {
  if (!item) return true;
  if (item.ongoingPortal) return false;
  const todayIso = now.toISOString().slice(0, 10);
  if (item.eventEndIso && item.eventEndIso < todayIso) return true;
  if (!item.verified) {
    if (isPastRecap(`${item.title || ''} ${item.requirements || ''}`)) return true;
    const check = extractEventDateInfo(item.title || '', item.requirements || '', item.publishedAt || '', now);
    if (check.isExpired) return true;
  }
  return false;
}

export function mergeAndRank(existing = [], incoming = [], now = new Date()) {
  const byKey = new Map();
  const add = (raw) => {
    if (!raw || !raw.url || !raw.title) return;
    const tType = raw.tournamentType
      ? {
          tournamentType: raw.tournamentType,
          tournamentTypeLabel: raw.tournamentTypeLabel || TOURNAMENT_TYPE_META[raw.tournamentType]?.label || '🏆 Copa / Club',
          openToPublic: raw.openToPublic ?? (raw.tournamentType !== 'selectivo'),
        }
      : classifyTournamentType(`${raw.title} ${raw.requirements || ''}`, raw.url);
    const item = { ...raw, ...tType };
    if (isItemExpired(item, now)) return;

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
  const typeWeight = { relampago: 0, copa_club: 1, liga: 2, selectivo: 9 };
  return Array.from(byKey.values())
    .sort((a, b) => {
      // Open club/relampago tournaments ALWAYS rank above closed selectivos
      if (Boolean(b.openToPublic) !== Boolean(a.openToPublic)) return b.openToPublic ? 1 : -1;
      if (Boolean(b.isJalisco) !== Boolean(a.isJalisco)) return b.isJalisco ? 1 : -1;
      if ((catWeight[a.category] ?? 9) !== (catWeight[b.category] ?? 9)) {
        return (catWeight[a.category] ?? 9) - (catWeight[b.category] ?? 9);
      }
      if ((typeWeight[a.tournamentType] ?? 5) !== (typeWeight[b.tournamentType] ?? 5)) {
        return (typeWeight[a.tournamentType] ?? 5) - (typeWeight[b.tournamentType] ?? 5);
      }
      if (Boolean(b.verified) !== Boolean(a.verified)) return b.verified ? 1 : -1;
      return String(b.publishedAt || '').localeCompare(String(a.publishedAt || ''));
    })
    .slice(0, 120);
}

export async function runScraper() {
  const now = new Date();
  let existing = [];
  try {
    const raw = await fs.readFile(DATA_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.tournaments)) existing = parsed.tournaments;
  } catch { /* first run */ }

  const discovered = [];
  const queryLogs = [];

  const weplayItems = await fetchWePlayPortals(now);
  discovered.push(...weplayItems);
  queryLogs.push({ query: 'WePlay.One (Jalisco + 8 estados MX)', rss: 0, web: weplayItems.length });

  const queries = buildSearchQueries(now);
  for (const item of queries) {
    const [rssRes, ddgRes] = await Promise.all([
      fetchGoogleNewsRss(item.q, item.hint, now),
      fetchDuckDuckGo(item.q, item.hint, now),
    ]);
    discovered.push(...rssRes, ...ddgRes);
    queryLogs.push({ query: item.q, rss: rssRes.length, web: ddgRes.length });
  }

  const tournaments = mergeAndRank(existing, discovered, now);
  const openList = tournaments.filter((t) => t.openToPublic);
  const payload = {
    updatedAt: now.toISOString(),
    focus: 'Voleibol Varonil · Torneos Abiertos, Copas y Relámpago (Jalisco y México)',
    stats: {
      total: tournaments.length,
      openTotal: openList.length,
      selectivos: tournaments.length - openList.length,
      jalisco: openList.filter((t) => t.isJalisco).length,
      sub2008: openList.filter((t) => t.category === 'sub_2008').length,
      juvenil: openList.filter((t) => t.category === 'juvenil').length,
      libre: openList.filter((t) => t.category === 'libre').length,
      newFoundThisRun: discovered.length,
    },
    monitoredSources: MONITORED_SOURCES,
    queryLogs,
    tournaments,
  };

  await fs.mkdir(path.dirname(DATA_PATH), { recursive: true });
  await fs.writeFile(DATA_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(`Updated ${DATA_PATH}: ${tournaments.length} active (${openList.length} abiertos, ${tournaments.length - openList.length} selectivos; ${discovered.length} fresh matches)`);
  return payload;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  runScraper().catch((err) => {
    console.error('Scraper error:', err);
    process.exit(1);
  });
}
