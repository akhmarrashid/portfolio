import Image, { type StaticImageData } from "next/image";
import { CheatDemo } from "@/components/cheat-demo";
import { CopyEmail } from "@/components/copy-email";
import { ThemeButton } from "@/components/theme-button";
import { Zoom } from "@/components/zoom";
import portrait from "@/images/akhmar.png";
import networkPlusBadge from "@/images/comptia-network-plus.png";
import counsellorDashboard from "@/images/counsellink-dashboard.png";
import ecssBadge from "@/images/eccouncil-ecss.png";
import menuLokalCustomer from "@/images/menulokal-customer.png";
import menuLokalKitchen from "@/images/menulokal-kitchen.png";
import tabungHome from "@/images/tabung-home.png";
import { availability, certificates, education, jobs, links } from "@/lib/profile";
import { getProjects, type Project } from "@/lib/projects";

// These three have screenshots. Any other tagged repo joins the short list after them.
const FEATURED = ["menu-lokal", "counsellink", "tabung"];

// Each of these is in the project's code today, with automated tests.
const safeguards = [
  {
    title: "Reading someone's private notes",
    detail:
      "CounselLink is my counselling app for colleges. It encrypts the text of session notes and opens a note only for the counsellor who ran the session. Admins, staff and students are refused, and every opening is logged.",
  },
  {
    title: "Looking into another shop",
    detail:
      "In MenuLokal, each restaurant only reaches its own orders, menu and staff. My tests log in as one restaurant and try to change another's.",
  },
  {
    title: "Booking the same slot twice",
    detail:
      "In CounselLink, the database itself refuses the second booking, even when both arrive at the same moment. A test sends two at once to check.",
  },
];

const history = [
  { when: "Since Dec 2026", title: jobs.arkoda.role, org: jobs.arkoda.org },
  { when: "2025 to 2029", title: education.uitm.title, org: education.uitm.org },
  { when: "2025", title: jobs.studentqr.role, org: jobs.studentqr.org },
  { when: "2025", title: education.excelerate.title, org: education.excelerate.org },
  { when: "2024", title: jobs.myces.role, org: jobs.myces.org },
  { when: "2022 to 2024", title: education.kpm.title, org: education.kpm.org },
];

const textLink = "py-2 font-semibold underline underline-offset-4 hover:decoration-2";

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
        className="absolute -top-20 left-3 z-40 bg-navy px-4 py-3 font-semibold text-white -outline-offset-6 focus:top-3 [--ring:white]"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Intro />
        <Security />

        <section id="work" aria-labelledby="work-title" className="wrap pt-24 lg:pt-40">
          <h2 id="work-title" className="headline text-[clamp(40px,5vw,72px)]">
            Work
          </h2>
          {projects.length === 0 && (
            <p className="mt-6">No projects are listed right now. Email me and I&apos;ll tell you what I&apos;m building.</p>
          )}
          <div className="mt-10 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:mt-14 lg:gap-y-24">
            {menuLokal && (
              <Work project={menuLokal} wide>
                <div className="grid items-end gap-5 px-5 pt-6 md:grid-cols-[minmax(0,1fr)_minmax(0,4.6fr)] md:gap-8 md:px-10 md:pt-12 lg:px-16 lg:pt-16">
                  <Shot
                    kind="phone"
                    src={menuLokalCustomer}
                    alt="MenuLokal on a customer's phone: the menu for table 7, with two items chosen"
                    sizes="220px"
                    className="w-full max-md:hidden"
                    frame="aspect-[780/1290] rounded-t-xl"
                  />
                  <Shot
                    kind="screen"
                    src={menuLokalKitchen}
                    alt="MenuLokal's kitchen screen: six orders, each with its table, dishes and status"
                    sizes="(max-width: 767px) 150vw, 1000px"
                    frame="rounded-t-lg max-md:aspect-[5/4]"
                    grow="max-md:w-[170%] max-md:max-w-none"
                  />
                </div>
              </Work>
            )}
            {counselLink && (
              <Work project={counselLink}>
                <div className="px-5 pt-6 md:px-8 md:pt-10 lg:px-12 lg:pt-14">
                  <Shot
                    kind="screen"
                    src={counsellorDashboard}
                    alt="CounselLink dashboard: sessions this week, students who need a follow-up, and a chart of the last 12 weeks. The college and students are made up."
                    sizes="(max-width: 767px) 150vw, 700px"
                    frame="rounded-t-lg"
                    grow="w-[125%] max-w-none"
                  />
                </div>
              </Work>
            )}
            {tabung && (
              <Work project={tabung}>
                <div className="px-5 pt-6 md:pt-10 lg:pt-14">
                  <Shot
                    kind="phone"
                    src={tabungHome}
                    alt="Tabung on an iPhone, showing one savings account split into a car pot and a house pot"
                    sizes="300px"
                    className="mx-auto w-[min(58%,290px)]"
                    frame="rounded-t-[28px]"
                  />
                </div>
              </Work>
            )}
          </div>
          {others.length > 0 && (
            <ul className="mt-16 space-y-6 lg:mt-24">
              {others.map((project) => (
                <li key={project.id}>
                  <WorkText project={project} />
                </li>
              ))}
            </ul>
          )}
        </section>

        <About />
        <Contact />
      </main>
    </>
  );
}

