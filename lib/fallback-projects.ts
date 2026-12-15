import type { Project } from "./projects";

// Shown only when GitHub can't be reached. Update it when the project list changes a lot.
export const fallbackProjects: Project[] = [
  {
    id: "tabung",
    title: "Tabung",
    summary:
      "A native iOS app that splits one bank balance into separate savings pots, so money for a car and money for a house stay apart inside the same account.",
    stack: ["SwiftUI", "SwiftData", "XcodeGen"],
    status: "In development",
    year: 2026,
    updatedAt: null,
    homepage: null,
    source: "https://github.com/akhmarrashid/tabung",
  },
  {
    id: "counsellink",
    title: "CounselLink",
    summary:
      "A counselling booking and referral system for a college, rebuilt from my diploma final-year project.",
    stack: ["Laravel", "Vue 3", "PostgreSQL"],
    status: "In development",
    year: 2026,
    updatedAt: null,
    homepage: null,
    source: null,
  },
  {
    id: "menu-lokal",
    title: "MenuLokal",
    summary:
      "QR ordering for small restaurants. Customers order from their phone at the table and the order goes straight to a screen in the kitchen.",
    stack: ["Laravel", "Vue 3", "Sanctum"],
    status: "In development",
    year: 2026,
    updatedAt: null,
    homepage: null,
    source: null,
  },
  {
    id: "slot-senang",
    title: "SlotSenang",
    summary:
      "Booking pages for barbershops, clinics and tuition centres. The time slots work around Friday prayers. It's a prototype: you can't finish a booking through it yet.",
    stack: ["FastAPI", "Supabase", "Nuxt 3"],
    status: "Prototype",
    year: 2026,
    updatedAt: null,
    homepage: null,
    source: null,
  },
];
