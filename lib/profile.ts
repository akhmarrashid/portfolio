import { EMAIL } from "./contact";

// The facts about me that the home page uses. My resume isn't published, I send it to people who ask.

export const links = {
  email: EMAIL,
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

export const jobs = {
  arkoda: {
    role: "Founder and developer",
    org: "Arkoda",
    when: "December 2026 to now",
  },
  studentqr: {
    role: "Junior Software Developer (on-job training)",
    org: "StudentQR (Jaxer Digital)",
    when: "June to September 2025",
  },
  myces: {
    role: "Full-Stack Developer Intern",
    org: "MYCES Manufacturing",
    when: "July to October 2024",
  },
};

export const education = {
  uitm: {
    title: "Bachelor of Information Systems (Hons), Information Systems Engineering",
    org: "UiTM Jasin",
    when: "October 2025 to March 2029",
  },
  kpm: {
    title: "Diploma in Computer Science",
    org: "Kolej Profesional MARA Beranang",
    when: "August 2022 to October 2024",
  },
  excelerate: {
    title: "Cybersecurity course",
    org: "Excelerate",
    when: "April to May 2025",
  },
};

export const certificates = [
  { id: "ecss", title: "EC-Council Certified Security Specialist (ECSS)", when: "March 2026" },
  { id: "networkPlus", title: "CompTIA Network+", when: "March 2026" },
] as const;
