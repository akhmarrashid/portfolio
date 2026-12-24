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
  { group: "Web", items: ["Laravel", "PHP", "Vue 3", "Nuxt", "Quasar", "JavaScript", "Tailwind CSS"] },
  { group: "Back end and data", items: ["FastAPI", "Python", "PostgreSQL", "MySQL", "REST APIs"] },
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
    role: "Junior Software Developer",
    org: "StudentQR (Jaxer Digital)",
    when: "June to September 2025",
    place: "Damansara, Selangor",
    detail:
      "Built features in Laravel and PHP for the StudentQR platform, including admin dashboard work, and helped test and debug code that was already in use.",
  },
  myces: {
    role: "Full-Stack Developer",
    org: "MYCES Manufacturing",
    when: "July to October 2024",
    place: "Semenyih, Selangor",
    detail:
      "Worked on their facilities management system, web and mobile: turned paper forms into digital ones in Vue.js and Quasar, built Grafana charts, fixed bugs, and took part in acceptance testing with the client.",
  },
};

export const education = {
  uitm: {
    title: "Bachelor's degree (Hons) in Information Systems Engineering",
    org: "UiTM Jasin",
    when: "September 2025 to March 2029",
    detail: "CGPA 3.65.",
  },
  kpm: {
    title: "Diploma in Computer Science",
    org: "Kolej Profesional MARA Beranang",
    when: "August 2022 to October 2024",
    detail:
      "CGPA 3.74, Dean's List and the MAKA excellence award. I also headed the Helping The Homeless programme in Kuala Lumpur.",
  },
  excelerate: {
    title: "Cybersecurity course with Excelerate",
    when: "April to May 2025",
    detail:
      "Network security, penetration testing and digital forensics, for the EC-Council Certified Security Specialist exam. I passed it in March 2026.",
  },
};

export const certificates = [
  { title: "EC-Council Certified Security Specialist (ECSS)", when: "March 2026" },
  { title: "CompTIA Network+", when: "March 2026" },
];

// Short versions for the resume. The home page shows the live write-ups from GitHub.
export const resumeProjects = [
  {
    title: "MenuLokal",
    stack: "Laravel, Vue 3, Laravel Reverb",
    detail:
      "QR ordering for small restaurants. Customers order from their phone and the order appears live on a kitchen screen. The server works out every bill from its own prices and refuses changed totals. Each restaurant only reaches its own data, checked by tests.",
  },
  {
    title: "CounselLink",
    stack: "Laravel, Vue 3, PostgreSQL",
    detail:
      "Counselling bookings and referrals for colleges, rebuilt from my diploma final-year project. PostgreSQL itself refuses double bookings, checked by a test that races two bookings. Session notes are encrypted, closed to other counsellors, and every opening is logged.",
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
    detail: "Booking pages for barbershops and clinics that keep Friday prayer time free. A prototype: you can't finish a booking through it yet.",
  },
];
