import { EMAIL } from "./contact";

// The facts about me that both the home page and the resume use, so they can't drift apart.

export const links = {
  email: EMAIL,
  site: "https://akhmarrashid.vercel.app",
  linkedin: "https://www.linkedin.com/in/akhmarrashid-dev/",
  github: "https://github.com/akhmarrashid",
  arkoda: "https://arkoda.my",
  tabungCode: "https://github.com/akhmarrashid/tabung",
};

export const availability =
  "Open to part-time work during the semester, and to internships in my semester break, July to September.";

export const skills = [
  { group: "Web", items: ["Laravel", "PHP", "Vue 3", "Nuxt", "Quasar", "JavaScript", "HTML", "CSS", "Tailwind CSS"] },
  { group: "Back end and data", items: ["Python", "FastAPI", "Django", "Node.js", "PostgreSQL", "MySQL", "REST APIs"] },
  { group: "iOS", items: ["Swift", "SwiftUI", "SwiftData"] },
  { group: "Tools", items: ["Git", "Docker", "Grafana"] },
];

export const languages = "Malay (native), English (professional), Chinese and Japanese (elementary)";

export const jobs = {
  arkoda: {
    role: "Founder and developer",
    org: "Arkoda",
    when: "December 2026 to now",
    place: "Malaysia",
    detail: "My own small software company, making websites and booking or ordering systems for small businesses.",
  },
  studentqr: {
    role: "Junior Software Developer (on-job training)",
    org: "StudentQR (Jaxer Digital)",
    when: "June to September 2025",
    place: "Damansara, Selangor",
    detail:
      "Built features in Laravel and PHP for the StudentQR platform, including admin dashboard work, and helped test and debug code that was already in use.",
  },
  myces: {
    role: "Full-Stack Developer Intern",
    org: "MYCES Manufacturing",
    when: "July to October 2024",
    place: "Semenyih, Selangor",
    detail:
      "Turned more than 10 paper forms into digital ones in Vue.js and Quasar, saving about 7.5 hours of data entry a week. Also built Grafana charts, fixed bugs and joined acceptance testing with the client.",
  },
};

export const education = {
  uitm: {
    title: "Bachelor of Information Systems (Hons), Information Systems Engineering",
    org: "UiTM Jasin",
    when: "October 2025 to March 2029",
    detail: "CGPA 3.67. President of Kelab Kepemimpinan Muda, the young leaders' club.",
  },
  kpm: {
    title: "Diploma in Computer Science",
    org: "Kolej Profesional MARA Beranang",
    when: "August 2022 to October 2024",
    detail:
      "CGPA 3.74, Dean's List and the MAKA excellence award. Headed the Helping The Homeless programme in Kuala Lumpur.",
  },
  excelerate: {
    title: "Cybersecurity course",
    org: "Excelerate",
    when: "April to May 2025",
    detail: "Network security, penetration testing and digital forensics.",
  },
};

export const certificates = [
  { id: "ecss", title: "EC-Council Certified Security Specialist (ECSS)", when: "March 2026" },
  { id: "networkPlus", title: "CompTIA Network+", when: "March 2026" },
] as const;

// Short versions for the resume. The home page shows the live write-ups from GitHub.
export const resumeProjects = [
  {
    title: "MenuLokal",
    stack: "Laravel, Vue 3, Laravel Reverb",
    detail:
      "QR ordering for small restaurants. Customers order from their phone and the order appears live on a kitchen screen. The server works out every bill itself and refuses changed totals. Each restaurant only reaches its own data.",
  },
  {
    title: "CounselLink",
    stack: "Laravel, Vue 3, PostgreSQL",
    detail:
      "Counselling bookings and referrals for colleges, rebuilt from my diploma final-year project. PostgreSQL itself refuses double bookings, checked by a test that races two bookings. The text of session notes is encrypted, closed to admins and other counsellors, and every opening is logged.",
  },
  {
    title: "Tabung",
    stack: "Swift, SwiftUI, SwiftData",
    detail:
      "An iPhone app that splits one bank balance into savings pots. Pot balances are worked out from the transaction history, never typed in. It has over 200 tests.",
    code: links.tabungCode,
  },
  {
    title: "SlotSenang",
    stack: "FastAPI, Nuxt 3, Supabase",
    detail: "Booking pages for barbershops and clinics that keep Friday prayer time free. A prototype, not usable yet.",
  },
  {
    title: "Barber booking and management system",
    stack: "UiTM group project, 2026",
    detail:
      "We interviewed the owner of Gunting Hijau barbershop in Jasin, then designed the use case and class diagrams.",
  },
];
