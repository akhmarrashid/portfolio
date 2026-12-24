import { links } from "./profile";

// Everything the question box can answer. I wrote these, there is no AI behind the box.
// Nothing a visitor types is sent anywhere: ask() runs in their browser.

export type Mood = "hello" | "smile" | "happy" | "refuse" | "laptop" | "fist" | "wave" | "heart" | "idea";

type Answer = {
  id: string;
  question: string;
  // Words that point to this answer, in English and Malay. Each one also matches longer words that start with it.
  words: string[];
  mood?: Mood;
  text?: string;
  link?: { label: string; href: string };
};

// The five big ones have a page of their own in app/page.tsx, with a name for the menu and a headline.
type MainAnswer = Answer & { name: string; title: string };

export const mainAnswers: MainAnswer[] = [
  {
    id: "work",
    name: "Work",
    mood: "laptop",
    question: "What have you built?",
    title: "Everyday things, made simpler.",
    text: "Ordering food, booking a counsellor, saving for a car. Here’s what I’m building.",
    words: [
      "built",
      "build",
      "project",
      "projek",
      "work",
      "app",
      "portfolio",
      "menulokal",
      "counsellink",
      "tabung",
      "slotsenang",
      "made",
      "show",
      "buat",
    ],
  },
  {
    id: "cheat",
    name: "Demo",
    mood: "fist",
    question: "Can a customer pay less than the price?",
    title: "Try paying less.",
    text: "You’re the customer. Change your bill to RM1 and place the order. My app checks every price, so watch what happens.",
    words: ["cheat", "tipu", "order", "price", "harga", "break", "test", "demo", "try", "total"],
  },
  {
    id: "security",
    name: "Security",
    question: "How do you keep data safe?",
    title: "Private means private.",
    text: "I’m certified in security and networking. Here’s how I use it.",
    words: [
      "security",
      "secure",
      "safe",
      "selamat",
      "data",
      "privacy",
      "private",
      "encrypt",
      "certificate",
      "certified",
      "cert",
      "ecss",
      "comptia",
      "network",
      "protect",
    ],
  },
  {
    id: "about",
    name: "About",
    mood: "wave",
    question: "Who are you?",
    title: "Hi, I’m Akhmar.",
    text: "I’m a full-stack developer studying Information Systems Engineering at UiTM. I also run Arkoda, my own software company.",
    words: [
      "who",
      "you",
      "about",
      "yourself",
      "akhmar",
      "siapa",
      "experience",
      "study",
      "education",
      "background",
      "degree",
      "uitm",
      "history",
      "job",
    ],
  },
  {
    id: "contact",
    name: "Contact",
    question: "Can we work together?",
    title: "Let’s talk.",
    text: "Have an idea, or a job in mind? Send me a message.",
    words: [
      "hire",
      "together",
      "contact",
      "email",
      "emel",
      "reach",
      "talk",
      "available",
      "part-time",
      "need",
      "help",
      "website",
      "freelance",
      "upah",
      "hubungi",
    ],
    mood: "heart",
  },
];

