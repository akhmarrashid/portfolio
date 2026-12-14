import type { Project } from "./projects";

// Shown only when GitHub can't be reached. Update it when the project list changes a lot.
export const fallbackProjects: Project[] = [
  {
    title: "Tabung",
    summary:
      "A native iOS app that splits one bank balance into separate savings pots, so money for a car and money for a house stay apart inside the same account.",
    highlights: [
      "Splits each deposit across pots: evenly, the same as last time, or by target date",
      "Pot balances are worked out from the transaction history, never typed in",
      "Money logic lives in a plain Swift module, separate from the UI",
    ],
    stack: ["SwiftUI", "SwiftData", "XcodeGen"],
    status: "In development",
    year: 2026,
    updatedAt: null,
    homepage: null,
    source: null,
  },
  {
    title: "CounselLink",
    summary:
      "A counselling booking and referral system for a college, rebuilt from my diploma final-year project.",
    highlights: [
      "Session notes are encrypted, and only the counsellor who ran the session can read them",
      "The database itself blocks double booking, proven by a test that races two bookings",
      "Staff referrals become booked sessions without revealing whether the student came",
    ],
    stack: ["Laravel", "Vue 3", "PostgreSQL"],
    status: "In development",
    year: 2026,
    updatedAt: null,
    homepage: null,
    source: null,
  },
  {
    title: "MenuLokal",
    summary:
      "QR ordering for small restaurants. Customers order from their phone at the table and the order goes straight to a screen in the kitchen.",
    highlights: [
      "Kitchen display that updates in real time, with order status",
      "Admin panel to edit the menu and mark dishes as sold out",
      "Printable QR code for every table",
    ],
    stack: ["Laravel", "Vue 3", "Sanctum"],
    status: "In development",
    year: 2026,
    updatedAt: null,
    homepage: null,
    source: null,
  },
  {
    title: "SlotSenang",
    summary:
      "Booking pages for barbershops, clinics and tuition centres that take every appointment over WhatsApp today. Customers book a slot themselves and pay a deposit.",
    highlights: [
      "Deposits through FPX and DuitNow, to cut no-shows",
      "WhatsApp confirmations and reminders, sent automatically",
      "Each business's data kept apart with Postgres row-level security",
    ],
    stack: ["FastAPI", "Supabase", "Nuxt 3"],
    status: "In development",
    year: 2026,
    updatedAt: null,
    homepage: null,
    source: null,
  },
];
