// The rule behind the "try to cheat" demo, kept apart from the screen that shows it.
// Money is whole sen, so adding it up never gives a rounding error.

export const bill = [
  { name: "Soto Ayam", quantity: 2, price: 700 },
  { name: "Teh Tarik", quantity: 1, price: 250 },
];

export const billTotal = bill.reduce((sum, line) => sum + line.quantity * line.price, 0);

export function ringgit(sen: number): string {
  return (sen / 100).toFixed(2);
}

// Returns whole sen, or null when the text isn't an amount of money.
export function readAmount(text: string): number | null {
  const match = /^(\d{1,4})(?:\.(\d{1,2}))?$/.exec(text.trim().replace(/^rm\s*/i, ""));
  if (!match) return null;
  return Number(match[1]) * 100 + Number((match[2] ?? "").padEnd(2, "0"));
}
