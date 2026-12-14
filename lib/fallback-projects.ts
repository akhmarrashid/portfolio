import type { Project } from "./projects";

// Shown only when GitHub can't be reached. Update it when the project list changes a lot.
export const fallbackProjects: Project[] = [
  {
    id: "tabung",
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
    id: "counsellink",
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
    id: "menu-lokal",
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
    id: "slot-senang",
    title: "SlotSenang",
    summary:
      "Booking pages for barbershops, clinics and tuition centres. The time slots work around Friday prayers. It's a prototype: you can't finish a booking through it yet.",
    highlights: [
      "Skips any slot that overlaps 12:30 to 14:30 on Fridays, in Kuala Lumpur time",
      "Booking pages in Malay and English",
      "Next: connect the booking pages to the server, then deposits and reminders",
    ],
    stack: ["FastAPI", "Supabase", "Nuxt 3"],
    status: "Prototype",
    year: 2026,
    updatedAt: null,
    homepage: null,
    source: null,
  },
];
