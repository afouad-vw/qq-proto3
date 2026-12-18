// The venture file's arithmetic, done in code, never by a model (00_MASTER_GUIDE: the deterministic engine).

/** Whole months of runway from cash, monthly burn and a revenue ramp starting in a given month (null: no revenue). */
export function runway(cash: number, burn: number, ramp: number, from: number | null) {
  let c = cash; let m = 0;
  while (m < 120) {
    const rev = from !== null && m + 1 >= from ? (m + 2 - from) * ramp : 0;
    if (rev >= burn) return Infinity;
    if (c - (burn - rev) < 0) return m;
    c -= burn - rev; m++;
  }
  return m;
}
