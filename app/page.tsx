import Image from "next/image";
import { ProjectEntry } from "@/components/project-entry";
import { ThemeButton } from "@/components/theme-button";
import networkPlusBadge from "@/images/comptia-network-plus.png";
import ecssBadge from "@/images/eccouncil-ecss.png";
import portrait from "@/images/profile.webp";
import { EMAIL } from "@/lib/contact";
import { formatDate } from "@/lib/format-date";
import { getProjects, type Project } from "@/lib/projects";

const experience = [
  {
    dates: "Jun to Sep 2025",
    title: "Junior Software Developer, Jaxer Digital Sdn Bhd",
    detail:
      "Kuala Lumpur. Built backend modules in Laravel and PHP for the StudentQR platform, added admin dashboard features, and helped debug and test production code.",
  },
  {
    dates: "Jul to Oct 2024",
    title: "Full-Stack Developer Intern, MYCES Manufacturing Sdn Bhd",
    detail:
      "Semenyih. Built and tuned Vue.js form components and fixed bugs with the development team.",
  },
];

const education = [
  {
    dates: "2025 to 2029",
    title: "B.Sc. (Hons) Information Systems Engineering, UiTM Jasin",
    detail: "CGPA 3.65. President of Kelab Kepemimpinan Muda.",
  },
  {
    dates: "2022 to 2024",
    title: "Diploma in Computer Science, Kolej Profesional MARA Beranang",
    detail:
      "CGPA 3.74, Dean's List, MAKA excellence award. Programme head for “Helping The Homeless” in Kuala Lumpur.",
  },
];

const certifications = [
  { title: "CompTIA Network+ (N10-009)", date: "March 2026", badge: networkPlusBadge },
  { title: "EC-Council Certified Security Specialist", date: "March 2026", badge: ecssBadge },
];

const contacts = [
  ...(EMAIL ? [{ label: "Email", text: EMAIL, href: `mailto:${EMAIL}` }] : []),
  {
    label: "LinkedIn",
    text: "in/akhmarrashid-dev",
    href: "https://www.linkedin.com/in/akhmarrashid-dev/",
  },
  { label: "GitHub", text: "akhmarrashid", href: "https://github.com/akhmarrashid" },
];

export default async function Home() {
  const projects = await getProjects();

  return (
    <>
      <a
        href="#main"
        className="absolute -top-16 left-3 z-10 bg-ink px-3.5 py-2.5 text-paper focus:top-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Intro latest={latestProject(projects)} />
        <Work projects={projects} />
        <Background />
        <Contact />
      </main>
      <footer className="wrap">
        <p className="border-t border-line pt-6 pb-10 text-[15px] text-muted">
          © 2026 Akhmar Rashid. Johor, Malaysia.
        </p>
      </footer>
    </>
  );
}

function latestProject(projects: Project[]): Project | undefined {
  return projects
    .filter((project) => project.updatedAt)
    .sort((a, b) => b.updatedAt!.localeCompare(a.updatedAt!))[0];
}

function Header() {
  const link = "px-2.5 py-3 font-medium hover:text-accent";
  return (
    <header className="sticky top-0 z-5 border-b border-line bg-paper">
      <div className="wrap flex min-h-16 items-center justify-between gap-4">
        <a href="#top" className="py-3 text-lg leading-normal font-extrabold tracking-tight">
          Akhmar Rashid
        </a>
        <nav aria-label="Sections" className="flex items-center gap-1 text-base">
          <a href="#work" className={`${link} max-md:hidden`}>
            Work
          </a>
          <a href="#background" className={`${link} max-md:hidden`}>
            Background
          </a>
          <a href="#contact" className={link}>
            Contact
          </a>
          <ThemeButton />
        </nav>
      </div>
    </header>
  );
}

