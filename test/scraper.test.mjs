import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyCategory,
  detectSourceType,
  extractDetails,
  isVaronilRelevant,
  mergeAndRank,
} from '../scripts/fetch-torneos.mjs';

test('isVaronilRelevant keeps varonil & ambas ramas and excludes femenil-only', () => {
  assert.equal(isVaronilRelevant('Convocatoria Torneo Voleibol Varonil Jalisco 2027'), true);
  assert.equal(isVaronilRelevant('Torneo de Voleibol Femenil y Varonil Guadalajara'), true);
  assert.equal(isVaronilRelevant('Copa Panamericana de Voleibol Femenil Sub-23'), false);
  assert.equal(isVaronilRelevant('Torneo de futbol varonil Jalisco'), false);
});

test('classifyCategory separates 2008 y menores, Juvenil, and Libre', () => {
  assert.equal(classifyCategory('Torneo Voleibol 2009-2010 Varonil Jalisco').category, 'sub_2008');
  assert.equal(classifyCategory('Convocatoria 2008 y menores Sub-17').category, 'sub_2008');
  assert.equal(classifyCategory('Campeonato Juvenil Mayor Sub-20 Varonil').category, 'juvenil');
  assert.equal(classifyCategory('Copa Abierta Primera Fuerza Libre Varonil').category, 'libre');
});

test('extractDetails detects Jalisco cities, fees, and dates', () => {
  const det = extractDetails('Torneo Relámpago Voleibol Zapopan', '15 de marzo de 2027, inscripción $1,500 MXN rama varonil');
  assert.equal(det.isJalisco, true);
  assert.equal(det.location, 'Zapopan, Jalisco');
  assert.match(det.cost, /1,500/);
  assert.match(det.eventDate, /15 de marzo/);
});

test('detectSourceType identifies IG, FB, YT, PDF, and official sites', () => {
  assert.equal(detectSourceType('https://www.instagram.com/p/abc/').sourceType, 'instagram');
  assert.equal(detectSourceType('https://www.facebook.com/eventos/123').sourceType, 'facebook');
  assert.equal(detectSourceType('https://www.youtube.com/watch?v=123').sourceType, 'youtube');
  assert.equal(detectSourceType('https://www.gob.mx/test/Voleibol_ON_2027.pdf').sourceType, 'oficial');
});

test('mergeAndRank puts Jalisco and sub_2008 first and deduplicates URLs', () => {
  const ranked = mergeAndRank([], [
    { id: '1', title: 'Copa Libre Monterrey', category: 'libre', isJalisco: false, url: 'https://example.com/mty', publishedAt: '2026-12-28' },
    { id: '2', title: 'Copa 2009 Jalisco', category: 'sub_2008', isJalisco: true, url: 'https://example.com/jal', publishedAt: '2026-12-27' },
    { id: '3', title: 'Copa 2009 Jalisco dup', category: 'sub_2008', isJalisco: true, url: 'https://example.com/jal/', publishedAt: '2026-12-29' },
  ]);
  const jalItems = ranked.filter((r) => r.url.includes('example.com/jal'));
  assert.equal(jalItems.length, 1);
  assert.equal(ranked[0].isJalisco, true);
  assert.equal(ranked[0].category, 'sub_2008');
});
