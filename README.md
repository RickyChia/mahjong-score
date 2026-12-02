# mahjong-skor 🀄

Kalkulator skor dan pencatat sesi **Mahjong gaya Hong Kong** untuk JavaScript. Tanpa dependensi, bisa dipakai di browser maupun Node.js.

*Zero-dependency Hong Kong-style Mahjong score calculator and session tracker. [English below](#english).*

## Fitur

- Hitung fan dari daftar pola (nama Indonesia + Inggris)
- Ubah fan jadi poin (`2^fan`, dengan batas maksimum)
- Hitung siapa bayar berapa: zimo, buangan, atau pembuang tanggung semua
- Catat satu sesi penuh: saldo, undo ronde terakhir, dan **settle** (transfer paling sedikit di akhir main)
- Semua aturan bisa diatur: fan minimum, batas fan, nilai per poin

## Instalasi

```bash
npm install mahjong-skor
```

## Contoh

```js
import { scoreHand, Session } from 'mahjong-skor';

// Satu ronde
const r = scoreHand({
  players: ['Andi', 'Budi', 'Citra', 'Dewi'],
  winner: 'Andi',
  discarder: null,              // null = zimo
  patterns: ['self_draw', 'all_pungs'],
}, { basePoint: 1000 });        // 1 poin = Rp 1.000

console.log(r.fan);       // 4
console.log(r.payments);  // { Andi: 48000, Budi: -16000, Citra: -16000, Dewi: -16000 }

// Satu sesi
const s = new Session(['Andi', 'Budi', 'Citra', 'Dewi'], { basePoint: 1000 });
s.win({ winner: 'Andi', patterns: ['self_draw', 'all_pungs'] });
s.win({ winner: 'Citra', discarder: 'Andi', patterns: ['mixed_suit'] });
console.log(s.balances());
console.log(s.settle()); // [{ from: 'Budi', to: 'Andi', amount: 16000 }, ...]
```

## Aturan (opsi)

| Opsi | Default | Arti |
|---|---|---|
| `minFan` | `3` | Fan minimum untuk boleh menang |
| `maxFan` | `10` | Batas fan (limit) |
| `basePoint` | `1` | Nilai 1 poin |
| `discarderPaysAll` | `true` | `true`: pembuang tanggung semua. `false`: pembuang 1x, lainnya 0.5x |
| `fanTable` | `HK_FANS` | Daftar pola; bisa diganti untuk aturan lokal |

Daftar pola lengkap ada di [`src/fans.js`](src/fans.js).

## Kontribusi

Kontribusi sangat diterima, termasuk dari pemula. Lihat [CONTRIBUTING.md](CONTRIBUTING.md) dan issue berlabel **good first issue**.

Ide yang sedang dicari:
- Tabel pola untuk aturan lain (Riichi Jepang, Taiwan 16 tile, MCR/Guobiao, aturan lokal Indonesia)
- Deteksi pola otomatis dari susunan tile
- Terjemahan nama pola ke bahasa lain
- Contoh pemakaian di React / Vue

## Lisensi

MIT

---

## English

A tiny, dependency-free library to count fan, convert fan to points, compute payments for self-drawn or discard wins, and track a full session with balances and minimal-transfer settlement. See the examples above (code is language-neutral) and `src/fans.js` for the pattern list. Contributions welcome — check [CONTRIBUTING.md](CONTRIBUTING.md).
