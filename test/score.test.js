import { test } from 'node:test';
import assert from 'node:assert/strict';
import { countFan, fanToPoints, scoreHand, Session } from '../src/index.js';

const P = ['Andi', 'Budi', 'Citra', 'Dewi'];
const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);

test('countFan menjumlah dan membatasi', () => {
  assert.equal(countFan(['self_draw', 'all_pungs']), 4);
  assert.equal(countFan(['pure_suit', 'big_dragons']), 10);
  assert.equal(countFan(['thirteen_orphans']), 10);
});

test('fanToPoints = 2^fan x basePoint', () => {
  assert.equal(fanToPoints(3), 8);
  assert.equal(fanToPoints(5, { basePoint: 1000 }), 32000);
  assert.equal(fanToPoints(99), 1024);
});

test('zimo: tiga lawan bayar sama', () => {
  const r = scoreHand({ players: P, winner: 'Andi', patterns: ['self_draw', 'all_pungs'] });
  assert.equal(r.points, 16);
  assert.deepEqual(r.payments, { Andi: 48, Budi: -16, Citra: -16, Dewi: -16 });
});

test('buangan: pembuang tanggung semua', () => {
  const r = scoreHand({ players: P, winner: 'Andi', discarder: 'Budi', patterns: ['all_pungs'] });
  assert.deepEqual(r.payments, { Andi: 16, Budi: -16, Citra: 0, Dewi: 0 });
});

test('buangan: mode bayar bersama', () => {
  const r = scoreHand(
    { players: P, winner: 'Andi', discarder: 'Budi', patterns: ['all_pungs'] },
    { discarderPaysAll: false },
  );
  assert.deepEqual(r.payments, { Andi: 16, Budi: -8, Citra: -4, Dewi: -4 });
  assert.equal(sum(r.payments), 0);
});

test('validasi input', () => {
  assert.throws(() => scoreHand({ players: P, winner: 'Eko', patterns: ['all_pungs'] }));
  assert.throws(() => scoreHand({ players: P, winner: 'Andi', discarder: 'Andi', patterns: ['all_pungs'] }));
  assert.throws(() => scoreHand({ players: P, winner: 'Andi', patterns: ['self_draw'] }), /minimum/);
  assert.throws(() => countFan(['tidak_ada']), /unknown/);
});

test('Session: saldo, undo, dan settle', () => {
  const s = new Session(P);
  s.win({ winner: 'Andi', patterns: ['self_draw', 'all_pungs'] });
  s.win({ winner: 'Citra', discarder: 'Andi', patterns: ['mixed_suit'] });
  s.draw();
  const b = s.balances();
  assert.equal(sum(b), 0);
  assert.deepEqual(b, { Andi: 32, Budi: -16, Citra: 0, Dewi: -16 });

  const t = s.settle();
  const after = { ...b };
  for (const { from, to, amount } of t) { after[from] += amount; after[to] -= amount; }
  assert.ok(Object.values(after).every((v) => v === 0));

  s.undo(); s.undo();
  assert.deepEqual(s.balances(), { Andi: 48, Budi: -16, Citra: -16, Dewi: -16 });
});