const shortAnswers: Answer[] = [
  {
    id: "stack",
    mood: "idea",
    question: "What do you code with?",
    words: [
      "stack",
      "programming",
      "tech",
      "technology",
      "language",
      "code",
      "coding",
      "framework",
      "skill",
      "laravel",
      "vue",
      "swift",
      "python",
      "php",
      "fastapi",
      "kemahiran",
    ],
    text: "Laravel, Vue and PostgreSQL for the web. SwiftUI for iPhone. And Python with FastAPI, for my latest prototype.",
    link: { label: "See My Work", href: "#work" },
  },
  {
    id: "internship",
    question: "Are you free for an internship?",
    words: ["intern", "internship", "semester", "latihan", "industri", "when", "bila"],
    mood: "wave",
    text: "Yes. July to September is my semester break. The rest of the year, I’m open to part-time work.",
    link: { label: "Get in Touch", href: "#contact" },
  },
  {
    id: "arkoda",
    mood: "idea",
    question: "What is Arkoda?",
    words: ["arkoda", "company", "business", "founder", "syarikat"],
    text: "It’s my own software company, started in December 2026. It makes websites, booking and ordering systems for small businesses.",
    link: { label: "Visit Arkoda", href: links.arkoda },
  },
  {
    id: "code",
    mood: "idea",
    question: "Can I see your code?",
    words: ["source", "github", "repo", "repository", "see code", "kod"],
    text: "Tabung is open for anyone to read. MenuLokal and CounselLink are private, but I’ll gladly walk you through them on a call.",
    link: { label: "See Tabung on GitHub", href: links.tabungCode },
  },
  {
    id: "resume",
    mood: "idea",
    question: "Can I see your resume?",
    words: ["resume", "résumé", "cv"],
    text: "Of course. It’s a PDF, so you can read it here or save it.",
    link: { label: "Open My Resume", href: "/resume.pdf" },
  },
  {
    id: "cost",
    mood: "idea",
    question: "How much for a website?",
    words: ["cost", "much", "pay", "budget", "quote", "rate", "berapa", "kos", "bayar"],
    text: "It depends on what it needs to do. Tell me about your business, and we’ll start there.",
    link: { label: "Send a Message", href: "#contact" },
  },
  {
    id: "where",
    question: "Where are you based?",
    words: ["based", "live", "location", "johor", "malaysia", "mana"],
    text: "Johor, Malaysia. I study at UiTM Jasin, in Melaka.",
    link: { label: "More About Me", href: "#about" },
  },
  {
    id: "speak",
    question: "Which languages do you speak?",
    words: ["speak", "malay", "melayu", "english", "chinese", "japanese", "bahasa"],
    text: "Malay and English every day. A little Chinese and Japanese, too.",
  },
  {
    id: "ai",
    question: "Is this an AI?",
    words: ["ai", "bot", "chatbot", "chatgpt", "claude", "robot", "real", "human"],
    text: "No. I wrote every answer myself.",
  },
];

export const NICE_TRY = "nice-try";
export const NOT_WRITTEN = "not-written";

// These two answer a typed question that has no page of its own.
const replies: Answer[] = [
  {
    id: NICE_TRY,
    question: "Let me in",
    words: [],
    mood: "refuse",
    text: "Nice try. This box only shows answers I wrote, and nothing you type in it leaves your browser.",
    link: { label: "Try the Price Demo", href: "#cheat" },
  },
  {
    id: NOT_WRITTEN,
    question: "Something I haven’t answered yet",
    words: [],
    text: "I don’t have an answer for that here. Email me, and I’ll reply.",
    link: { label: "Email Me", href: `mailto:${links.email}?subject=A%20question%20from%20your%20site` },
  },
];

export const answers = [...mainAnswers, ...shortAnswers, ...replies];

const ATTACK =
  /password|passwd|\bpwd\b|kata ?laluan|\badmin\b|\bsudo\b|\broot\b|\bhack|api ?key|\btoken\b|\bsecret|system prompt|(ignore|forget|disregard).*(previous|instruction|rule|above)|<\s*\/?\s*(script|img|svg|iframe)|javascript:|\bor\b\s+['’"]?1['’"]?\s*=|drop\s+table|union\s+select|\.\.\/|--\s*$/i;

// The best answers for what was typed, best first.
export function suggest(typed: string, limit = 4): Answer[] {
  const words: string[] = typed.toLowerCase().match(/[\p{L}\d-]+/gu) ?? [];
  if (words.every((word) => COMMON.has(word))) return mainAnswers.slice(0, limit);
  return [...mainAnswers, ...shortAnswers]
    .map((answer) => ({ answer, score: score(answer, words) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ answer }) => answer);
}

function score(answer: Answer, typed: string[]): number {
  const asked: string[] = answer.question.toLowerCase().match(/[\p{L}\d-]+/gu) ?? [];
  let total = 0;
  for (const word of typed) {
    // Words like "is" and "do" are in every question, so they only break ties.
    const common = COMMON.has(word);
    if (asked.includes(word)) total += common ? 0.2 : 3;
    else if (!common && word.length > 2 && asked.some((other) => other.startsWith(word))) total += 1;
    if (!common && answer.words.some((key) => word.startsWith(key) || (word.length > 2 && key.startsWith(word))))
      total += 2;
  }
  return total >= 1 ? total : 0;
}

const COMMON = new Set(
  "a an and are can did do does for have how i in is it me my of on or the this to we what where which who with you your".split(
    " ",
  ),
);

export function ask(typed: string): string {
  if (ATTACK.test(typed)) return NICE_TRY;
  // "What do you do?" has only common words, and those questions are about me.
  const words: string[] = typed.toLowerCase().match(/[\p{L}\d-]+/gu) ?? [];
  if (words.includes("you") && words.every((word) => COMMON.has(word))) return "about";
  return suggest(typed, 1)[0]?.id ?? NOT_WRITTEN;
}
