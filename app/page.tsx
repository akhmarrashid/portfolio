import Image from "next/image";
import { BookingRace } from "@/components/booking-race";
import { OrderDemo } from "@/components/order-demo";
import { PotSplit } from "@/components/pot-split";
import { ThemeButton } from "@/components/theme-button";
import counsellorDashboard from "@/images/counsellink-dashboard.png";
import tabungHome from "@/images/tabung-home.png";
import { EMAIL } from "@/lib/contact";
import { formatDate } from "@/lib/format-date";
import { getProjects, type Project } from "@/lib/projects";

// These three have their own section below. Any other tagged repo joins the short list after them.
const FEATURED = ["menu-lokal", "counsellink", "tabung"];

const experience = [
  {
    title: "Junior Software Developer, Jaxer Digital",
    when: "Jun to Sep 2025, Kuala Lumpur",
    detail: "Laravel modules and admin dashboard features for the StudentQR platform, plus testing and debugging production code.",
  },
  {
    title: "Full-Stack Developer Intern, MYCES Manufacturing",
    when: "Jul to Oct 2024, Semenyih",
    detail: "Vue.js form components and bug fixes with the development team.",
  },
];

const education = [
  {
    title: "B.Sc. (Hons) Information Systems Engineering, UiTM Jasin",
    when: "2025 to 2029",
    detail: "CGPA 3.65. President of Kelab Kepemimpinan Muda.",
  },
  {
    title: "Diploma in Computer Science, Kolej Profesional MARA Beranang",
    when: "2022 to 2024",
    detail: "CGPA 3.74, Dean's List, MAKA excellence award.",
  },
];

const certificates = [
  { title: "CompTIA Network+ (N10-009)", when: "March 2026" },
  { title: "EC-Council Certified Security Specialist", when: "March 2026" },
];

export default async function Home() {
  const projects = await getProjects();
  const find = (id: string) => projects.find((project) => project.id === id);
  const menuLokal = find("menu-lokal");
  const counselLink = find("counsellink");
  const tabung = find("tabung");
  const others = projects.filter((project) => !FEATURED.includes(project.id));

  return (
    <>
      <a
        href="#main"
        className="absolute -top-20 left-3 z-40 bg-navy px-4 py-3 font-semibold text-white focus:top-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <OrderDemo>
          <div>
            <h1 id="intro-title" className="sign text-[clamp(50px,13.5vw,84px)] lg:text-[clamp(64px,6.8vw,104px)]">
              I build ordering and booking systems for small Malaysian shops.
            </h1>
            <p className="mt-5 max-w-[34em]">
              I&apos;m Akhmar, a full-stack developer from Johor studying Information Systems
              Engineering at UiTM. I take freelance work, and I&apos;m open to internships.
            </p>
            <a
              href="#contact"
              className="mt-5 inline-flex min-h-13 items-center rounded-sm bg-white px-6 text-xl font-bold text-navy underline-offset-4 hover:underline active:translate-y-px"
            >
              Talk to me about your shop
            </a>
          </div>
        </OrderDemo>

        <div id="work">
          {menuLokal && <MenuLokal project={menuLokal} />}
          {counselLink && <CounselLink project={counselLink} />}
          {tabung && <Tabung project={tabung} />}
          {others.length > 0 && <Others projects={others} />}
          {projects.length === 0 && (
            <p className="wrap py-20">
              No projects are listed right now. Get in touch and I&apos;ll tell you what I&apos;m building.
            </p>
          )}
        </div>

        <Background />
        <Contact />
      </main>
    </>
  );
}

