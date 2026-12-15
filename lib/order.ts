// The rules of the ordering demo, kept apart from the screen that shows them.
// Prices are whole sen, so adding them up never gives a rounding error.

export type Status = "new" | "cooking" | "ready";

export type Dish = { name: string; price: number };

export type Line = { name: string; quantity: number };

export const menu: Dish[] = [
  { name: "Soto Ayam", price: 700 },
  { name: "Soto Tulang", price: 1000 },
  { name: "Ketupat", price: 100 },
  { name: "Teh Tarik", price: 250 },
];

// The dish the kitchen can mark as sold out in the demo.
export const LIMITED_DISH = "Soto Tulang";

export type Cart = Record<string, number>;

export const startingCart: Cart = { "Soto Ayam": 2, "Teh Tarik": 1 };

export function ringgit(sen: number): string {
  return `RM${(sen / 100).toFixed(2)}`;
}

export function cartTotal(cart: Cart): number {
  return menu.reduce((sum, dish) => sum + dish.price * (cart[dish.name] ?? 0), 0);
}

export function cartLines(cart: Cart): Line[] {
  return menu
    .map((dish) => ({ name: dish.name, quantity: cart[dish.name] ?? 0 }))
    .filter((line) => line.quantity > 0);
}

export function priceOf(line: Line): number {
  return (menu.find((dish) => dish.name === line.name)?.price ?? 0) * line.quantity;
}

export function linesTotal(lines: Line[]): number {
  return lines.reduce((sum, line) => sum + priceOf(line), 0);
}

// The kitchen has the last word: one sold-out dish refuses the whole order.
export function isRefused(cart: Cart, soldOut: boolean): boolean {
  return soldOut && (cart[LIMITED_DISH] ?? 0) > 0;
}