function Intro({ latest }: { latest?: Project }) {
  return (
    <section
      id="top"
      aria-labelledby="intro-title"
      className="wrap grid items-center pt-9 pb-13 md:grid-cols-[1fr_300px] md:gap-14 md:py-18"
    >
      <div>
        <h1
          id="intro-title"
          className="max-w-[13ch] text-[clamp(40px,6vw,62px)] leading-[1.04] font-extrabold tracking-[-0.03em]"
        >
          I build software for small <span className="text-accent">Malaysian</span> businesses.
        </h1>
        <p className="mt-6 max-w-[36em] text-lg leading-[1.7] md:text-[19px]">
          I&apos;m Akhmar, a full-stack developer from Johor studying Information Systems
          Engineering at UiTM. I work in Laravel, Vue and Nuxt on the web, FastAPI and Django on
          the backend, and SwiftUI on iOS.
        </p>
        <p className="mt-3 max-w-[36em] text-lg leading-[1.7] md:text-[19px]">
          Right now that means QR ordering for a soto restaurant, booking pages for barbershops
          and clinics, and a savings app for iPhone. I&apos;m taking freelance work and internship
          offers.
        </p>
        <p className="mt-8">
          <a
            href={EMAIL ? `mailto:${EMAIL}?subject=Project%20enquiry` : "#contact"}
            className="inline-flex min-h-[50px] items-center rounded bg-ink px-6 text-[17px] font-bold text-paper decoration-2 hover:underline active:translate-y-px"
          >
            {EMAIL ? "Email me about a project" : "Contact me about a project"}
          </a>
        </p>
        {latest?.updatedAt && (
          <p className="mt-5 text-[15px] text-muted">
            Last worked on <strong className="text-ink">{latest.title}</strong>,{" "}
            <time dateTime={latest.updatedAt}>{formatDate(latest.updatedAt)}</time>
          </p>
        )}
      </div>
      {/* The photo is a cut-out cropped at the edges; a flat panel turns those edges into a frame. */}
      <Image
        src={portrait}
        alt="Akhmar Rashid, smiling, in a green sweater"
        sizes="(max-width: 767px) 160px, 300px"
        loading="eager"
        fetchPriority="high"
        className="mb-6 h-auto w-full rounded bg-panel max-md:order-first max-md:max-w-40 md:mb-0"
      />
    </section>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="border-t-2 border-ink pt-10 pb-14 md:pt-12 md:pb-18"
    >
      <div className="wrap">
        <h2
          id={`${id}-title`}
          className="text-3xl leading-[1.1] font-extrabold tracking-tight md:text-4xl"
        >
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

function Work({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return (
      <Section id="work" title="Work">
        <p className="py-8 text-muted">
          No projects are listed right now. Get in touch and I&apos;ll tell you what I&apos;m
          building.
        </p>
      </Section>
    );
  }

  const allPrivate = projects.every((project) => !project.source);
  return (
    <Section id="work" title="Work">
      <ol className="mt-3">
        {projects.map((project) => (
          <ProjectEntry key={project.title} project={project} />
        ))}
      </ol>
      {allPrivate && (
        <p className="mt-5 text-[15px] text-muted">
          Source code for these projects is private. I&apos;m happy to walk through it on a call.
        </p>
      )}
    </Section>
  );
}

function Background() {
  const group = "mb-4 text-[22px] leading-snug font-extrabold tracking-tight";
  return (
    <Section id="background" title="Background">
      <div className="mt-7 grid gap-4 md:grid-cols-2 md:gap-14">
        <div>
          <h3 className={group}>Experience</h3>
          <Timeline items={experience} />
        </div>
        <div>
          <h3 className={group}>Education</h3>
          <Timeline items={education} />
        </div>
      </div>

      <h3 className={`${group} mt-6`}>Certifications</h3>
      <ul className="flex flex-wrap gap-x-12 gap-y-5">
        {certifications.map(({ title, date, badge }) => (
          <li key={title} className="flex items-center gap-3.5">
            <Image src={badge} alt="" width={56} height={56} className="shrink-0 rounded" />
            <div>
              <strong className="block leading-snug">{title}</strong>
              <span className="text-[15px] text-muted">{date}</span>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Timeline({ items }: { items: { dates: string; title: string; detail: string }[] }) {
  return (
    <dl>
      {items.map(({ dates, title, detail }) => (
        <div key={title} className="pb-6">
          <dt className="text-[15px] text-muted tabular-nums">{dates}</dt>
          <dd>
            <strong className="block leading-snug">{title}</strong>
            <span className="mt-1 block">{detail}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="mt-4 max-w-[30em] text-[22px] leading-[1.7] font-medium">
        If your shop still takes orders or bookings by hand, or you&apos;re hiring an intern,
        I&apos;d like to hear about it.
      </p>
      <ul className="mt-7 max-w-[560px] border-b border-line">
        {contacts.map(({ label, text, href }) => (
          <li
            key={label}
            className="grid grid-cols-[80px_1fr] items-baseline border-t border-line md:grid-cols-[100px_1fr]"
          >
            <span className="text-[15px] text-muted">{label}</span>
            <a href={href} className="link py-3 text-[19px] font-semibold wrap-anywhere">
              {text}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