function Header() {
  const link = "px-3 py-2.5 font-semibold underline-offset-4 hover:underline";
  return (
    <header className="on-board sticky top-0 z-30">
      <div className="wrap flex min-h-16 items-center justify-between gap-3">
        <a href="#top" className="py-2.5 text-xl font-extrabold">
          Akhmar Rashid
        </a>
        <nav aria-label="Sections" className="flex items-center">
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

function Progress({ project }: { project: Project }) {
  return (
    <p className="text-[17px] text-muted">
      {project.status}
      {project.updatedAt && (
        <>
          {project.status && ", "}last worked on{" "}
          <time dateTime={project.updatedAt}>{formatDate(project.updatedAt)}</time>
        </>
      )}
    </p>
  );
}

function Note({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-xl font-extrabold">{title}</h3>
      <p className="mt-1">{children}</p>
    </div>
  );
}

function MenuLokal({ project }: { project: Project }) {
  return (
    <section aria-labelledby="menulokal" className="wrap py-18 lg:py-28">
      <h2 id="menulokal" className="sign text-[clamp(64px,15vw,200px)]">
        {project.title}
      </h2>
      <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-[1.35fr_1fr_1fr] lg:gap-14">
        <div>
          <p className="text-2xl leading-snug lg:text-[30px]">{project.summary}</p>
          <div className="mt-5">
            <Progress project={project} />
          </div>
        </div>
        <Note title="The hard part">
          The phone is never trusted. The server works out the price again and checks every dish, so
          one that sold out while someone was choosing is refused, not cooked.
        </Note>
        <Note title="Still to do">
          It handles one restaurant today. Next come several restaurants, then payment. The demo
          above runs in your browser with a sample menu.
        </Note>
      </div>
    </section>
  );
}

function CounselLink({ project }: { project: Project }) {
  return (
    <section aria-labelledby="counsellink" className="bg-panel pt-16 lg:pt-20">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-18">
        <div className="lg:pb-20">
          <h2 id="counsellink" className="sign text-[clamp(50px,6vw,88px)]">
            {project.title}
          </h2>
          <p className="mt-5 text-xl leading-snug lg:text-[23px]">{project.summary}</p>
          <div className="mt-3 mb-8">
            <Progress project={project} />
          </div>
          <Note title="The hard part">
            Two students tap the same time at the same moment. PostgreSQL itself refuses the second
            booking, so it can&apos;t slip through a gap in my code.
          </Note>
          <BookingRace />
          <p className="mt-3 text-[17px] text-muted">A simulation of that rule, in your browser.</p>
        </div>
        <figure className="flex flex-col justify-end">
          <figcaption className="mb-3 text-[17px] text-muted">
            The counsellor&apos;s dashboard, with made-up students
          </figcaption>
          <Image
            src={counsellorDashboard}
            alt="CounselLink dashboard: sessions this week, students who need a follow-up, and a chart of the last 12 weeks"
            sizes="(max-width: 1023px) 100vw, 780px"
            className="h-auto w-full rounded-t-md border-2 border-b-0 border-edge"
          />
        </figure>
      </div>
    </section>
  );
}

function Tabung({ project }: { project: Project }) {
  return (
    <section aria-labelledby="tabung" className="wrap grid gap-10 py-16 md:grid-cols-[230px_minmax(0,1fr)] md:gap-14 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-20">
      <Image
        src={tabungHome}
        alt="Tabung on an iPhone, showing one savings account split into a car pot and a house pot"
        sizes="250px"
        className="h-auto w-full max-w-[230px] self-center rounded-[28px] border-2 border-edge max-md:order-last lg:max-w-none"
      />
      <div className="self-center">
        <h2 id="tabung" className="sign text-[44px] lg:text-[56px]">
          {project.title}
        </h2>
        <p className="mt-3 max-w-[38em]">{project.summary}</p>
        <div className="mt-2 mb-8">
          <Progress project={project} />
        </div>
        <PotSplit />
      </div>
    </section>
  );
}

function Others({ projects }: { projects: Project[] }) {
  return (
    <section aria-label="Other projects" className="wrap">
      <ul className="border-b-2 border-ink">
        {projects.map((project) => (
          <li key={project.id} className="grid gap-x-12 gap-y-2 border-t-2 border-ink py-7 md:grid-cols-[250px_1fr] lg:gap-x-20">
            <h2 className="sign pt-1 text-[30px]">{project.title}</h2>
            <div>
              <p className="max-w-[40em]">{project.summary}</p>
              <div className="mt-1">
                <Progress project={project} />
              </div>
              {(project.homepage || project.source) && (
                <p className="mt-1 flex gap-6 font-semibold">
                  {project.homepage && (
                    <a className="py-2 underline underline-offset-4 hover:decoration-2" href={project.homepage}>
                      Visit {project.title}
                    </a>
                  )}
                  {project.source && (
                    <a className="py-2 underline underline-offset-4 hover:decoration-2" href={project.source}>
                      {project.title} source code
                    </a>
                  )}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

type Entry = { title: string; when: string; detail?: string };

function Background() {
  return (
    <section id="background" aria-labelledby="background-title" className="wrap py-18 lg:py-24">
      <h2 id="background-title" className="sr-only">
        Background
      </h2>
      <div className="grid gap-12 lg:grid-cols-3 lg:gap-14">
        <Entries title="Experience" entries={experience} />
        <Entries title="Education" entries={education} />
        <Entries title="Certificates" entries={certificates} />
      </div>
    </section>
  );
}

function Entries({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <div>
      <h3 className="sign text-[34px]">{title}</h3>
      <ul className="mt-5 space-y-5 text-lg leading-normal">
        {entries.map((entry) => (
          <li key={entry.title}>
            <strong className="block leading-snug">{entry.title}</strong>
            <span className="block text-[17px] text-muted">{entry.when}</span>
            {entry.detail}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Contact() {
  const link = "inline-block py-2.5 font-bold underline decoration-2 underline-offset-[5px] hover:decoration-4 wrap-anywhere";
  return (
    <section id="contact" aria-labelledby="contact-title" className="on-board">
      <div className="wrap pt-16 pb-10 lg:pt-24">
        <h2 id="contact-title" className="sign max-w-[11em] text-[clamp(50px,10vw,136px)]">
          What does your shop still do by hand?
        </h2>
        <div className="mt-10 grid gap-9 text-xl md:grid-cols-2 lg:mt-14 lg:gap-14">
          <div>
            <p className="max-w-[26em]">
              Orders on paper, bookings over WhatsApp, a notebook of who owes what. Tell me, and
              I&apos;ll say honestly whether software would help.
            </p>
            {EMAIL && (
              <a className={`${link} mt-2 text-2xl lg:text-[32px]`} href={`mailto:${EMAIL}?subject=About%20my%20shop`}>
                {EMAIL}
              </a>
            )}
          </div>
          <div>
            <p className="max-w-[26em]">
              Hiring an intern? The code for these projects is private, but I&apos;m happy to walk
              you through any of it on a call.
            </p>
            <p className="mt-2 flex flex-wrap gap-x-8">
              <a className={link} href="https://www.linkedin.com/in/akhmarrashid-dev/">
                LinkedIn
              </a>
              <a className={link} href="https://github.com/akhmarrashid">
                GitHub
              </a>
            </p>
          </div>
        </div>
        <footer className="mt-16 border-t-2 border-current pt-5 text-[17px]">
          © 2026 Akhmar Rashid. Johor, Malaysia.
        </footer>
      </div>
    </section>
  );
}
