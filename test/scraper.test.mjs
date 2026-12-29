import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyCategory,
  classifyTournamentType,
  detectSourceType,
  extractDetails,
  extractEventDateInfo,
  isPastRecap,
  isVaronilRelevant,
  mergeAndRank,
} from '../scripts/fetch-torneos.mjs';

const NOW = new Date('2026-12-29T12:00:00Z');

test('isVaronilRelevant keeps varonil & ambas ramas and excludes femenil-only', () => {
  assert.equal(isVaronilRelevant('Convocatoria Torneo Voleibol Varonil Jalisco 2027'), true);
  assert.equal(isVaronilRelevant('Torneo de Voleibol Femenil y Varonil Guadalajara'), true);
  assert.equal(isVaronilRelevant('Copa Panamericana de Voleibol Femenil Sub-23'), false);
  assert.equal(isVaronilRelevant('Torneo de futbol varonil Jalisco'), false);
});

test('classifyTournamentType separates Relámpago, Copas/Clubes, Ligas, and closed Selectivos', () => {
  assert.equal(classifyTournamentType('Torneo Relámpago Voleibol Varonil Zapopan').tournamentType, 'relampago');
  assert.equal(classifyTournamentType('Copa Nacional de Voleibol EVGA Clubes 2027').tournamentType, 'copa_club');
  assert.equal(classifyTournamentType('Torneo Nova Voleibol Guadalajara').openToPublic, true);
  assert.equal(classifyTournamentType('Liga Municipal de Voleibol Varonil Guadalajara').tournamentType, 'liga');
  assert.equal(classifyTournamentType('Olimpiada Nacional CONADE 2027 Voleibol').tournamentType, 'selectivo');
  assert.equal(classifyTournamentType('Juegos Bancarios Guadalajara 2027').openToPublic, false);
});

test('isPastRecap rejects post-event news and school tryouts while keeping real calls', () => {
  assert.equal(isPastRecap('Concluye con éxito la Copa Nacional de Voleibol EVGA en Aguascalientes'), true);
  assert.equal(isPastRecap('Forma parte de la Selección de Voleibol Varonil de Prepa 7'), true);
  assert.equal(isPastRecap('Convocatoria Torneo Relámpago Voleibol Varonil Zapopan 2027'), false);
});

test('extractEventDateInfo rejects expired events and preserves upcoming dates & birth years', () => {
  const past2025 = extractEventDateInfo('Copa Infantil y Juvenil Lagos de Moreno 2025', '29 y 30 de noviembre', '2025-11-01', NOW);
  assert.equal(past2025.isExpired, true);

  const pastOct2026 = extractEventDateInfo('Torneos Oficiales 2026', '23 de octubre', '2026-10-09', NOW);
  assert.equal(pastOct2026.isExpired, true);

  const pastAbbrev = extractEventDateInfo('¡COPA COLIMA 2026! GRAN FOGUEO RUMBO a CONADE 2027 30-31 Oct y 01 Nov', '', '2026-09-22', NOW);
  assert.equal(pastAbbrev.isExpired, true);

  const stalePost = extractEventDateInfo('Copa Voleibol Guadalajara', 'Inscripción abierta', '2026-08-01', NOW);
  assert.equal(stalePost.isExpired, true);

  const future2027 = extractEventDateInfo('Torneo Relámpago 2008-2009 Zapopan', '15 de marzo de 2027', '2026-12-28', NOW);
  assert.equal(future2027.isExpired, false);
  assert.equal(future2027.eventEndIso, '2027-03-15');
});

test('classifyCategory separates 2008 y menores, Juvenil, and Libre', () => {
  assert.equal(classifyCategory('Torneo Voleibol 2009-2010 Varonil Jalisco').category, 'sub_2008');
  assert.equal(classifyCategory('Convocatoria 2008 y menores Sub-17').category, 'sub_2008');
  assert.equal(classifyCategory('Campeonato Juvenil Mayor Sub-20 Varonil').category, 'juvenil');
  assert.equal(classifyCategory('Copa Abierta Primera Fuerza Libre Varonil').category, 'libre');
});

test('extractDetails detects Jalisco cities, fees, and upcoming dates', () => {
  const det = extractDetails('Torneo Relámpago Voleibol Zapopan', '15 de marzo de 2027, inscripción $1,500 MXN rama varonil', '2026-12-28', NOW);
  assert.equal(det.isJalisco, true);
  assert.equal(det.isExpired, false);
  assert.equal(det.location, 'Zapopan, Jalisco');
  assert.match(det.cost, /1,500/);
});

test('detectSourceType identifies IG, FB, YT, WePlay, PDF, and official sites', () => {
  assert.equal(detectSourceType('https://www.instagram.com/p/abc/').sourceType, 'instagram');
  assert.equal(detectSourceType('https://www.facebook.com/eventos/123').sourceType, 'facebook');
  assert.equal(detectSourceType('https://www.youtube.com/watch?v=123').sourceType, 'youtube');
  assert.equal(detectSourceType('https://weplay.one/mx/torneos/jalisco/voleibol').source, 'WePlay');
  assert.equal(detectSourceType('https://www.gob.mx/test/Voleibol_ON_2027.pdf').sourceType, 'oficial');
});

test('mergeAndRank removes expired items, deduplicates URLs, and ranks open Jalisco tournaments above selectivos', () => {
  const ranked = mergeAndRank(
    [
      { id: 'old', title: 'Copa 2025 Pasada', category: 'sub_2008', isJalisco: true, url: 'https://example.com/old', eventEndIso: '2025-11-30', publishedAt: '2025-11-01' },
    ],
    [
      { id: '1', title: 'Torneo Relámpago 2009 Zapopan', category: 'sub_2008', isJalisco: true, url: 'https://example.com/zap', eventEndIso: '2027-02-20', publishedAt: '2026-12-28' },
      { id: '2', title: 'Torneo Relámpago 2009 Zapopan dup', category: 'sub_2008', isJalisco: true, url: 'https://example.com/zap/', eventEndIso: '2027-02-20', publishedAt: '2026-12-29' },
    ],
    NOW
  );
  assert.equal(ranked.some((r) => r.id === 'old'), false);
  assert.equal(ranked.filter((r) => r.url.includes('example.com/zap')).length, 1);
  assert.equal(ranked[0].openToPublic, true);
});
