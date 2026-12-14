// Tabung's even split. The odd sen go to the first pots, one each, so the total never changes.
export function evenSplit(totalSen: number, pots: number): { sen: number; gotExtra: boolean }[] {
  const base = Math.floor(totalSen / pots);
  const leftover = totalSen - base * pots;
  return Array.from({ length: pots }, (_, index) => ({
    sen: base + (index < leftover ? 1 : 0),
    gotExtra: index < leftover,
  }));
}
