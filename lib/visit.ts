"use client";

import { useSyncExternalStore } from "react";
import type { Line } from "./order";

// What this visitor tried on the page, for the receipt at the end.
// It lives in memory only: nothing is saved or sent anywhere.
type Visit = { order: Line[] | null; races: number; pots: number | null };

const nothingYet: Visit = { order: null, races: 0, pots: null };
let visit = nothingYet;
const listeners = new Set<() => void>();

export function recordVisit(change: (current: Visit) => Partial<Visit>) {
  visit = { ...visit, ...change(visit) };
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useVisit(): Visit {
  return useSyncExternalStore(
    subscribe,
    () => visit,
    () => nothingYet,
  );
}
