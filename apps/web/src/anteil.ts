/** Anteil 0..1 als Prozent; was kleiner als 1 % ist, wird nicht zu 0. */
export const prozent = (a: number) => (a > 0 && a < 0.01 ? "< 1 %" : `${Math.round(100 * a)} %`);
