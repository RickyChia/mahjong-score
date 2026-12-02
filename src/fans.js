/**
 * Daftar pola (fan) Mahjong gaya Hong Kong yang umum dipakai.
 * Common Hong Kong-style Mahjong patterns (fan).
 *
 * Setiap pola: { id, fan, id_ID (nama Indonesia), en (nama Inggris), limit? }
 * `limit: true` artinya pola langsung bernilai maksimum (limit hand).
 */
export const HK_FANS = [
  { id: 'self_draw', fan: 1, id_ID: 'Zimo (menang dari tarikan sendiri)', en: 'Self-drawn' },
  { id: 'concealed', fan: 1, id_ID: 'Tangan tertutup (menang dari buangan)', en: 'Concealed hand' },
  { id: 'no_flowers', fan: 1, id_ID: 'Tanpa bunga', en: 'No flowers' },
  { id: 'seat_flower', fan: 1, id_ID: 'Bunga sesuai kursi', en: 'Seat flower' },
  { id: 'dragon_pung', fan: 1, id_ID: 'Pung naga (per set)', en: 'Dragon pung (each)' },
  { id: 'seat_wind', fan: 1, id_ID: 'Pung angin kursi', en: 'Seat wind pung' },
  { id: 'round_wind', fan: 1, id_ID: 'Pung angin putaran', en: 'Prevailing wind pung' },
  { id: 'all_chows', fan: 1, id_ID: 'Semua seri (ping hu)', en: 'All chows' },
  { id: 'last_tile', fan: 1, id_ID: 'Menang di kartu terakhir', en: 'Win on last tile' },
  { id: 'robbing_kong', fan: 1, id_ID: 'Merampok kong', en: 'Robbing the kong' },
  { id: 'kong_win', fan: 1, id_ID: 'Menang setelah kong', en: 'Win after kong' },
  { id: 'all_pungs', fan: 3, id_ID: 'Semua pung (pong-pong)', en: 'All pungs' },
  { id: 'mixed_suit', fan: 3, id_ID: 'Satu warna campur honor', en: 'Mixed one suit' },
  { id: 'small_dragons', fan: 5, id_ID: 'Tiga naga kecil', en: 'Small three dragons' },
  { id: 'pure_suit', fan: 7, id_ID: 'Satu warna murni', en: 'Pure one suit' },
  { id: 'big_dragons', fan: 8, id_ID: 'Tiga naga besar', en: 'Big three dragons' },
  { id: 'small_winds', fan: 10, limit: true, id_ID: 'Empat angin kecil', en: 'Small four winds' },
  { id: 'thirteen_orphans', fan: 13, limit: true, id_ID: 'Tiga belas yatim (kokushi)', en: 'Thirteen orphans' },
  { id: 'all_honors', fan: 10, limit: true, id_ID: 'Semua honor', en: 'All honors' },
  { id: 'big_winds', fan: 13, limit: true, id_ID: 'Empat angin besar', en: 'Big four winds' },
  { id: 'heavenly_hand', fan: 13, limit: true, id_ID: 'Tangan surga', en: 'Heavenly hand' },
];

/** Cari pola berdasarkan id. Find a pattern by id. */
export function getFan(id, table = HK_FANS) {
  const f = table.find((x) => x.id === id);
  if (!f) throw new Error(`Pola tidak dikenal / unknown pattern: "${id}"`);
  return f;
}
