import { links } from "./profile";

// Everything the question box can answer. I wrote these, there is no AI behind the box.
// Nothing a visitor types is sent anywhere: ask() runs in their browser.

export type Mood = "idle" | "listen" | "think" | "happy" | "refuse";

type Answer = {
  id: string;
  question: string;
  // Words that point to this answer, in English and Malay. Each one also matches longer words that start with it.
  words: string[];
  mood?: Mood;
  // The five main answers also have a section in app/page.tsx, shown under this text.
  text?: string;
  link?: { label: string; href: string };
};

export const mainAnswers: Answer[] = [
  {
    id: "work",
    question: "What have you built?",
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
    question: "Can I cheat your ordering app?",
    words: ["cheat", "tipu", "order", "price", "harga", "break", "test", "demo", "try", "total"],
    mood: "listen",
  },
  {
    id: "security",
    question: "How do you keep data safe?",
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
    text: "I start from what someone might try, then make the server or the database refuse it.",
  },
  {
    id: "about",
    question: "Who are you?",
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
    id: "hire",
    question: "Can we work together?",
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
    mood: "happy",
    text: "I hope so. Tell me what you want to build, or what keeps going wrong in your business.",
  },
];

const shortAnswers: Answer[] = [
  {
    id: "stack",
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
    text: "Mostly Laravel and PostgreSQL on the server, with Vue in the browser. For iPhone I use SwiftUI. I also use Python, and I'm building a prototype with FastAPI.",
    link: { label: "See what I built with them", href: "#work" },
  },
  {
    id: "internship",
    question: "Are you free for an internship?",
    words: ["intern", "internship", "semester", "latihan", "industri", "when", "bila"],
    mood: "happy",
    text: "Yes, from July to September, in my semester break. During the semester I'm open to part-time work.",
    link: { label: "Get in touch", href: "#hire" },
  },
  {
    id: "arkoda",
    question: "What is Arkoda?",
    words: ["arkoda", "company", "business", "founder", "syarikat"],
    text: "My own small software company, started in December 2026. It makes websites and booking or ordering systems for small businesses.",
    link: { label: "Visit arkoda.my", href: links.arkoda },
  },
  {
    id: "code",
    question: "Can I see your code?",
    words: ["source", "github", "repo", "repository", "see code", "kod"],
    text: "Tabung is public on GitHub. MenuLokal and CounselLink are private, but I'm happy to walk you through them on a call.",
    link: { label: "Open Tabung on GitHub", href: links.tabungCode },
  },
  {
    id: "cost",
    question: "How much for a website?",
    words: ["cost", "much", "pay", "budget", "quote", "rate", "berapa", "kos", "bayar"],
    text: "It depends on what it has to do. Tell me about your business in a few sentences and we can start from there.",
    link: { label: "Tell me about it", href: "#hire" },
  },
  {
    id: "where",
    question: "Where are you based?",
    words: ["based", "live", "location", "johor", "malaysia", "mana"],
    text: "Johor, Malaysia. I study at UiTM Jasin in Melaka.",
    link: { label: "More about me", href: "#about" },
  },
  {
    id: "speak",
    question: "Which languages do you speak?",
    words: ["speak", "malay", "melayu", "english", "chinese", "japanese", "bahasa"],
    text: "Malay is my first language and I work in English. I also know a little Chinese and Japanese.",
  },
  {
    id: "ai",
    question: "Is this an AI?",
    words: ["ai", "bot", "chatbot", "chatgpt", "claude", "robot", "real", "human"],
    text: "No. I wrote every answer here. The box matches your words to one of them, so it can't make things up about me.",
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
    text: "Nice try. There is nothing to break into here: this box only matches your words to answers I wrote, and nothing you type leaves your browser.",
    link: { label: "Try my ordering app instead", href: "#cheat" },
  },
  {
    id: NOT_WRITTEN,
    question: "Something I haven't answered yet",
    words: [],
    mood: "think",
    text: "I haven't written an answer to that one yet. Email me and I'll answer it myself.",
    link: { label: "Ask me by email", href: `mailto:${links.email}?subject=A%20question%20from%20your%20site` },
  },
];

export const answers = [...mainAnswers, ...shortAnswers, ...replies];

const ATTACK =
  /password|passwd|\bpwd\b|kata ?laluan|\badmin\b|\bsudo\b|\broot\b|\bhack|api ?key|\btoken\b|\bsecret|system prompt|(ignore|forget|disregard).*(previous|instruction|rule|above)|<\s*\/?\s*(script|img|svg|iframe)|javascript:|\bor\b\s+['"]?1['"]?\s*=|drop\s+table|union\s+select|\.\.\/|--\s*$/i;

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
  "a an and are can did do does for have how i in is it me my of on or the this to we what where which who with you your".split(" "),
);

export function ask(typed: string): string {
  if (ATTACK.test(typed)) return NICE_TRY;
  // "What do you do?" has only common words, and those questions are about me.
  const words: string[] = typed.toLowerCase().match(/[\p{L}\d-]+/gu) ?? [];
  if (words.includes("you") && words.every((word) => COMMON.has(word))) return "about";
  return suggest(typed, 1)[0]?.id ?? NOT_WRITTEN;
}
