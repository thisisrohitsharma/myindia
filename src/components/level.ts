/* Colour step 0 to 5: a shape's rank among the shapes that have any events. */
export const level = (n: number, all: number[]) => { if (n <= 0) return 0; const v = [...new Set(all.filter(x => x > 0))].sort((a, b) => a - b); return v.length === 1 ? 4 : 1 + Math.round(4 * v.indexOf(n) / (v.length - 1)); };
