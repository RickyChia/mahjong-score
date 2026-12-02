import { scoreHand, DEFAULT_RULES } from './score.js';

/**
 * Pencatat sesi permainan: simpan setiap ronde dan hitung saldo.
 * Game session tracker: records each hand and keeps running balances.
 */
export class Session {
  constructor(players, rules = {}) {
    if (!Array.isArray(players) || players.length < 2) throw new Error('Minimal 2 pemain');
    this.players = [...players];
    this.rules = { ...DEFAULT_RULES, ...rules };
    this.hands = [];
  }

  /** Catat ronde menang. Record a winning hand. */
  win({ winner, discarder = null, patterns = [] }) {
    const result = scoreHand({ players: this.players, winner, discarder, patterns }, this.rules);
    this.hands.push({ type: 'win', winner, discarder, patterns: [...patterns], ...result });
    return result;
  }

  /** Catat ronde seri (tidak ada pemenang). Record a drawn game. */
  draw() {
    this.hands.push({ type: 'draw' });
  }

  /** Batalkan ronde terakhir. Undo the last hand. */
  undo() {
    return this.hands.pop() ?? null;
  }

  /** Saldo tiap pemain. Balance per player. */
  balances() {
    const b = Object.fromEntries(this.players.map((n) => [n, 0]));
    for (const h of this.hands) {
      if (h.type !== 'win') continue;
      for (const [n, v] of Object.entries(h.payments)) b[n] += v;
    }
    return b;
  }

  /**
   * Siapa bayar siapa di akhir sesi (transfer paling sedikit).
   * Settle up with the fewest transfers.
   * @returns {{from:string,to:string,amount:number}[]}
   */
  settle() {
    const debtors = [];
    const creditors = [];
    for (const [name, v] of Object.entries(this.balances())) {
      if (v < 0) debtors.push({ name, amt: -v });
      else if (v > 0) creditors.push({ name, amt: v });
    }
    debtors.sort((a, b) => b.amt - a.amt);
    creditors.sort((a, b) => b.amt - a.amt);
    const out = [];
    let i = 0;
    let j = 0;
    while (i < debtors.length && j < creditors.length) {
      const pay = Math.min(debtors[i].amt, creditors[j].amt);
      out.push({ from: debtors[i].name, to: creditors[j].name, amount: pay });
      debtors[i].amt -= pay;
      creditors[j].amt -= pay;
      if (debtors[i].amt === 0) i++;
      if (creditors[j].amt === 0) j++;
    }
    return out;
  }

  toJSON() {
    return { players: this.players, hands: this.hands };
  }
}