function Header() {
  const link = "px-2.5 py-2.5 font-semibold underline-offset-[6px] hover:underline sm:px-3.5";
  return (
    <header id="top" className="wrap flex min-h-20 flex-wrap items-center justify-between gap-x-2 lg:min-h-24">
      <a href="#top" className="py-2.5 text-lg font-bold whitespace-nowrap sm:text-xl">
        Akhmar Rashid
      </a>
      <nav aria-label="Sections" className="flex flex-wrap items-center">
        <a href="#security" className={`${link} max-md:hidden`}>
          Security
        </a>
        <a href="#work" className={`${link} max-[22.4rem]:hidden`}>
          Work
        </a>
        <a href="#about" className={`${link} max-md:hidden`}>
          About
        </a>
        <a href="#contact" className={link}>
          Contact
        </a>
        <ThemeButton />
      </nav>
    </header>
  );
}

function Intro() {
  const badges = { ecss: ecssBadge, networkPlus: networkPlusBadge };
  return (
    <section aria-labelledby="intro-title" className="wrap pt-14 pb-20 md:pt-24 lg:pt-28 lg:pb-32">
      <h1 id="intro-title" className="headline max-w-[12em] text-[clamp(46px,8.2vw,112px)]">
        I build apps, and I think about who might break in.
      </h1>
      <p className="mt-7 max-w-[34em] text-xl leading-snug text-muted lg:mt-10 lg:text-2xl lg:leading-snug">
        I&apos;m Akhmar, a full-stack developer and student from Johor, certified in security and
        networking. I make web and iPhone apps, and I&apos;m open to part-time work, internships and new
        projects.
      </p>
      <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3 lg:mt-12">
        <a
          href="#work"
          className="key inline-flex min-h-14 items-center rounded-sm bg-blue px-7 text-xl font-bold text-white underline-offset-4 hover:underline"
        >
          See my work
        </a>
        <a href="/resume.pdf" className={`${textLink} text-xl`}>
          Resume (PDF)
        </a>
      </div>
      <ul className="mt-14 flex flex-wrap gap-x-12 gap-y-5 lg:mt-20" aria-label="Certificates">
        {certificates.map(({ id, title, when }) => (
          <li key={id} className="flex items-center gap-4">
            <Image src={badges[id]} alt="" width={56} height={56} className="shrink-0" />
            <p className="leading-tight">
              <strong className="block">{title}</strong>
              <span className="text-muted">{when}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Security() {
  return (
    <section id="security" aria-labelledby="security-title">
      <div className="bg-blue text-white [--ring:white]">
        <div className="wrap py-16 md:py-24 lg:py-32">
          <h2 id="security-title" className="headline mb-5 text-[clamp(40px,5vw,72px)]">
            Try to cheat my ordering app
          </h2>
          <CheatDemo />
          <p className="mt-6 max-w-[38em] text-[1.0625rem]">
            This is a copy of the check in MenuLokal, my ordering app, running in your browser. In the real
            app, the server does it.
          </p>
        </div>
      </div>
      <div className="wrap pt-16 lg:pt-24">
        <h3 className="headline text-[clamp(30px,3.2vw,44px)]">What else my apps refuse</h3>
        <dl className="mt-8 grid gap-x-12 gap-y-10 md:grid-cols-3 lg:mt-10 lg:gap-x-16">
          {safeguards.map(({ title, detail }) => (
            <div key={title}>
              <dt className="text-xl leading-tight font-bold text-balance">{title}</dt>
              <dd className="mt-3 text-muted">{detail}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 max-w-[38em]">
          The code for both is private, but I&apos;m happy to walk you through it on a call.
        </p>
      </div>
    </section>
  );
}

function Shot({
  kind,
  src,
  alt,
  sizes,
  frame,
  className = "w-full",
  grow = "w-full",
}: {
  kind: "phone" | "screen";
  src: StaticImageData;
  alt: string;
  sizes: string;
  frame: string;
  className?: string;
  grow?: string;
}) {
  return (
    <Zoom kind={kind} src={src} alt={alt} className={className} frame={`border-2 border-b-0 border-line ${frame}`}>
      <Image src={src} alt="" sizes={sizes} className={`h-auto ${grow}`} />
    </Zoom>
  );
}

function Work({ project, wide, children }: { project: Project; wide?: boolean; children: React.ReactNode }) {
  return (
    <article className={`min-w-0 ${wide ? "md:col-span-2" : ""}`}>
      <div className={`overflow-clip rounded-md bg-panel ${wide ? "" : "aspect-[5/4] min-h-0"}`}>{children}</div>
      <div className="mt-6">
        <WorkText project={project} />
      </div>
    </article>
  );
}

function WorkText({ project }: { project: Project }) {
  return (
    <>
      <h3 className="text-[1.75rem] leading-tight font-bold">{project.title}</h3>
      <p className="mt-2 max-w-[38em]">{project.summary}</p>
      <p className="mt-2 text-[1.0625rem] text-muted">
        {[project.stack.join(", "), project.status].filter(Boolean).join(". ")}
      </p>
      {(project.homepage || project.source) && (
        <p className="mt-1 flex flex-wrap gap-x-6">
          {project.homepage && (
            <a className={textLink} href={project.homepage}>
              Visit {project.title}
            </a>
          )}
          {project.source && (
            <a className={textLink} href={project.source}>
              {project.title} source code
            </a>
          )}
        </p>
      )}
    </>
  );
}

function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="wrap pt-24 lg:pt-40">
      <h2 id="about-title" className="headline text-[clamp(40px,5vw,72px)]">
        About me
      </h2>
      <div className="mt-10 grid gap-x-16 gap-y-12 lg:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-x-24">
        <div>
          {/* The photo has a white background. Multiply tints it, so the tile stays light in both themes. */}
          <div className="w-36 overflow-hidden rounded-md bg-[#eef1fa] pt-3 lg:w-44">
            <Image src={portrait} alt="Akhmar Rashid" sizes="176px" className="h-auto w-full mix-blend-multiply" />
          </div>
          <p className="mt-6 max-w-[34em]">
            I study Information Systems Engineering at UiTM and build software alongside it. Most
            of my work is Laravel and PostgreSQL on the server with Vue in the browser, and SwiftUI on
            iPhone. I believe software should be simple.
          </p>
        </div>
        <dl className="space-y-6">
          {history.map(({ when, title, org }) => (
            <div key={title + org} className="grid gap-x-6 sm:grid-cols-[8.5em_minmax(0,1fr)]">
              <dt className="text-muted">{when}</dt>
              <dd>
                <strong className="block leading-snug">{title}</strong>
                {org}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="wrap pt-24 lg:pt-40">
      <h2 id="contact-title" className="headline max-w-[12em] text-[clamp(46px,8.2vw,112px)]">
        Tell me what you want to build.
      </h2>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-12">
        <a
          className="py-2 text-2xl font-bold wrap-anywhere underline decoration-2 underline-offset-[6px] hover:decoration-4 lg:text-4xl"
          href={`mailto:${links.email}`}
        >
          {links.email}
        </a>
        <CopyEmail email={links.email} />
      </div>
      <p className="mt-6 max-w-[34em] text-muted">
        {availability} For a shop or business system, I work as{" "}
        <a className="font-semibold text-ink underline underline-offset-4" href={links.arkoda}>
          Arkoda
        </a>
        .
      </p>
      <footer className="mt-20 flex flex-wrap items-center justify-between gap-x-10 gap-y-2 pb-10 text-[1.0625rem] lg:mt-32">
        <p className="text-muted">© 2026 Akhmar Rashid. Johor, Malaysia.</p>
        <p className="flex flex-wrap gap-x-8">
          <a className={textLink} href={links.linkedin}>
            LinkedIn
          </a>
          <a className={textLink} href={links.github}>
            GitHub
          </a>
          <a className={textLink} href="/resume.pdf">
            Resume (PDF)
          </a>
        </p>
      </footer>
    </section>
  );
}
