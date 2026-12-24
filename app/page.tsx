import Image, { type StaticImageData } from "next/image";
import { Ask } from "@/components/ask";
import { CheatDemo } from "@/components/cheat-demo";
import { Letter } from "@/components/letter";
import { NoteDemo } from "@/components/note-demo";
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

// These four have a picture and a colour below. Any other tagged repo is added as text after them.
const FEATURED = ["menu-lokal", "counsellink", "tabung", "slot-senang"];

const badges = { ecss: ecssBadge, networkPlus: networkPlusBadge };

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

  return (
    <>
      <noscript>
        <style>{"html .answers-below{display:block}html .counter{display:none}"}</style>
      </noscript>
      <Ask
        intro={<Intro />}
        tiles={<Tiles />}
        sections={{
          work: <Work projects={projects} />,
          cheat: <CheatDemo />,
          security: <Security />,
          about: <About />,
          hire: <Hire />,
        }}
      />
    </>
  );
}

function Intro() {
  return (
    <div className="mt-[min(3dvh,28px)] text-center">
      <h1 className="headline text-[clamp(34px,5vw,64px)]">I build apps that are hard to cheat.</h1>
      <p className="mx-auto mt-3 max-w-[34em] text-balance text-lg leading-snug text-muted md:text-xl md:leading-snug">
        I&apos;m Akhmar, a full-stack developer and student in Johor, certified in security and networking.
      </p>
    </div>
  );
}

const tile =
  "group relative flex h-21 overflow-hidden rounded-lg bg-panel px-4 pt-3 text-lg leading-tight font-semibold underline-offset-4 hover:underline md:h-34";
const thing =
  "absolute transition-transform duration-300 ease-out group-hover:-translate-y-2 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0";
const paper = "rounded-t-md bg-white px-3 pt-2 pb-8 text-navy";

// Five things to pick, each with a small piece of the real thing.
function Tiles() {
  return (
    <nav aria-label="Start here" className="mx-auto mt-4 w-full max-w-[1000px] md:mt-6">
      <ul className="grid grid-cols-2 gap-2.5 md:grid-cols-5 md:gap-3">
        <li className="max-md:col-span-2">
          <a href="#work" className={tile}>
            My work
            <span
              aria-hidden="true"
              className={`${thing} top-3.5 right-4 left-[42%] overflow-hidden rounded-t-md border border-line md:top-13 md:left-4`}
            >
              <Image src={menuLokalKitchen} alt="" sizes="260px" className="h-auto w-[170%] max-w-none" />
            </span>
          </a>
        </li>
        <li>
          <a href="#cheat" className={tile}>
            <span className="max-md:w-[2.8em]">Cheat my app</span>
            <span
              aria-hidden="true"
              className={`${thing} ${paper} top-3 right-2.5 text-base tabular-nums max-md:px-2.5 md:top-14 md:right-4 md:left-4`}
            >
              <s className="block text-[#4a5374] max-md:text-sm">RM16.50</s>
              <span className="block text-xl md:text-2xl">RM1.00</span>
            </span>
          </a>
        </li>
        <li>
          <a href="#security" className={tile}>
            Security
            <span aria-hidden="true" className={`${thing} right-3 bottom-2 flex gap-2 md:bottom-4 md:left-4 md:gap-3`}>
              <Image src={ecssBadge} alt="" sizes="64px" className="size-9 md:size-16" />
              <Image src={networkPlusBadge} alt="" sizes="64px" className="size-9 rounded-full bg-white md:size-16" />
            </span>
          </a>
        </li>
        <li>
          <a href="#about" className={tile}>
            <span className="max-md:w-[3em]">About me</span>
            <span
              aria-hidden="true"
              className={`${thing} ${paper} top-3.5 right-3 text-base leading-snug font-normal md:top-14 md:right-4 md:left-4`}
            >
              UiTM<span className="max-md:hidden"> student</span>
              <br />
              Johor
            </span>
          </a>
        </li>
        <li>
          <a href="#hire" className={tile}>
            <span className="max-md:w-[4.4em]">Work with me</span>
            <span
              aria-hidden="true"
              className={`${thing} ${paper} top-3.5 right-3 text-base font-normal md:top-14 md:right-4 md:left-4`}
            >
              Hi<span className="max-md:hidden"> Akhmar, I need an app for</span>
              <span aria-hidden="true" className="ml-1 inline-block h-[1em] w-0.5 translate-y-0.5 bg-blue" />
            </span>
          </a>
        </li>
      </ul>
    </nav>
  );
}

