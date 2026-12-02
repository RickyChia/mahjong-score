import { HK_FANS, getFan } from './fans.js';

/**
 * Aturan default: poin dasar = 2^fan, dibatasi maxFan.
 * Default rules: base points = 2^fan, capped at maxFan.
 */
export const DEFAULT_RULES = {
  minFan: 3,          // fan minimum untuk boleh menang
  maxFan: 10,         // batas fan (limit)
  basePoint: 1,       // nilai 1 poin (misal Rp 1.000 → isi 1000)
  discarderPaysAll: true, // true: pembuang bayar penuh (2x); false: semua bayar biasa
  fanTable: HK_FANS,
};

/**
 * Hitung total fan dari daftar id pola.
 * Count total fan from a list of pattern ids. `dragon_pung` boleh diulang.
 */
export function countFan(patternIds, rules = DEFAULT_RULES) {
  const r = { ...DEFAULT_RULES, ...rules };
  let total = 0;
  for (const id of patternIds) {
    const f = getFan(id, r.fanTable);
    if (f.limit) return r.maxFan;
    total += f.fan;
  }
  return Math.min(total, r.maxFan);
}

/** Poin dasar dari fan. Base points from fan. */
export function fanToPoints(fan, rules = DEFAULT_RULES) {
  const r = { ...DEFAULT_RULES, ...rules };
  const capped = Math.min(Math.max(fan, 0), r.maxFan);
  return 2 ** capped * r.basePoint;
}

/**
 * Hitung pembayaran satu ronde.
 * @param {object} p
 * @param {string[]} p.players  4 nama pemain
 * @param {string} p.winner     nama pemenang
 * @param {string|null} p.discarder  nama pembuang; null = zimo
 * @param {string[]} p.patterns id pola
 * @returns {{fan:number, points:number, payments:Record<string,number>}}
 *   payments: + menerima, - membayar. Total selalu 0.
 */
export function scoreHand({ players, winner, discarder = null, patterns = [] }, rules = DEFAULT_RULES) {
  const r = { ...DEFAULT_RULES, ...rules };
  if (!Array.isArray(players) || players.length < 2) throw new Error('Minimal 2 pemain');
  if (new Set(players).size !== players.length) throw new Error('Nama pemain harus unik');
  if (!players.includes(winner)) throw new Error(`Pemenang "${winner}" tidak ada di daftar pemain`);
  if (discarder !== null) {
    if (!players.includes(discarder)) throw new Error(`Pembuang "${discarder}" tidak ada di daftar pemain`);
    if (discarder === winner) throw new Error('Pemenang tidak bisa jadi pembuang');
  }

  const fan = countFan(patterns, r);
  if (fan < r.minFan) throw new Error(`Fan ${fan} kurang dari minimum ${r.minFan}`);
  const points = fanToPoints(fan, r);

  const payments = Object.fromEntries(players.map((n) => [n, 0]));
  const losers = players.filter((n) => n !== winner);

  if (discarder === null) {
    // Zimo: semua lawan bayar 1x poin (kadang disebut "bayar penuh dari semua")
    for (const l of losers) payments[l] -= points;
  } else if (r.discarderPaysAll) {
    // Pembuang menanggung bagian semua lawan: 1x untuk dirinya + 0.5x per lawan lain
    payments[discarder] -= points + (points / 2) * (losers.length - 1);
  } else {
    // Pembuang bayar 1x, lainnya bayar 0.5x
    for (const l of losers) payments[l] -= l === discarder ? points : points / 2;
  }
  payments[winner] = -losers.reduce((s, l) => s + payments[l], 0);

  return { fan, points, payments };
}