function Work({ projects }: { projects: Project[] }) {
  const find = (id: string) => projects.find((project) => project.id === id);
  const menuLokal = find("menu-lokal");
  const counselLink = find("counsellink");
  const tabung = find("tabung");
  const slotSenang = find("slot-senang");
  const others = projects.filter((project) => !FEATURED.includes(project.id));

  if (projects.length === 0) {
    return (
      <p className="mt-8 text-xl">
        No projects are listed right now. Email me and I&apos;ll tell you what I&apos;m building.
      </p>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-12 md:gap-6">
      {menuLokal && (
        <article className="relative overflow-clip rounded-xl bg-[#ffd23f] text-navy [--ring:var(--color-navy)] md:col-span-12 lg:h-[510px]">
          <div className="p-6 md:p-10 lg:w-[38%]">
            <ProjectText project={menuLokal} />
            <a href="#cheat" className={`${textLink} mt-4 inline-block text-lg`}>
              Try to cheat it
            </a>
          </div>
          <div className="relative lg:absolute lg:top-14 lg:right-0 lg:w-[60%]">
            <Shot
              kind="screen"
              src={menuLokalKitchen}
              alt="MenuLokal's kitchen screen: six orders, each with its table, dishes and status"
              sizes="(max-width: 1023px) 130vw, 900px"
              className="ml-[22%] w-[78%] lg:ml-0 lg:w-full"
              frame="rounded-l-lg"
              grow="w-[150%] max-w-none lg:w-[118%]"
            />
            <Shot
              kind="phone"
              src={menuLokalCustomer}
              alt="MenuLokal on a customer's phone: the menu for table 7, with two items chosen"
              sizes="260px"
              className="!absolute top-10 left-6 w-[34%] max-w-52 md:left-10 lg:top-24 lg:-left-20 lg:w-56 lg:max-w-none"
              frame="rounded-2xl border-[5px] border-navy"
              quiet
            />
            <div className="h-24 md:h-40 lg:hidden" />
          </div>
        </article>
      )}
      {counselLink && (
        <article className="relative overflow-clip rounded-xl bg-[#1f5a52] text-white [--ring:white] md:col-span-12 lg:h-[540px]">
          <div className="p-6 md:p-10 lg:ml-auto lg:w-[40%]">
            <ProjectText project={counselLink} />
            <a href="#security" className={`${textLink} mt-4 inline-block text-lg`}>
              Try to read a private note
            </a>
          </div>
          <Shot
            kind="screen"
            src={counsellorDashboard}
            alt="CounselLink dashboard: sessions this week, students who need a follow-up, and a chart of the last 12 weeks. The college and students are made up."
            sizes="(max-width: 1023px) 100vw, 760px"
            className="w-[92%] max-lg:mt-2 max-lg:h-80 lg:!absolute lg:top-14 lg:left-0 lg:w-[56%]"
            frame="rounded-tr-lg"
          />
        </article>
      )}
      {tabung && (
        <article className="relative overflow-clip rounded-xl bg-[#bfeadf] text-navy [--ring:var(--color-navy)] md:col-span-7 md:h-[520px]">
          <div className="p-6 md:p-10 lg:w-[56%]">
            <ProjectText project={tabung} />
            {tabung.source && (
              <a href={tabung.source} className={`${textLink} mt-4 inline-block text-lg`}>
                See the code
              </a>
            )}
          </div>
          <Shot
            kind="phone"
            src={tabungHome}
            alt="Tabung on an iPhone, showing one savings account split into a car pot and a house pot"
            sizes="300px"
            className="mx-auto h-80 w-56 md:max-lg:hidden lg:!absolute lg:top-14 lg:right-10 lg:h-auto lg:w-62"
            frame="rounded-t-[30px] border-[6px] border-b-0 border-navy"
            quiet
          />
        </article>
      )}
      {slotSenang && (
        <article className="flex flex-col rounded-xl bg-panel p-6 md:col-span-5 md:p-10">
          <ProjectText project={slotSenang} />
          <ul
            aria-label="Example of a Friday"
            className="mt-8 grid grid-cols-2 gap-2 text-center text-lg font-medium tabular-nums md:mt-auto"
          >
            <li className="rounded-md bg-box py-3">11:00</li>
            <li className="rounded-md bg-box py-3">12:00</li>
            <li className="col-span-2 rounded-md border-2 border-dashed border-muted py-3 text-muted">
              Friday prayers
            </li>
            <li className="rounded-md bg-box py-3">3:00</li>
            <li className="rounded-md bg-box py-3">4:00</li>
          </ul>
        </article>
      )}
      {others.map((project) => (
        <article key={project.id} className="rounded-xl bg-panel p-6 md:col-span-6 md:p-10">
          <ProjectText project={project} />
        </article>
      ))}
    </div>
  );
}

function ProjectText({ project }: { project: Project }) {
  return (
    <>
      <h2 className="headline text-4xl md:text-5xl">{project.title}</h2>
      <p className="mt-4 text-lg leading-snug md:text-xl md:leading-snug">{project.summary}</p>
      <p className="mt-4 text-lg">{[project.stack.join(", "), project.status].filter(Boolean).join(". ")}</p>
      {project.homepage && (
        <a className={`${textLink} mt-2 inline-block text-lg`} href={project.homepage}>
          Visit {project.title}
        </a>
      )}
    </>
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
  quiet,
}: {
  kind: "phone" | "screen";
  src: StaticImageData;
  alt: string;
  sizes: string;
  frame: string;
  className?: string;
  grow?: string;
  quiet?: boolean;
}) {
  return (
    <Zoom kind={kind} src={src} alt={alt} className={className} frame={frame} quiet={quiet}>
      <Image src={src} alt="" sizes={sizes} className={`h-auto ${grow}`} />
    </Zoom>
  );
}

function Security() {
  return (
    <div>
      <NoteDemo />
      <p className="mt-4 text-base text-muted">
        This is how CounselLink, my counselling app, treats a note. It is a copy with a made-up note, running in your
        browser. In the real app, the server checks who is asking and the note is stored encrypted.
      </p>
      <div className="mt-14 grid gap-x-16 gap-y-10 md:mt-20 md:grid-cols-2">
        <div>
          <h2 className="text-2xl leading-tight font-semibold md:text-3xl">Two people, one slot</h2>
          <p className="mt-3 max-w-[30em] text-lg">
            When two bookings for the same slot arrive at the same moment, CounselLink&apos;s database accepts one and
            refuses the other. A test sends both at once to check.
          </p>
        </div>
        <div>
          <h2 className="text-2xl leading-tight font-semibold md:text-3xl">One shop can&apos;t see another</h2>
          <p className="mt-3 max-w-[30em] text-lg">
            In MenuLokal, each restaurant only reaches its own orders, menu and staff. My tests log in as one restaurant
            and try to change another&apos;s.
          </p>
        </div>
      </div>
      <ul aria-label="Certificates" className="mt-14 grid gap-5 md:mt-20 md:grid-cols-2 md:gap-6">
        {certificates.map(({ id, title, when }) => (
          <li key={id} className="flex items-center gap-5 rounded-xl bg-panel p-5 md:gap-7 md:p-7">
            <Image src={badges[id]} alt="" sizes="112px" className="size-20 shrink-0 rounded-md md:size-28" />
            <p className="text-lg leading-snug">
              <strong className="block text-xl leading-tight font-semibold md:text-2xl">{title}</strong>
              {when}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function About() {
  return (
    <div className="grid gap-x-16 gap-y-12 rounded-xl bg-panel p-6 md:p-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div>
        {/* The photo has a white background. Multiply tints it, so the tile stays light in both themes. */}
        <div className="w-44 overflow-hidden rounded-xl bg-[#d5def6] pt-4">
          <Image src={portrait} alt="Akhmar Rashid" sizes="176px" className="h-auto w-full mix-blend-multiply" />
        </div>
        <p className="mt-7 max-w-[30em] text-xl leading-snug">
          I&apos;m Akhmar. I study Information Systems Engineering at UiTM and build software alongside it. Most of my
          work is Laravel and PostgreSQL on the server with Vue in the browser, and SwiftUI on iPhone. I believe
          software should be simple.
        </p>
      </div>
      <dl className="space-y-6">
        {history.map(({ when, title, org }) => (
          <div key={title + org} className="grid gap-x-6 sm:grid-cols-[8.5em_minmax(0,1fr)]">
            <dt className="text-muted">{when}</dt>
            <dd>
              <strong className="block leading-snug font-semibold">{title}</strong>
              {org}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Hire() {
  return (
    <div>
      <Letter email={links.email} />
      <p className="mt-10 max-w-[34em] text-lg md:text-xl">
        {availability} For a shop or business system, I work as{" "}
        <a className={textLink} href={links.arkoda}>
          Arkoda
        </a>
        .
      </p>
      <p className="mt-4 flex flex-wrap gap-x-8 text-lg">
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
    </div>
  );
}
